import { ChangeEvent, FC } from 'react';

import { toast } from 'react-toastify';

import { useUserStore } from '@/zustand/user-store';
import { useAuthStore } from '@/zustand/auth-store';
import { deleteAvatar, uploadAvatar } from '@/api/user-account/user-avatar';
import { useLoadingStore } from '@/zustand/loading-store';
import { Button } from '@/components/button/button';
import { Avatar } from '@/components/avatar';

export const UserAvatar: FC = () => {
  const {
    accountDetails: { firstName, avatarUrl },
    fetchAccountDetails,
  } = useUserStore();
  const { accessToken } = useAuthStore();
  const { isLoading, toggleLoading } = useLoadingStore();

  const hanldeUploadAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && accessToken) {
      const formData = new FormData();
      formData.append('avatar', e.target.files[0]);

      try {
        toggleLoading(true);
        await uploadAvatar(accessToken, formData);
        await fetchAccountDetails(accessToken, true);
      } catch (error) {
        toast.error((error as Error).message || 'Something went wrong!');
        console.error(error);
      } finally {
        toggleLoading(false);
      }
    }
  };

  const handleDeleteAvatar = async () => {
    if (accessToken) {
      try {
        toggleLoading(true);
        await deleteAvatar(accessToken);
        await fetchAccountDetails(accessToken, true);
      } catch (error) {
        toast.error((error as Error).message || 'Something went wrong!');
        console.error(error);
      } finally {
        toggleLoading(false);
      }
    }
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <h5 className="font-ptserif text-2xl font-bold text-heading">User avatar</h5>
      <div className="flex flex-col items-center gap-6 lg:flex-row">
        <Avatar url={avatarUrl} letter={firstName?.[0]} size={116} />
        <div className="flex flex-col py-1.5">
          <span className="max-w-[403px] text-center font-satoshi-regular text-base text-primary-text lg:text-left">
            This photo is seen by others when they view your profile, messages and reports.
          </span>
          <div className="mt-4 flex justify-center gap-5 lg:justify-start">
            <div className="flex flex-row items-center gap-3">
              <input type="file" id="custom-input" onChange={hanldeUploadAvatar} hidden accept="image/*" />
              <label
                htmlFor="custom-input"
                className={`z-10  
              inline-flex w-full
              cursor-pointer
              items-center justify-center rounded-[100px]
              border bg-white
              px-4 py-2.5 text-center font-satoshi-bold
              text-base text-neutral-900 hover:bg-gray-50 lg:w-fit ${isLoading && 'ponter-events-none opacity-50'}`}
              >
                Upload a photo
              </label>
            </div>
            {avatarUrl && (
              <Button
                variant="outlined"
                color="primary"
                type="button"
                text="Delete avatar"
                size="small"
                onClick={handleDeleteAvatar}
                disabled={isLoading}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
