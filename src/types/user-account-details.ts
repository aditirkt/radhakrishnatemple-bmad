export type UserAccountDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  avatarUrl: string;
  country: string;
  age: string;
  city?: string | null;
  gender: string;
  state?: string | null;
  zipCode?: string | null;
};
