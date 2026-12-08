import { env } from "../../config/env.js";
import type {
  CatalogItem,
  OrderCatalog,
} from "../../application/ports/OrderCatalog.js";

interface CatalogApiResponse {
  success: boolean;
  data?: {
    props?: Record<string, unknown>;
    id?: unknown;
    name?: unknown;
    price?: unknown;
    isAvailable?: unknown;
  } | null;
}

export class HttpOrderCatalog implements OrderCatalog {
  async getItems(
    requestedItems: { productId: string; itemType: "PRODUCT" | "COMBO" }[],
  ): Promise<CatalogItem[]> {
    const results = await Promise.all(
      requestedItems.map(async ({ productId, itemType }) => {
        const collection = itemType === "COMBO" ? "combos" : "products";
        const url = `${env.productServiceUrl}/${collection}/${encodeURIComponent(productId)}`;
        const response = await fetch(url);

        if (response.status === 404) return null;
        if (!response.ok) {
          throw new Error(`product-service respondió HTTP ${response.status}.`);
        }

        const body = (await response.json()) as CatalogApiResponse;
        const raw = body.data;
        const item = raw?.props && typeof raw.props === "object" ? raw.props : raw;

        if (
          body.success !== true ||
          !item ||
          typeof item.id !== "string" ||
          typeof item.name !== "string" ||
          typeof item.isAvailable !== "boolean"
        ) {
          throw new Error("La respuesta de product-service no es válida.");
        }

        const unitPrice = Number(item.price);
        if (!Number.isFinite(unitPrice) || unitPrice < 0) {
          throw new Error(`El artículo ${item.id} tiene un precio inválido.`);
        }

        return {
          productId: item.id,
          productName: item.name,
          unitPrice,
          isAvailable: item.isAvailable,
          itemType,
        };
      }),
    );

    return results.filter((item): item is CatalogItem => item !== null);
  }
}
