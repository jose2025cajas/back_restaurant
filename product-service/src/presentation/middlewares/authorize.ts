import type {
  NextFunction,
  Request,
  Response,
} from "express";

export function authorize(
  ...allowedRoleIds: string[]
) {
  return (
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado.",
      });

      return;
    }

    if (
      !allowedRoleIds.includes(
        req.user.roleId,
      )
    ) {
      res.status(403).json({
        success: false,
        message:
          "No tienes permisos para realizar esta operación.",
      });

      return;
    }

    next();
  };
}