import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import orderRoutes from "./presentation/routes/order.routes.js";
import restaurantTableRoutes from "./presentation/routes/restaurantTable.routes.js";
import tableSessionRoutes from "./presentation/routes/tableSession.routes.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: env.corsOrigins
      .split(",")
      .map((origin) => origin.trim()),
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_request, response) => {
  response.status(200).json({
    success: true,
    service: "order-service",
    status: "ok",
  });
});

app.use("/table-sessions", tableSessionRoutes);
app.use("/orders", orderRoutes);
app.use("/tables", restaurantTableRoutes);

export default app;
