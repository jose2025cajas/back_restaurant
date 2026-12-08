import type { Request, Response } from "express";
import type { Combo } from "../../domain/entities/Combo.js";
import type { Product } from "../../domain/entities/Product.js";
import {
  addComboFavorite,
  addFavorite,
  listMyComboFavorites,
  listMyFavorites,
  removeComboFavorite,
  removeFavorite,
} from "../../config/container.js";

function toProductResponse(product: Product) {
  return {
    id: product.id,
    code: product.code,
    categoryId: product.categoryId,
    name: product.name,
    description: product.description,
    price: product.price,
    imageUrl: product.imageUrl,
    isAvailable: product.isAvailable,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

function toComboResponse(combo: Combo) {
  return {
    id: combo.id,
    code: combo.code,
    name: combo.name,
    description: combo.description,
    price: combo.price,
    imageUrl: combo.imageUrl,
    isAvailable: combo.isAvailable,
    products: combo.products.map((product) => ({
      productId: product.productId,
      quantity: product.quantity,
    })),
    createdAt: combo.createdAt,
    updatedAt: combo.updatedAt,
  };
}

function getRouteId(
  request: Request,
  parameterName: string,
): string | undefined {
  const value = request.params[parameterName];
  return Array.isArray(value) ? value[0] : value;
}

function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value,
  );
}

export class FavoriteController {
  listMine = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const profileId = request.user?.profileId;

    if (!profileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para ver tus favoritos.",
      });
      return;
    }

    try {
      const [products, combos] = await Promise.all([
        listMyFavorites.execute(profileId),
        listMyComboFavorites.execute(profileId),
      ]);

      response.status(200).json({
        success: true,
        data: {
          products: products.map(toProductResponse),
          combos: combos.map(toComboResponse),
        },
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudieron obtener tus favoritos.",
      });
    }
  };

  add = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const profileId = request.user?.profileId;
    const productId = getRouteId(request, "productId");

    if (!profileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para guardar favoritos.",
      });
      return;
    }

    if (!productId || !isUuid(productId)) {
      response.status(400).json({
        success: false,
        message: "El identificador del producto no es válido.",
      });
      return;
    }

    try {
      await addFavorite.execute(profileId, productId);

      response.status(200).json({
        success: true,
        message: "Producto agregado a tus favoritos.",
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El producto no existe."
      ) {
        response.status(404).json({
          success: false,
          message: error.message,
        });
        return;
      }

      response.status(500).json({
        success: false,
        message: "No se pudo agregar el producto a tus favoritos.",
      });
    }
  };

  remove = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const profileId = request.user?.profileId;
    const productId = getRouteId(request, "productId");

    if (!profileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para modificar tus favoritos.",
      });
      return;
    }

    if (!productId || !isUuid(productId)) {
      response.status(400).json({
        success: false,
        message: "El identificador del producto no es válido.",
      });
      return;
    }

    try {
      await removeFavorite.execute(profileId, productId);

      response.status(200).json({
        success: true,
        message: "Producto quitado de tus favoritos.",
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudo quitar el producto de tus favoritos.",
      });
    }
  };

  addCombo = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const profileId = request.user?.profileId;
    const comboId = getRouteId(request, "comboId");

    if (!profileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para guardar favoritos.",
      });
      return;
    }

    if (!comboId || !isUuid(comboId)) {
      response.status(400).json({
        success: false,
        message: "El identificador del combo no es válido.",
      });
      return;
    }

    try {
      await addComboFavorite.execute(profileId, comboId);

      response.status(200).json({
        success: true,
        message: "Combo agregado a tus favoritos.",
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El combo no existe."
      ) {
        response.status(404).json({
          success: false,
          message: error.message,
        });
        return;
      }

      response.status(500).json({
        success: false,
        message: "No se pudo agregar el combo a tus favoritos.",
      });
    }
  };

  removeCombo = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const profileId = request.user?.profileId;
    const comboId = getRouteId(request, "comboId");

    if (!profileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para modificar tus favoritos.",
      });
      return;
    }

    if (!comboId || !isUuid(comboId)) {
      response.status(400).json({
        success: false,
        message: "El identificador del combo no es válido.",
      });
      return;
    }

    try {
      await removeComboFavorite.execute(profileId, comboId);

      response.status(200).json({
        success: true,
        message: "Combo quitado de tus favoritos.",
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudo quitar el combo de tus favoritos.",
      });
    }
  };
}