import { FC, useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import countryList from 'react-select-country-list';
import { ErrorMessage } from '@hookform/error-message';

import { Input } from '@/components/input/input';
import { useUserStore } from '@/zustand/user-store';
import { Button } from '@/components/button/button';
import { useAuthStore } from '@/zustand/auth-store';
import { UserAccountDetails } from '@/types/user-account-details';
import { useLoadingStore } from '@/zustand/loading-store';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { RadioGroup } from '@/components/radio-group';
import { CustomSelectInner } from '@/components/custom-select/custom-select';

import { userDetailsSchema } from './validation';

const countries: { value: string; label: string }[] = [
  { value: 'US', label: 'United States' },
  { value: 'IN', label: 'India' },
  ...countryList()
    .getData()
    .filter(({ value }) => value !== 'US' && value !== 'IN'),
];

const genderOptions = [
  { id: 1, text: 'Male', value: 'male' },
  { id: 2, text: 'Female', value: 'female' },
];

type SchemaFields = Omit<UserAccountDetails, 'avatarUrl'>;

export const PersonalDetails: FC = () => {
  const { accessToken } = useAuthStore();
  const { isLoading } = useLoadingStore();
  const { accountDetails, updateAccountDetails } = useUserStore();
  const isMobile = useBreakpoint();

  const {
    reset,
    handleSubmit,
    control,
    watch,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(userDetailsSchema()),
    defaultValues: accountDetails as SchemaFields,
  });

  const country = watch('country');

  useEffect(() => {
    if (accountDetails) {
      if (!accountDetails.state) {
        accountDetails.state = '';
      }

      reset(accountDetails);
    }
  }, [accountDetails]);

  const onSubmit = async (formValues: Omit<UserAccountDetails, 'avatarUrl'>) => {
    if (!accessToken || !isDirty) {
      return;
    }

    const body: Omit<UserAccountDetails, 'avatarUrl'> = {
      firstName: formValues.firstName,
      lastName: formValues.lastName,
      phoneNumber: formValues.phoneNumber,
      email: formValues.email,
      age: Number(formValues.age) as unknown as string, // fix it later
      city: formValues.city,
      country: formValues.country,
      gender: formValues.gender,
      state: formValues.state,
      zipCode: formValues.zipCode || null,
    };

    await updateAccountDetails(accessToken, body);
  };

  const formInputs = useMemo(() => {
    const data = [
      {
        id: 1,
        label: 'First name *',
        placeholder: 'First name',
        name: 'firstName',
        type: 'text',
        hide: false,
      },
      {
        id: 2,
        label: 'Last name *',
        placeholder: 'Last name',
        name: 'lastName',
        type: 'text',
        hide: false,
      },
      {
        id: 4,
        label: 'Email *',
        placeholder: 'Type your email',
        name: 'email',
        type: 'email',
        hide: false,
      },
      {
        id: 5,
        label: 'Phone *',
        placeholder: '+15555555555',
        name: 'phoneNumber',
        type: 'tel',
        hide: false,
      },
      {
        id: 6,
        label: 'Country *',
        placeholder: 'Choose...',
        name: 'country',
        type: 'text',
        hide: false,
      },
      {
        id: 7,
        label: 'City',
        placeholder: 'Type your city',
        name: 'city',
        type: 'text',
        hide: false,
      },
      {
        id: 8,
        label: 'State',
        placeholder: 'Type your state',
        name: 'state',
        type: 'text',
        hide: country !== 'United States',
      },
      {
        id: 9,
        label: 'ZIP code',
        placeholder: 'Type your ZIP code',
        name: 'zipCode',
        type: 'text',
        hide: false,
      },
      {
        id: 10,
        label: 'Age',
        placeholder: 'Type your age',
        name: 'age',
        type: 'text',
        hide: false,
      },
    ] as const;

    return data;
  }, [country]);

  return (
    <>
      <div className="w-full max-w-[756px]">
        <h5 className="mb-6 font-ptserif text-2xl font-bold text-heading">Personal details</h5>
        <div className="grid gap-5 lg:grid-cols-2">
          {formInputs
            .filter((input) => !input.hide)
            .map(({ id, label, placeholder, name, type }) => {
              if (name === 'country') {
                return (
                  <Controller
                    key={id}
                    name={name}
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-col gap-1">
                        <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Country *</span>
                        <CustomSelectInner<{ value: string; label: string }>
                          {...field}
                          options={countries}
                          country
                          value={countries.find((country) => country.label === field.value)!}
                          onChange={(country) => field.onChange(country!.label)}
                          placeholder={placeholder}
                        />
                      </div>
                    )}
                  />
                );
              }

              return (
                <div key={id} className="flex flex-col gap-1">
                  <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">{label}</span>
                  <Controller
                    name={name}
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        value={field.value || ''}
                        id={id.toString()}
                        placeholder={placeholder}
                        type={type}
                        error={name in errors}
                      />
                    )}
                  />
                  <ErrorMessage
                    errors={errors}
                    name={name}
                    render={({ message }) => (
                      <span className="ml-3 font-satoshi-medium text-sm text-red-500">{message}</span>
                    )}
                  />
                </div>
              );
            })}
        </div>
        <div className="mt-5 flex flex-col gap-1">
          <span className="ml-5 font-satoshi-medium text-base text-heading">Gender</span>
          <div className="ml-5 flex gap-5">
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  value={field.value || ''}
                  onChange={(value) => {
                    field.onChange(value);
                  }}
                  options={genderOptions}
                />
              )}
            />
          </div>
        </div>
      </div>
      <Button
        full={isMobile}
        type="button"
        variant="contained"
        color="primary"
        onClick={handleSubmit(onSubmit)}
        text={isLoading ? 'Processing...' : 'Save changes'}
        disabled={isLoading || !isDirty}
      />
    </>
  );
};
