import express from "express";
import cors from "cors";
import helmet from "helmet";
import { createProxyMiddleware } from "http-proxy-middleware";
import { env } from "./config/env.js";

const app = express();

const allowedOrigins = Array.isArray(env.corsOrigins)
  ? env.corsOrigins
  : String(env.corsOrigins ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);

app.use(helmet());

const corsOptions = {
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "ngrok-skip-browser-warning"],
  credentials: true,
};

app.use(cors(corsOptions));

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
    on: {
      proxyRes(proxyRes, req) {
        const origin = req.headers.origin;
        if (origin && allowedOrigins.includes(origin)) {
          proxyRes.headers["access-control-allow-origin"] = origin;
          proxyRes.headers["access-control-allow-credentials"] = "true";
          proxyRes.headers["vary"] = "Origin";
        }
      },
    },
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