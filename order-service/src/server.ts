import { createServer } from "node:http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/database.js";
import { setSocketServer } from "./infrastructure/realtime/SocketServer.js";
import { expireEmptyTableSessions } from "./config/container.js";
import { EMPTY_TABLE_SESSION_CLEANUP_INTERVAL_MS } from "./config/tableSessionPolicy.js";

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: env.corsOrigins
      .split(",")
      .map((origin) => origin.trim()),
    methods: ["GET", "POST"],
  },
});

setSocketServer(io);

io.use((socket, next) => {
  const authToken = socket.handshake.auth?.token;
  const authorization = socket.handshake.headers.authorization;

  const bearerToken =
    typeof authorization === "string" &&
      authorization.startsWith("Bearer ")
      ? authorization.slice("Bearer ".length).trim()
      : "";

  const token =
    typeof authToken === "string" && authToken.trim()
      ? authToken.trim()
      : bearerToken;

  if (!token) {
    next(new Error("Token de acceso requerido."));
    return;
  }

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret);

    if (
      typeof payload === "string" ||
      typeof payload.accountId !== "string" ||
      typeof payload.profileId !== "string" ||
      typeof payload.roleId !== "string" ||
      typeof payload.sessionId !== "string"
    ) {
      next(new Error("El token no contiene los datos requeridos."));
      return;
    }

    if (payload.roleId !== env.adminRoleId) {
      next(new Error("No tienes permiso para recibir pedidos."));
      return;
    }

    next();
  } catch {
    next(new Error("El token de acceso no es válido o ha expirado."));
  }
});

io.on("connection", (socket) => {
  console.log(`Cliente conectado por WebSocket: ${socket.id}`);

  socket.join("orders:staff");

  socket.on("disconnect", () => {
    console.log(`Cliente desconectado: ${socket.id}`);
  });
});

httpServer.listen(env.port, () => {
  console.log(
    `Order Service ejecutándose en http://localhost:${env.port}`,
  );
});

async function cleanExpiredEmptyTableSessions(): Promise<void> {
  try {
    const expired = await expireEmptyTableSessions.execute();
    if (expired > 0) {
      console.log(`Sesiones vacías vencidas: ${expired}`);
    }
  } catch (error) {
    console.error("No se pudieron vencer las sesiones vacías:", error);
  }
}

void cleanExpiredEmptyTableSessions();
const emptySessionCleanupTimer = setInterval(
  () => void cleanExpiredEmptyTableSessions(),
  EMPTY_TABLE_SESSION_CLEANUP_INTERVAL_MS,
);
emptySessionCleanupTimer.unref();

async function shutdown(signal: string): Promise<void> {
  console.log(`\n${signal} recibido. Cerrando servidor...`);
  clearInterval(emptySessionCleanupTimer);

  io.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
