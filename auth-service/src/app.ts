import express from "express";
import helmet from "helmet";

import { env } from "./config/env.js";
import { corsMiddleware } from "./config/cors.js";

import authRoutes from "./presentation/routes/auth.routes.js";

import { errorMiddleware } from "./presentation/middlewares/error.middleware.js";

const app = express();

app.set(
  "trust proxy",
  env.trustProxyHops,
);

app.use(helmet());

app.use(corsMiddleware);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use("/auth", authRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "auth-service",
    status: "UP",
  });
});

app.use(errorMiddleware);

export default app;