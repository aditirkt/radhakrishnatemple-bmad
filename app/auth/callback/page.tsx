'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { FC, useEffect, useState } from 'react';

import { createClient } from '@/utils/supabase/client';

const Page: FC = () => {
  const supabase = createClient();
  const router = useRouter();
  const params = useSearchParams();

  const [message, setMessage] = useState('Completing authentication...');

  useEffect(() => {
    async function setSession() {
      try {
        // Extract tokens from URL hash
        // const hashParams = new URLSearchParams(
        //   window.location.hash.substring(1), // Remove the # character
        // );

        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');

        if (!accessToken) {
          setMessage('Please try again.');
          return;
        }

        console.log(accessToken, refreshToken, 'tokens');

        // Set the session manually in Supabase
        const { data, error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken!,
        });

        console.log(data, 'auth data');

        if (error) throw error;

        // Get the return URL or default to homepage
        const returnUrl = localStorage.getItem('returnUrl') || '/';
        console.log(returnUrl, 'returnUrl');

        localStorage.removeItem('returnUrl'); // Clean up

        // Redirect to the original page
        router.push(returnUrl);
      } catch (error) {
        console.error('Auth error:', error);
        setMessage('Authentication failed. Please try again.');
      }
    }

    void setSession();
  }, [router]);

  return <main className="flex h-screen items-start justify-center pt-80 font-satoshi-regular text-xl">{message}</main>;
};

export default Page;
