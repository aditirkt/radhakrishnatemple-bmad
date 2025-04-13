import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';

import { type PaymentIntent } from '@stripe/stripe-js';

import { toast } from 'react-toastify';

import { FC, useEffect, useState } from 'react';

import { Button } from '@/components/button/button';

import { formatPrice } from '@/utils/format-price';

import { DonationFormValues } from './types';

import { PaymentProps } from './payment';

import { CurrencyCode } from '.';

type CheckoutForm = Omit<DonationFormValues, 'consentToContact' | 'comment' | 'coverFees' | 'contact'> &
  Pick<PaymentProps, 'stepForward'>;

interface CheckoutFormProps extends CheckoutForm {
  currency?: CurrencyCode;
}

// Define the formatDonationDate function just once
const formatDonationDate = (dateString?: string) => {
  if (!dateString) return 'Not specified';

  try {
    // Split the date string to get year, month, and day
    const [year, month, day] = dateString.split('-').map((num) => parseInt(num, 10));

    // Create date using UTC to avoid timezone issues
    // Month is 0-indexed in JavaScript Date, so subtract 1 from month
    const date = new Date(Date.UTC(year, month - 1, day));

    // Format the date using toLocaleDateString with explicit options
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC', // Ensure UTC timezone is used for display
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Date format error';
  }
};

export const CheckoutForm: FC<CheckoutFormProps> = ({
  firstName,
  lastName,
  email,
  phoneNumber,
  amount,
  donationDate, // This is our selected date
  stepForward,
  currency,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);

  // Debug log to check what date value is being received
  useEffect(() => {
    console.log('Donation date received:', donationDate);
  }, [donationDate]);

  useEffect(() => {
    if (paymentIntent) {
      const { status } = paymentIntent;
      switch (status) {
        case 'succeeded':
          stepForward();
          break;
        case 'requires_payment_method':
          toast.error('Your payment was not successful, please try again.');
          break;
        default:
          toast.info('Something went wrong!');
          break;
      }
    }
  }, [paymentIntent, stepForward]);

  useEffect(() => {
    const paymentContainer = document.getElementById('payment');
    if (paymentContainer) {
      paymentContainer.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
  }, []);

  const confirmPayment = async (): Promise<void> => {
    if (!stripe || !elements) {
      return;
    }
    setIsLoading(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
      confirmParams: {
        receipt_email: email,
        payment_method_data: {
          billing_details: {
            name: `${firstName} ${lastName}`,
            phone: phoneNumber,
            email: email,
          },
        },
      },
    });
    if (paymentIntent) {
      setPaymentIntent(paymentIntent);
      setIsLoading(false);
    }
    if (error) {
      toast.error((error.message as string) || 'Something went wrong!');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col gap-8" id="payment">
      <PaymentElement options={{ layout: 'accordion' }} />

      {donationDate && (
        <div className="text-sm text-primary mt-2 mb-2">
          Seva Date: <span className="font-medium">{formatDonationDate(donationDate)}</span>
        </div>
      )}

      <Button
        type="button"
        onClick={confirmPayment}
        variant="contained"
        color="primary"
        text={isLoading ? 'Processing...' : `Pay ${formatPrice(Number(amount), currency || CurrencyCode.USD)}`}
        disabled={isLoading || !stripe || !elements}
      />
    </div>
  );
};
