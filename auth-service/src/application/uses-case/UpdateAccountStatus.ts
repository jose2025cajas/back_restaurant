import type {
  AccountRepository,
} from "../../domain/repositories/AccountRepository.js";

import type {
  AccountStatus,
} from "../../domain/entities/Account.js";

import {
  NotFoundError,
} from "../../domain/errors/NotFoundError.js";

export class UpdateAccountStatus {
  constructor(
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(
    accountId: string,
    status: AccountStatus,
  ) {
    const account =
      await this.accountRepository.findById(
        accountId,
      );

    if (!account) {
      throw new NotFoundError(
        "Cuenta no encontrada",
      );
    }

    return this.accountRepository.updateStatus(
      accountId,
      status,
    );
  }
}