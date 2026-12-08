import { Router } from "express";

import { ComboController } from "../controllers/ComboController.js";

import {
  createCombo,
  updateCombo,
  listCombos,
  getComboById,
  changeComboAvailability,
  deleteCombo,
} from "../../config/container.js";

import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { env } from "../../config/env.js";

const router = Router();

const controller = new ComboController(
  createCombo,
  updateCombo,
  listCombos,
  getComboById,
  changeComboAvailability,
  deleteCombo,
);
/*
 * Public routes
 */

router.get("/", controller.list);

router.get("/:id", controller.getById);

/*
 * Protected routes
 */

router.post(
  "/",
  authenticate,
  authorize(env.adminRoleId),
  controller.create,
);

router.put(
  "/:id",
  authenticate,
  authorize(env.adminRoleId),
  controller.update,
);

router.patch(
  "/:id/status",
  authenticate,
  authorize(env.adminRoleId),
  controller.changeAvailability,
);

router.delete(
  "/:id",
  authenticate,
  authorize(env.adminRoleId),
  controller.delete,
);

export default router;