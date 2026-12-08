import { Router } from "express";

import {
  createOrder,
  getOrders,
  getMyOrders
} from "../../config/container.js";

import { OrderController } from "../controllers/OrderController.js";
import { authenticateOptional } from "../middlewares/authenticateOptional.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { authenticateRequired } from "../middlewares/authenticateRequired.js";

const router = Router();

const controller = new OrderController(
  createOrder,
  getOrders,
  getMyOrders,
);

router.get(
  "/",
  authenticateOptional,
  requireAdmin,
  controller.list,
);

router.post(
  "/",
  authenticateOptional,
  controller.create,
);

router.get(
  "/me",
  authenticateRequired,
  controller.listMine,
);

export default router;