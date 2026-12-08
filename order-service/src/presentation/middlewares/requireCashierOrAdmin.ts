import type {
  NextFunction,
  Request,
  Response,
} from "express";

import { env } from "../../config/env.js";

export function requireCashierOrAdmin(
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

  const isAdmin = request.user.roleId === env.adminRoleId;
  const isCashier =
    env.cashierRoleId.length > 0 &&
    request.user.roleId === env.cashierRoleId;

  if (!isAdmin && !isCashier) {
    response.status(403).json({
      success: false,
      message: "Solo caja o administración puede gestionar el cobro de mesas.",
    });
    return;
  }

  next();
}