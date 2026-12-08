import type {
  Account,
  AccountStatus,
} from "../../domain/entities/Account.js";

import type {
  AccountRepository,
  CreateAccountData,
} from "../../domain/repositories/AccountRepository.js";

import { prisma } from "../../config/database.js";
import type { StaffAccountSummary } from "../../domain/entities/StaffAccountSummary.js";

export class PrismaAccountRepository implements AccountRepository {
  async findAllStaff(): Promise<StaffAccountSummary[]> {
    const accounts = await prisma.account.findMany({
      where: {
        profile: {
          role: {
            name: { in: ["ADMIN", "CAJERO", "MOZO", "COCINERO"] },
          },
        },
      },
      select: {
        id: true,
        email: true,
        status: true,
        createdAt: true,
        profile: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            role: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return accounts.map((account) => ({
      accountId: account.id,
      profileId: account.profile.id,
      firstName: account.profile.firstName,
      lastName: account.profile.lastName,
      email: account.email,
      phone: account.profile.phone,
      role: account.profile.role.name,
      status: account.status,
      createdAt: account.createdAt,
    }));
  }

  async findById(id: string): Promise<Account | null> {
    const account = await prisma.account.findUnique({
      where: {
        id,
      },
    });

    return account;
  }

  async findByEmail(email: string): Promise<Account | null> {
    const account = await prisma.account.findUnique({
      where: {
        email,
      },
    });

    return account;
  }

  async findByProfileId(
    profileId: string,
  ): Promise<Account | null> {
    const account = await prisma.account.findUnique({
      where: {
        profileId,
      },
    });

    return account;
  }

  async create(data: CreateAccountData): Promise<Account> {
    const account = await prisma.account.create({
      data: {
        profileId: data.profileId,
        email: data.email,
        passwordHash: data.passwordHash,
        status: data.status,
        emailVerified: data.emailVerified,
      },
    });

    return account;
  }

  async updateStatus(
    id: string,
    status: AccountStatus,
  ): Promise<Account> {
    const account = await prisma.account.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    return account;
  }
}
