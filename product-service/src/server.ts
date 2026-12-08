import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(
  env.port,
  () => {
    console.log(
      `Product Service ejecutándose en http://localhost:${env.port}`,
    );
  },
);

const shutdown = async (
  signal: string,
): Promise<void> => {
  console.log(
    `\n${signal} recibido. Cerrando servidor...`,
  );

  server.close(() => {
    console.log(
      "Product Service detenido correctamente.",
    );

    process.exit(0);
  });
};

process.on(
  "SIGINT",
  () => {
    void shutdown("SIGINT");
  },
);

process.on(
  "SIGTERM",
  () => {
    void shutdown("SIGTERM");
  },
);