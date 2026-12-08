export interface RestaurantTable {
  id: string;
  number: number;
  capacity: number;
  isActive: boolean;
  qrToken: string;
  createdAt: Date;
  updatedAt: Date;
}