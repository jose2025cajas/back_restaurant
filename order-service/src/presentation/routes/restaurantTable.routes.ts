import { Router } from "express";

import {
  createRestaurantTable,
  listRestaurantTables,
  setRestaurantTableActive,
} from "../../config/container.js";

import { RestaurantTableController } from "../controllers/RestaurantTableController.js";
import { authenticateOptional } from "../middlewares/authenticateOptional.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = Router();

const controller = new RestaurantTableController(
  createRestaurantTable,
  listRestaurantTables,
  setRestaurantTableActive,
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
  requireAdmin,
  controller.create,
);

router.patch(
  "/:id/status",
  authenticateOptional,
  requireAdmin,
  controller.setActive,
);

export default router;