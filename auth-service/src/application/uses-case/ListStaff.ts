import type { AccountRepository } from "../../domain/repositories/AccountRepository.js";

export class ListStaff {
  constructor(private readonly accountRepository: AccountRepository) {}

  execute() {
    return this.accountRepository.findAllStaff();
  }
}
