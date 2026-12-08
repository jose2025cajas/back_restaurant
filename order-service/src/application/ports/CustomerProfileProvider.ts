export interface CustomerProfile {
  firstName: string;
  lastName: string;
  phone: string | null;
  address: string | null;
}

export interface CustomerProfileProvider {
  getCurrentProfile(accessToken: string): Promise<CustomerProfile>;
}