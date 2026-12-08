import { Router } from "express";

import { ProductController } from "../controllers/ProductController.js";

import {
  createProduct,
  updateProduct,
  listProducts,
  getProductById,
  changeProductAvailability,
  deleteProduct,
} from "../../config/container.js";

import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { env } from "../../config/env.js";

const router = Router();

const controller = new ProductController(
  createProduct,
  updateProduct,
  listProducts,
  getProductById,
  changeProductAvailability,
  deleteProduct,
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

router.delete(
  "/:id",
  authenticate,
  authorize(env.adminRoleId),
  controller.delete,
);

router.patch(
  "/:id/status",
  authenticate,
  authorize(env.adminRoleId),
  controller.changeAvailability,
);

export default router;