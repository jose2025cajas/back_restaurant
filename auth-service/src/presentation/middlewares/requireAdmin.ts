import type { NextFunction, Response } from "express";
import { PrismaRoleRepository } from "../../infrastructure/repositories/PrismaRoleRepository.js";
import type { AuthenticatedRequest } from "./auth.middleware.js";

const roleRepository = new PrismaRoleRepository();

export async function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const roleId = req.user?.roleId;
    const role = roleId ? await roleRepository.findById(roleId) : null;

    if (role?.name !== "ADMIN") {
      res.status(403).json({
        success: false,
        message: "Solo un administrador puede crear cuentas de personal.",
      });
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
}
