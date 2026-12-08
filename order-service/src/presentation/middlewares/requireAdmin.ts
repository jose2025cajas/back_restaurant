import type {
  NextFunction,
  Request,
  Response,
} from "express";

import { env } from "../../config/env.js";

export function requireAdmin(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (!request.user) {
    response.status(401).json({
      success: false,
      message: "Debes iniciar sesión.",
    });
    return;
  }

  if (request.user.roleId !== env.adminRoleId) {
    response.status(403).json({
      success: false,
      message: "No tienes permisos para administrar las mesas.",
    });
    return;
  }

  next();
}