export interface UpdateCategoryDto {
  name?: string;
  description?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
}