export interface Profile {
  id: string;

  firstName: string;
  lastName: string;

  phone?: string | null;
  photoUrl?: string | null;
  address?: string | null;

  roleId: string;

  createdAt: Date;
  updatedAt: Date;
}