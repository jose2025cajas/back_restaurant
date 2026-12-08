import type {
  CustomerProfile,
  CustomerProfileProvider,
} from "../../application/ports/CustomerProfileProvider.js";

import { env } from "../../config/env.js";

interface AuthMeResponse {
  success: boolean;
  data?: {
    profileId: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    address: string | null;
  };
}

export class HttpCustomerProfileProvider
  implements CustomerProfileProvider
{
  async getCurrentProfile(
    accessToken: string,
  ): Promise<CustomerProfile> {
    const baseUrl = env.authServiceUrl.replace(/\/+$/, "");

    const response = await fetch(`${baseUrl}/auth/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(
        `No se pudo obtener el perfil. Auth service respondió ${response.status}.`,
      );
    }

    const body =
      (await response.json()) as AuthMeResponse;

    if (!body.success || !body.data) {
      throw new Error(
        "Auth service no devolvió los datos del perfil.",
      );
    }

    return {
      firstName: body.data.firstName,
      lastName: body.data.lastName,
      phone: body.data.phone,
      address: body.data.address,
    };
  }
}