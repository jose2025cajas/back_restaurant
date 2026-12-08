import { Prisma } from "@prisma/client";
import type { Request, Response } from "express";

import type { CreateRestaurantTable } from "../../application/uses-case/CreateRestaurantTable.js";
import type { ListRestaurantTables } from "../../application/uses-case/ListRestaurantTables.js";
import type { SetRestaurantTableActive } from "../../application/uses-case/SetRestaurantTableActive.js";
import { createRestaurantTableSchema } from "../validators/CreateRestaurantTableValidator.js";

export class RestaurantTableController {
  constructor(
    private readonly createTable: CreateRestaurantTable,
    private readonly listTables: ListRestaurantTables,
    private readonly setTableActive: SetRestaurantTableActive,
  ) {}

  create = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const validation =
      createRestaurantTableSchema.safeParse(request.body);

    if (!validation.success) {
      response.status(400).json({
        success: false,
        message: "Los datos de la mesa no son válidos.",
        errors: validation.error.flatten(),
      });
      return;
    }

    try {
      const table = await this.createTable.execute(validation.data);

      response.status(201).json({
        success: true,
        data: {
          id: table.id,
          number: table.number,
          capacity: table.capacity,
          isActive: table.isActive,
          qrToken: table.qrToken,
          createdAt: table.createdAt,
          updatedAt: table.updatedAt,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        response.status(409).json({
          success: false,
          message: "Ya existe una mesa con ese número.",
        });
        return;
      }

      response.status(500).json({
        success: false,
        message: "No se pudo crear la mesa.",
      });
    }
  };

  list = async (
    _request: Request,
    response: Response,
  ): Promise<void> => {
    try {
      const tables = await this.listTables.execute();

      response.status(200).json({
        success: true,
        data: tables.map((table) => ({
          id: table.id,
          number: table.number,
          capacity: table.capacity,
          isActive: table.isActive,
          qrToken: table.qrToken,
          createdAt: table.createdAt,
          updatedAt: table.updatedAt,
        })),
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudieron obtener las mesas.",
      });
    }
  };

  setActive = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const { id } = request.params;
    const { isActive } = request.body as { isActive?: unknown };

    if (typeof id !== "string" || !id.trim()) {
      response.status(400).json({
        success: false,
        message: "El ID de la mesa es obligatorio.",
      });
      return;
    }

    if (typeof isActive !== "boolean") {
      response.status(400).json({
        success: false,
        message: "El campo isActive debe ser booleano.",
      });
      return;
    }

    try {
      const table = await this.setTableActive.execute(id, isActive);

      response.status(200).json({
        success: true,
        data: {
          id: table.id,
          number: table.number,
          capacity: table.capacity,
          isActive: table.isActive,
          qrToken: table.qrToken,
          createdAt: table.createdAt,
          updatedAt: table.updatedAt,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        response.status(404).json({
          success: false,
          message: "La mesa no existe.",
        });
        return;
      }

      response.status(500).json({
        success: false,
        message: "No se pudo actualizar el estado de la mesa.",
      });
    }
  };
}