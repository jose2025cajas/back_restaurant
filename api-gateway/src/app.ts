import express from "express";
import cors from "cors";
import helmet from "helmet";
import { createProxyMiddleware } from "http-proxy-middleware";
import { env } from "./config/env.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: env.corsOrigins,
  }),
);

app.get("/health", (_request, response) => {
  response.status(200).json({
    success: true,
    service: "api-gateway",
    status: "ok",
  });
});

app.use(
  createProxyMiddleware({
    pathFilter: (path) => path === "/auth" || path.startsWith("/auth/"),
    target: env.authServiceUrl,
    changeOrigin: true,
  }),
);

app.use(
  createProxyMiddleware({
    pathFilter: (path) =>
      path === "/categories" ||
      path.startsWith("/categories/") ||
      path === "/products" ||
      path.startsWith("/products/") ||
      path === "/combos" ||
      path.startsWith("/combos/") ||
      path === "/favorites" ||
      path.startsWith("/favorites/"),
    target: env.productServiceUrl,
    changeOrigin: true,
  }),
);

app.use(
  createProxyMiddleware({
    pathFilter: (path) =>
      path === "/table-sessions" ||
      path.startsWith("/table-sessions/") ||
      path === "/orders" ||
      path.startsWith("/orders/") ||
      path === "/tables" ||
      path.startsWith("/tables/"),
    target: env.orderServiceUrl,
    changeOrigin: true,
  }),
);

export default app;