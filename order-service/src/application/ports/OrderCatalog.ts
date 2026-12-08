export interface RequestedOrderItem {
  productId: string;
  itemType: "PRODUCT" | "COMBO";
  quantity: number;
}

export interface CatalogItem {
  productId: string;
  productName: string;
  unitPrice: number;
  isAvailable: boolean;
  itemType: "PRODUCT" | "COMBO";
}

export interface OrderCatalog {
  getItems(items: Pick<RequestedOrderItem, "productId" | "itemType">[]): Promise<CatalogItem[]>;
}
