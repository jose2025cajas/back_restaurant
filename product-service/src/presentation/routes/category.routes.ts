import { Router } from "express";

import { CategoryController } from "../controllers/CategoryController.js";

import {
  createCategory,
  updateCategory,
  listCategories,
  listCategoriesWithProducts,
  getCategoryById,
  deleteCategory,
} from "../../config/container.js";

import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { env } from "../../config/env.js";

const router = Router();

const controller = new CategoryController(
  createCategory,
  updateCategory,
  listCategories,
  getCategoryById,
  deleteCategory,
  listCategoriesWithProducts
  
);

/*
 * Public routes
 */

router.get("/", controller.list);

router.get("/with-products", controller.listWithProducts);

router.get("/:id", controller.getById);

/*
 * Protected routes
 */

router.delete(
  "/:id",
  authenticate,
  authorize(env.adminRoleId),
  controller.delete,
);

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

export default router;