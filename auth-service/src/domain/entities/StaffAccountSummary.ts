export interface StaffAccountSummary {
  accountId: string;
  profileId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: string;
  status: string;
  createdAt: Date;
}
