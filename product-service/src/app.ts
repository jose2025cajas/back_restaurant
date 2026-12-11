import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";

import categoryRoutes from "./presentation/routes/category.routes.js";
import productRoutes from "./presentation/routes/product.routes.js";
import comboRoutes from "./presentation/routes/combo.routes.js";
import favoriteRoutes from "./presentation/routes/favorite.routes.js";

const app = express();

/*
 * Security
 */

app.use(helmet());

const allowedOrigins = env.corsOrigins
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "ngrok-skip-browser-warning"],
    credentials: true,
  }),
);

/*
 * Body parsers
 */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*
 * Health check
 */

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "product-service",
    status: "ok",
  });
});

/*
 * API routes
 */

app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/combos", comboRoutes);
app.use("/favorites", favoriteRoutes);

/*
 * 404
 */

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada.",
  });
});

/*
 * Error handler
 */

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error interno del servidor.",
    });
  },
);



export default app;