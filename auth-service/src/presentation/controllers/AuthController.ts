import type { Response } from "express";

import type { AuthenticatedRequest } from "../middlewares/auth.middleware.js";

import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  getProfileById,
  updateProfile,
  registerStaff,
  listStaff,
} from "../../config/container.js";

export class AuthController {
  async listStaffUsers(
    _req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const staff = await listStaff.execute();
    res.status(200).json({
      success: true,
      data: staff,
    });
  }

  async createStaff(
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const result = await registerStaff.execute(req.body);
    res.status(201).json({
      success: true,
      message: "Cuenta de personal creada correctamente.",
      data: result,
    });
  }

  async register(
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const result =
      await registerUser.execute(req.body);

    res.status(201).json({
      success: true,
      message:
        "Usuario registrado correctamente",
      data: result,
    });
  }

  async login(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  const result = await loginUser.execute(req.body, ["CLIENTE"]);

  res.status(200).json({
    success: true,
    message: "Inicio de sesión exitoso",
    data: result,
  });
}

async loginStaff(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  const result = await loginUser.execute(req.body, [
    "ADMIN",
    "CAJERO",
    "MOZO",
    "COCINERO",
  ]);

  res.status(200).json({
    success: true,
    message: "Inicio de sesión exitoso",
    data: result,
  });
}

  async refresh(
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const result =
      await refreshAccessToken.execute(
        req.body,
      );

    res.status(200).json({
      success: true,
      message:
        "Access token renovado correctamente",
      data: result,
    });
  }


  async me(
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const profileId = req.user?.profileId;

    if (!profileId) {
      res.status(401).json({
        success: false,
        message: "Usuario no autenticado",
      });
      return;
    }

    const profile = await getProfileById.execute(profileId);

    res.status(200).json({
      success: true,
      message: "Usuario autenticado",
      data: {
        profileId: profile.id,
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone ?? null,
        address: profile.address ?? null,
      },
    });
  }

  async logout(
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> {
    const sessionId = req.user?.sessionId;

    if (!sessionId) {
      res.status(401).json({
        success: false,
        message: "Sesión no identificada",
      });
      return;
    }

    await logoutUser.execute(sessionId);

    res.status(200).json({
      success: true,
      message: "Sesión cerrada correctamente",
    });
  }

  async updateMe(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> {
  const profileId = req.user?.profileId;

  if (!profileId) {
    res.status(401).json({
      success: false,
      message: "Usuario no autenticado.",
    });
    return;
  }

  const profile = await updateProfile.execute(profileId, req.body);

  res.status(200).json({
    success: true,
    message: "Perfil actualizado correctamente.",
    data: {
      profileId: profile.id,
      firstName: profile.firstName,
      lastName: profile.lastName,
      phone: profile.phone ?? null,
      address: profile.address ?? null,
    },
  });
}
}
