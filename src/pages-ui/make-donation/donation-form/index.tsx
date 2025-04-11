'use client';

import { ReactNode, useEffect, useState } from 'react';

import { useSearchParams, useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';

import { LoadingScreen } from '@/components/loading-screen';
import { Button } from '@/components/button/button';
import { Switch } from '@/components/switch';
import { PersonalInformation } from '@/components/personal-information';
import { RadioGroup } from '@/components/radio-group';
import { useAuthStore } from '@/zustand/auth-store';

import { useModalStore } from '@/zustand/modal-store';

import { createDonation, DonationParams } from '@/api/donation/create-donation';
import { createSubscription } from '@/api/donation/create-subscription';
import { getAccountDetails } from '@/api/user-account/account-details';
import { executePayment } from '@/api/donation/execute-payment';
import { getSubscriptionDetails } from '@/api/donation/get-subscription-details';
import { paymentOptions } from '@/utils/constants/payment-options';
import { formatPhoneNumber } from '@/utils/format-phone-number';

// import { Hero } from '../hero';

import { ArrowRightIcon } from '@/components/icons/arrow-right';

import { SevaPicker } from '../seva-picker';

import { Amount } from './amount';
import { Submit } from './submit';
import { Payment } from './payment';
import { validatePersonalInformation, ValidationErrors } from './validation';
import { BillingPeriod, DonationFormValues, DonationSteps, HandleFormValues, PaymentService } from './types';
import { SuccessDonation } from './success-donation';

export enum DonateTypes {
  ONE_TIME = 'One-Time Donation',
  RECURRING = 'Recurring Donation',
}

export enum CurrencyCode {
  USD = 'usd',
  INR = 'inr',
}

const donateTypes = [DonateTypes.ONE_TIME];

const initialValues: DonationFormValues = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  amount: '',
  comment: '',
  consentToContact: false,
  coverFees: false,
  donationDate: new Date().toISOString().split('T')[0], // Default to today's date
};

// 2. Update the initialErrors object
const initialErrors = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  amount: '',
  donationDate: '', // Add this field
};

