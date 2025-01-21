import { UserAccountDetails } from '@/types/user-account-details';

import { UserAccountApi } from '@/utils/constants/api-urls';

import { api } from '../axios';

export const getAccountDetails = (accessToken: string, withAvatar?: boolean) => {
  return api.get<UserAccountDetails>(
    UserAccountApi.GET_ACCOUNT_DETAILS + `${withAvatar ? '?includeAvatar=true' : ''}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
};

type UpdateAccountDetailsBody = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  PAN?: string;
};

export const updateAccountDetails = (accessToken: string, body: UpdateAccountDetailsBody) => {
  return api.put<UserAccountDetails>(UserAccountApi.UPDATE_ACCOUNT_DETAILS, body, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
};
