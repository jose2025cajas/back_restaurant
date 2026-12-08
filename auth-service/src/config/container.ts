import { PrismaRoleRepository } from "../infrastructure/repositories/PrismaRoleRepository.js";
import { PrismaProfileRepository } from "../infrastructure/repositories/PrismaProfileRepository.js";
import { PrismaAccountRepository } from "../infrastructure/repositories/PrismaAccountRepository.js";
import { PrismaRefreshTokenRepository } from "../infrastructure/repositories/PrismaRefreshTokenRepository.js";
import { PrismaSessionRepository } from "../infrastructure/repositories/PrismaSessionRepository.js";

import { Argon2PasswordHasher } from "../infrastructure/security/Argon2PasswordHasher.js";
import { Sha256TokenHasher } from "../infrastructure/security/Sha256TokenHasher.js";
import { JwtTokenService } from "../infrastructure/security/JwtTokenService.js";

import { RegisterUser } from "../application/uses-case/RegisterUser.js";
import { LoginUser } from "../application/uses-case/LoginUser.js";
import { RefreshAccessToken } from "../application/uses-case/RefreshAccessToken.js";
import { LogoutUser } from "../application/uses-case/LogoutUser.js";
import { UpdateAccountStatus } from "../application/uses-case/UpdateAccountStatus.js";
import { GetProfileById } from "../application/uses-case/GetProfileById.js";
import { UpdateProfile } from "../application/uses-case/UpdateProfile.js";
import { RegisterStaff } from "../application/uses-case/RegisterStaff.js";
import { ListStaff } from "../application/uses-case/ListStaff.js";

const roleRepository =
  new PrismaRoleRepository();

const profileRepository =
  new PrismaProfileRepository();

const accountRepository =
  new PrismaAccountRepository();

const refreshTokenRepository =
  new PrismaRefreshTokenRepository();

const sessionRepository =
  new PrismaSessionRepository();

const passwordHasher =
  new Argon2PasswordHasher();

const tokenHasher =
  new Sha256TokenHasher();

const tokenService =
  new JwtTokenService();

export const registerUser =
  new RegisterUser(
    roleRepository,
    profileRepository,
    accountRepository,
    passwordHasher,
  );

export const registerStaff = new RegisterStaff(
  roleRepository,
  profileRepository,
  accountRepository,
  passwordHasher,
);

export const listStaff = new ListStaff(accountRepository);

export const loginUser =
  new LoginUser(
    accountRepository,
    profileRepository,
    roleRepository,
    refreshTokenRepository,
    sessionRepository,
    passwordHasher,
    tokenHasher,
    tokenService,
  );

export const refreshAccessToken =
  new RefreshAccessToken(
    refreshTokenRepository,
    accountRepository,
    profileRepository,
    sessionRepository,
    tokenHasher,
    tokenService,
  );

export const logoutUser =
  new LogoutUser(
    sessionRepository,
  );

  export const updateAccountStatus =
  new UpdateAccountStatus(
    accountRepository,
  );

  export const getProfileById =
  new GetProfileById(profileRepository);

  export const updateProfile = new UpdateProfile(profileRepository);
