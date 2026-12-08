import { createServer } from "node:http";
import { createProxyMiddleware } from "http-proxy-middleware";
import app from "./app.js";
import { env } from "./config/env.js";

const httpServer = createServer(app);

const socketIoProxy = createProxyMiddleware({
  pathFilter: (path) =>
    path === "/socket.io" || path.startsWith("/socket.io/"),
  target: env.orderServiceUrl,
  changeOrigin: true,
  ws: true,
});

// Reenvía al order-service las solicitudes HTTP de Socket.IO
// que usan long-polling.
app.use(socketIoProxy);

// Reenvía también las conexiones WebSocket.
httpServer.on("upgrade", socketIoProxy.upgrade);

httpServer.listen(env.port,'0.0.0.0', () => {
  console.log(
    `API Gateway ejecutándose en http://localhost:${env.port}`,
  );
});