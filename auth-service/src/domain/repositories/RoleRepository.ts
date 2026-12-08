import type { Role } from "../entities/Role.js";

export interface RoleRepository {
    findById(id: String): Promise<Role | null >

    findByName(name: String): Promise<Role | null>
}