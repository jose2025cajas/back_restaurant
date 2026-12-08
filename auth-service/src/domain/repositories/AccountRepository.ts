import type {
  Account,
  AccountStatus,
} from "../entities/Account.js";
import type { StaffAccountSummary } from "../entities/StaffAccountSummary.js";

export interface CreateAccountData {
  profileId: string;
  email: string;
  passwordHash: string;
  status: AccountStatus;
  emailVerified: boolean;
}

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;

  findByEmail(email: string): Promise<Account | null>;

  findByProfileId(profileId: string): Promise<Account | null>;

  create(data: CreateAccountData): Promise<Account>;

  updateStatus(
    id: string,
    status: AccountStatus,
  ): Promise<Account>;

  findAllStaff(): Promise<StaffAccountSummary[]>;
}