export const DonationForm = () => {
  const router = useRouter();
  const { accessToken } = useAuthStore();
  const searchParams = useSearchParams();

  const [currentStep, setCurrentStep] = useState(DonationSteps.FORM);
  const [currentCurrency, setCurrentCurrency] = useState(CurrencyCode.USD);
  const [donateType, setDonateType] = useState<DonateTypes>(DonateTypes.ONE_TIME);
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>(BillingPeriod.DAILY);

  const [formValues, setFormValues] = useState<DonationFormValues>(initialValues);
  const [paymentService, setPaymentService] = useState<PaymentService>(PaymentService.STRIPE);

  const [contactDetailsErrors, setContactDetailsErrors] = useState<ValidationErrors>(initialErrors);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPaymentExecuting, setIsPaymentExecuting] = useState<boolean>(false);

  const handleFormValues: HandleFormValues = (field, value) => {
    setFormValues((prev) => {
      const updatedFormValues = { ...prev, [field]: value };
      const { errors } = validatePersonalInformation(updatedFormValues, currentCurrency);
      setContactDetailsErrors((prev) => ({ ...prev, [field]: errors[field as keyof typeof errors] }));
      return updatedFormValues;
    });
  };

  const handleBillingPeriod = (option: BillingPeriod) => {
    setBillingPeriod(option);
  };

  // Update the onSubmit function in DonationForm.tsx to include donationDate
  // This is the critical part that needs to change

  const onSubmit = async () => {
    const { passed, errors } = validatePersonalInformation(formValues, currentCurrency);

    if (!passed) {
      setContactDetailsErrors(errors);
      return;
    }

    setContactDetailsErrors(initialErrors);
    setLoading(true);

    // Destructure donationDate separately from contactDetails
    const { amount, comment, consentToContact, coverFees, donationDate, ...contactDetails } = formValues;

    const params: DonationParams = {
      contactDetails: { ...contactDetails, phoneNumber: formatPhoneNumber(contactDetails.phoneNumber.trim()) },
      amount: Number(amount),
      currency: currentCurrency,
      comment,
      consentToContact,
      paymentService,
      coverFees: !!coverFees,
      senderEmail: 'info@radhakrishnatemple.net',
      donationDate, // Include donationDate in params
    };

    console.log('Submitting with donation date:', donationDate); // Debug log

    try {
      if (paymentService === PaymentService.PAYPAL) {
        const {
          data: { approvalUrl },
        } =
          donateType === DonateTypes.ONE_TIME
            ? await createDonation({ ...params }, accessToken)
            : await createSubscription({ ...params, billingPeriod }, accessToken);

        window.location.href = approvalUrl;
      } else {
        const {
          data: { clientSecret },
        } =
          donateType === DonateTypes.ONE_TIME
            ? await createDonation({ ...params }, accessToken)
            : await createSubscription({ ...params, billingPeriod }, accessToken);

        setClientSecret(clientSecret);
        setCurrentStep(DonationSteps.PAYMENT);
      }
    } catch (error) {
      toast.error((error as AxiosError).message || 'Something went wrong!');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const paymentId = searchParams!.get('paymentId');
  const payerId = searchParams!.get('PayerID');
  const subscriptionId = searchParams!.get('subscription_id');

  useEffect(() => {
    if (paymentId && payerId) {
      setIsPaymentExecuting(true);

      executePayment(paymentId, payerId)
        .then(({ amount }) => {
          handleFormValues('amount', amount);
          setCurrentStep(DonationSteps.SUCCESS);
        })
        .catch((error) => {
          toast.error((error as AxiosError).message || 'Something went wrong!');
          console.error(error);
        })
        .finally(() => setIsPaymentExecuting(false));
    }

    if (subscriptionId && accessToken) {
      setIsPaymentExecuting(true);

      getSubscriptionDetails(subscriptionId, accessToken)
        .then(({ amount, email }) => {
          setFormValues((prevState) => {
            return {
              ...prevState,
              amount: amount.toString(),
              email,
            };
          });
          setCurrentStep(DonationSteps.SUCCESS);
        })
        .catch((error) => {
          console.error(error);
        })
        .finally(() => setIsPaymentExecuting(false));
    }

    if (!accessToken) {
      return;
    }

    const fetchUserInfo = async () => {
      try {
        const { data } = await getAccountDetails(accessToken);

        setFormValues({
          ...formValues,
          firstName: data.firstName ?? '',
          lastName: data.lastName ?? '',
          phoneNumber: data.phoneNumber ?? '',
          email: data.email,
        });
      } catch (error) {
        console.error(error);
      }
    };

    void fetchUserInfo();
  }, [accessToken, paymentId, payerId, subscriptionId]);

  const steps: Record<DonationSteps, ReactNode> = {
    form: (
      <>
        {isPaymentExecuting && <LoadingScreen />}
        <SevaPicker amount={formValues.amount} currentCurrency={currentCurrency} handleFormValues={handleFormValues} />
        <section className="bg-milky pb-20 pt-10 md:mb-[-160px]">
          <div className="relative mx-auto flex max-w-[770px] flex-col gap-8 border border-gray-300 bg-white px-4 py-10  md:rounded-[40px] md:px-8 ">
            <div className="flex flex-col gap-8">
              <Switch
                currentValue={donateType}
                values={donateTypes}
                toggleValue={(type) => setDonateType(type as DonateTypes)}
              />
              {donateType === DonateTypes.RECURRING && !accessToken ? (
                <SignUpToContinue />
              ) : (
                <>
                  <Amount
                    setCurrentCurrency={setCurrentCurrency}
                    currentCurrency={currentCurrency}
                    amount={formValues.amount}
                    error={contactDetailsErrors.amount}
                    handleFormValues={handleFormValues}
                    donateType={donateType}
                    billingPeriod={billingPeriod}
                    handleBillingPeriod={handleBillingPeriod}
                  />
                  <PersonalInformation
                    {...formValues}
                    handleFormValues={handleFormValues}
                    errors={contactDetailsErrors}
                  />

                  <div className="flex flex-col gap-5">
                    <span className="font-ptserif text-2xl font-bold text-heading">Choose payment method</span>
                    <div className="flex flex-col gap-5">
                      <RadioGroup
                        options={currentCurrency === CurrencyCode.INR ? [paymentOptions[0]] : paymentOptions}
                        value={paymentService}
                        onChange={(value) => setPaymentService(value as PaymentService)}
                      />
                    </div>
                  </div>
                  <Submit
                    {...formValues}
                    onSubmit={onSubmit}
                    loading={loading}
                    donateType={donateType}
                    billingPeriod={billingPeriod}
                    currentCurrency={currentCurrency}
                  />
                </>
              )}
            </div>
          </div>
        </section>
      </>
    ),
    payment: (
      <Payment
        clientSecret={clientSecret}
        {...formValues}
        currency={currentCurrency}
        stepForward={() => setCurrentStep(DonationSteps.SUCCESS)}
      />
    ),
    success: (
      <SuccessDonation
        email={formValues.email}
        amount={formValues.amount}
        currency={currentCurrency}
        toFormStep={() => setCurrentStep(DonationSteps.FORM)}
      />
    ),
  };

  return (
    <div>
      {currentStep !== DonationSteps.FORM && (
        <div
          onClick={
            currentStep === DonationSteps.SUCCESS ? () => router.push('/') : () => setCurrentStep(DonationSteps.FORM)
          }
          className="flex cursor-pointer items-center gap-1.5 pl-[26px] pt-[18px] hover:opacity-80"
        >
          <ArrowRightIcon className="rotate-180" />
          <span className="font-satoshi-bold text-base text-heading">
            {currentStep === DonationSteps.SUCCESS ? 'Back to home' : 'Back'}
          </span>
        </div>
      )}
      {steps[currentStep]}
    </div>
  );
};

const SignUpToContinue = () => {
  const { handleModalOpen } = useModalStore();
  return (
    <div className="mt-6 flex flex-col gap-4">
      <h3 className="mb-5 text-center font-satoshi-bold text-3xl text-heading">For registered users only</h3>
      <Button type="button" text="Sign in" variant="contained" color="primary" onClick={() => handleModalOpen(true)} />
    </div>
  );
};
