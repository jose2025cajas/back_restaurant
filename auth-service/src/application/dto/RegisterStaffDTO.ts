import type { RegisterDTO } from "./RegisterDTO.js";

export type StaffRoleName = "ADMIN" | "CAJERO" | "MOZO" | "COCINERO";

export interface RegisterStaffDTO extends RegisterDTO {
  role: StaffRoleName;
}
