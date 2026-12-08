import { Router } from "express";

import { AuthController } from "../controllers/AuthController.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validationMiddleware } from "../middlewares/validation.middleware.js";

import {
  loginRateLimiter,
  refreshRateLimiter,
  registerRateLimiter,
} from "../middlewares/rateLimit.middleware.js";

import { registerSchema } from "../../application/validators/register.validator.js";
import { loginSchema } from "../../application/validators/login.validator.js";
import { refreshTokenSchema } from "../../application/validators/refresh-token.validator.js";
import { updateProfileSchema } from "../../application/validators/update-profile.validator.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { registerStaffSchema } from "../../application/validators/register-staff.validator.js";

const router = Router();
const authController = new AuthController();

router.get(
  "/staff/users",
  authMiddleware,
  requireAdmin,
  asyncHandler(authController.listStaffUsers.bind(authController)),
);

router.post(
  "/staff/users",
  authMiddleware,
  requireAdmin,
  registerRateLimiter,
  validationMiddleware(registerStaffSchema),
  asyncHandler(authController.createStaff.bind(authController)),
);

router.post(
  "/register",
  registerRateLimiter,
  validationMiddleware(registerSchema),
  asyncHandler(authController.register.bind(authController)),
);

// Login exclusivo para clientes de la web.
router.post(
  "/login",
  loginRateLimiter,
  validationMiddleware(loginSchema),
  asyncHandler(authController.login.bind(authController)),
);

// Login para personal administrativo.
router.post(
  "/staff/login",
  loginRateLimiter,
  validationMiddleware(loginSchema),
  asyncHandler(authController.loginStaff.bind(authController)),
);

router.post(
  "/refresh",
  refreshRateLimiter,
  validationMiddleware(refreshTokenSchema),
  asyncHandler(authController.refresh.bind(authController)),
);

router.post(
  "/logout",
  authMiddleware,
  asyncHandler(authController.logout.bind(authController)),
);

router.get(
  "/me",
  authMiddleware,
  asyncHandler(authController.me.bind(authController)),
);

router.patch(
  "/me",
  authMiddleware,
  validationMiddleware(updateProfileSchema),
  asyncHandler(authController.updateMe.bind(authController)),
);

export default router;
