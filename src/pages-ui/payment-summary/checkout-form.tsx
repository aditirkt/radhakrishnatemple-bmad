import { FC, useEffect, useState } from 'react';
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { type PaymentIntent } from '@stripe/stripe-js';

import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '../../components/button/button';

export const CheckoutForm: FC<{
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  amount?: number;
  currency?: string;
  event?: string;
  onPaymentSuccess?: () => void;
}> = ({ email, firstName, lastName, phoneNumber, amount, currency = 'USD', event, onPaymentSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);

  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const eventFromParams = searchParams.get('event');
  // Use event prop if provided, otherwise fall back to search params
  const eventSlug = event || eventFromParams;

  useEffect(() => {
    if (paymentIntent) {
      const { status } = paymentIntent;

      switch (status) {
        case 'succeeded':
          if (onPaymentSuccess) {
            onPaymentSuccess();
            return;
          }

          if (redirect) {
            void router.push(`${redirect}`);
            return;
          }

          // If no callback or redirect is provided, show a generic success message
          setMessage('Payment successful! Your registration has been completed.');
          setIsLoading(false);
          break;
        case 'processing':
          setMessage('Your payment is processing.');
          break;
        case 'requires_payment_method':
          setMessage('Your payment was not successful, please try again.');
          setIsLoading(false);
          break;
        default:
          setMessage('Something went wrong.');
          setIsLoading(false);
          break;
      }
    }
  }, [paymentIntent, redirect, eventSlug, router]);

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
    }

    if (error) {
      setMessage(error.message as string);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col gap-5">
      {message && <div className="mb-3 font-satoshi-medium text-2xl text-red-500">{message}</div>}

      {stripe && elements ? (
        <>
          <PaymentElement
            options={{ layout: 'accordion' }}
            onLoaderStart={() => console.log('Payment element loading...')}
            onReady={() => console.log('Payment element ready')}
            onFocus={() => console.log('Payment element focused')}
            onBlur={() => console.log('Payment element blurred')}
            onChange={(event) => {
              console.log('Payment element changed:', event);
            }}
            onEscape={() => console.log('Payment element escaped')}
          />

          <Button
            type="button"
            onClick={confirmPayment}
            variant="contained"
            color="primary"
            text={
              isLoading ? 'Processing...' : amount ? `Pay ${currency === 'INR' ? '₹' : '$'}${amount.toFixed(2)}` : 'Pay'
            }
            disabled={isLoading || !stripe || !elements}
          />
        </>
      ) : (
        <div className="text-center py-8">
          <div className="text-red-500 mb-4">Loading payment form...</div>
          <div className="text-sm text-gray-500">Please wait while we initialize the payment system.</div>
        </div>
      )}
    </div>
  );
};
