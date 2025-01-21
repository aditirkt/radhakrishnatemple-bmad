import { UserAccountApi } from '@/utils/constants/api-urls';

import { api } from '../axios';

export const uploadAvatar = (accessToken: string, body: FormData) => {
  return api.post(UserAccountApi.ADD_AVATAR, body, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
};

export const deleteAvatar = (accessToken: string) => {
  return api.delete(UserAccountApi.DELETE_AVATAR, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
};
