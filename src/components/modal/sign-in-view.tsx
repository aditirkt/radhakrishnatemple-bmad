import * as yup from 'yup';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import { yupResolver } from '@hookform/resolvers/yup';
import { FC, useState } from 'react';
import { toast } from 'react-toastify';

import { cn } from '@/utils/tailwind';

import { createClient } from '@/utils/supabase/client';

import { Input } from '../input/input';
import { GoogleIcon } from '../icons/google';
import { AppleIcon } from '../icons/apple';
import { ArrowRightIcon } from '../icons/arrow-right';

export const SignInView: FC = () => {
  const supabase = createClient();

  const [step, setStep] = useState<'sendOtp' | 'verifyOtp'>('sendOtp');
  const [loading, setLoading] = useState(false);

  const [otpSent, setOtpSent] = useState(false);

  const pathname = usePathname();

  const signInForm = useForm<{ email: string }>({
    resolver: yupResolver(yup.object({ email: yup.string().email().required('Field is required') })),
  });

  const verifyForm = useForm<{ email: string; token: string }>({
    resolver: yupResolver(
      yup.object({
        email: yup.string().email().required('Field is required'),
        token: yup
          .string()
          .required('Field is required')
          .matches(/^\d+$/, 'The field should have digits only')
          .min(6, 'Must be exactly 6 digits')
          .max(6, 'Must be exactly 6 digits'),
      }),
    ),
    defaultValues: {
      email: signInForm.getValues().email,
    },
  });

  const onBackHandler = () => {
    setOtpSent(false);
    setStep('sendOtp');
  };

  const onSignInFormSubmit = async ({ email }: { email: string }) => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOtp({
        email,
      });

      if (error) {
        signInForm.setError('email', { message: error.message });
      }

      verifyForm.setValue('email', email);

      setOtpSent(true);
      setStep('verifyOtp');
    } catch (error) {
      toast.error((error as Error).message || 'Something went wrong!');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onVerifySubmit = async ({ email, token }: { email: string; token: string }) => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'email',
      });

      if (error) {
        verifyForm.setError('token', { message: error.message });
      }

      setOtpSent(false);
      toast.success('Sign in is successful');
    } catch (error) {
      toast.error((error as Error).message || 'Something went wrong!');
      console.log(error, 'error');
    } finally {
      setLoading(false);
    }
  };

  const signInWithOAuth = async (provider: 'google' | 'apple') => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback?next=${pathname}`,
      },
    });
  };

  return (
    <>
      <div className="flex flex-col items-center justify-start gap-3 ">
        <h3 className="text-center font-ptserif text-[40px] font-bold leading-[48px] text-heading">Sign In</h3>
        <span className="text-center font-satoshi-regular text-lg leading-normal text-primary">
          Sign in to register and participate in online retreats and events.
        </span>
      </div>

      <div className="flex w-full max-w-[354px] flex-col gap-4">
        <button
          className="m-auto flex w-full items-center gap-3 self-stretch rounded-[56px] border border-solid border-dark-beige bg-white py-2.5 pl-20 pr-10 hover:cursor-pointer hover:bg-gray-50"
          onClick={() => signInWithOAuth('google')}
        >
          <div className="flex size-8 items-center justify-center rounded-full border border-warm-gray bg-white">
            <GoogleIcon />
          </div>
          <span className="font-satoshi-bold text-base">Sign In with Google</span>
        </button>

        <button
          className="m-auto flex w-full items-center gap-3 self-stretch rounded-[56px] border border-solid border-dark-beige bg-white py-2.5 pl-20 pr-10 hover:cursor-pointer hover:bg-gray-50"
          onClick={() => signInWithOAuth('apple')}
        >
          <div className="flex size-8 items-center justify-center rounded-full bg-white">
            <AppleIcon />
          </div>
          <span className="font-satoshi-bold text-base">Sign In with Apple</span>
        </button>
        <div className="relative flex justify-center before:absolute before:left-2 before:top-1/2 before:h-px before:w-[150px] before:rounded before:bg-dark-beige after:absolute after:right-2 after:top-1/2 after:h-px after:w-[150px] after:rounded after:bg-dark-beige">
          <span className="z-10 font-satoshi-regular text-base text-[#ABA293]">Or</span>
        </div>

        {step === 'sendOtp' && (
          <form className="w-full" onSubmit={signInForm.handleSubmit(onSignInFormSubmit)}>
            <Controller
              name="email"
              control={signInForm.control}
              render={({ field }) => (
                <>
                  <Input
                    {...field}
                    error={!!signInForm.formState.errors['email']}
                    placeholder="Enter your E-mail address..."
                    disabled={loading}
                    button={
                      <button
                        type="submit"
                        className={cn(
                          'rounded-full p-3 ',
                          loading ? 'bg-orange-500/50' : 'bg-orange-500 hover:bg-orange-400',
                        )}
                      >
                        <ArrowRightIcon width={16} height={16} variant="secondary" />
                      </button>
                    }
                  />
                  <ErrorMessage
                    errors={signInForm.formState.errors}
                    name="email"
                    render={({ message }) => (
                      <span className="ml-3 font-satoshi-medium text-sm text-red-500">{message}</span>
                    )}
                  />
                </>
              )}
            />
          </form>
        )}

        {step === 'verifyOtp' && (
          <form className="w-full" onSubmit={verifyForm.handleSubmit(onVerifySubmit)}>
            <Controller
              name="token"
              control={verifyForm.control}
              render={({ field }) => (
                <>
                  <Input
                    {...field}
                    error={!!verifyForm.formState.errors['token']}
                    placeholder="Enter your OTP code..."
                    disabled={loading}
                    button={
                      <button
                        type="submit"
                        className={cn(
                          'rounded-full p-3 ',
                          loading ? 'bg-orange-500/50' : 'bg-orange-500 hover:bg-orange-400',
                        )}
                      >
                        <ArrowRightIcon width={16} height={16} variant="secondary" />
                      </button>
                    }
                  />
                  <ErrorMessage
                    errors={verifyForm.formState.errors}
                    name="token"
                    render={({ message }) => (
                      <span className="ml-3 font-satoshi-medium text-sm text-red-500">{message}</span>
                    )}
                  />
                </>
              )}
            />
            <div className="flex items-center justify-between px-4 py-2">
              <span
                className="flex cursor-pointer items-center gap-2 font-satoshi-regular"
                onClick={() => onBackHandler()}
              >
                <ArrowRightIcon width={16} height={16} variant="primary-dark" className="rotate-180" />
                Back
              </span>
              {otpSent && (
                <span className="ml-3 text-center font-satoshi-medium text-sm text-green-600">
                  Check you email for OTP code
                </span>
              )}
            </div>

            <div
              className="mt-5 cursor-pointer text-center font-satoshi-regular text-base leading-normal text-stone-600 underline hover:opacity-50"
              onClick={signInForm.handleSubmit(onSignInFormSubmit)}
            >
              Resend OTP code
            </div>
          </form>
        )}
      </div>

      <div className="text-center">
        <span className="font-satoshi-regular text-base leading-normal text-stone-600">
          By clicking on Continue, you accept our
        </span>
        <span className="font-satoshi-regular text-lg leading-normal text-stone-600"> </span>
        <Link
          target="_blank"
          href="/terms"
          className="font-satoshi-medium text-base leading-normal text-orange-500 underline"
        >
          Terms of Service
        </Link>
        <span className="font-satoshi-regular text-base text-stone-600"> and </span>
        <Link target="_blank" href="/privacy" className="font-satoshi-medium text-base text-orange-500 underline">
          Privacy Policy
        </Link>
      </div>
    </>
  );
};
