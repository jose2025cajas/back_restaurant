export type AccountStatus = 
| "ACTIVE"
| "INACTIVE"
| "BLOCKED"

export interface Account {
    id: string,
    profileId: string,
    email: string,
    passwordHash: string,
    status: AccountStatus,
    emailVerified: boolean,
    createdAt: Date,
    updatedAt: Date,
}