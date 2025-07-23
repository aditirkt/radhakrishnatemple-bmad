import { FC, useEffect, useState } from 'react';
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { type PaymentIntent } from '@stripe/stripe-js';

import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '../../../../components/button/button';

export const CheckoutForm: FC<{ email: string; firstName: string; lastName: string; phoneNumber: string }> = ({
  email,
  firstName,
  lastName,
  phoneNumber,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);

  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const event = searchParams.get('event');

  useEffect(() => {
    if (paymentIntent) {
      const { status } = paymentIntent;

      switch (status) {
        case 'succeeded':
          if (redirect) {
            void router.push(`${redirect}`);
            return;
          }

          void router.push(`/event-registration/success/${event}`);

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
  }, [paymentIntent]);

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
      <PaymentElement options={{ layout: 'accordion' }} />

      <Button
        type="button"
        onClick={confirmPayment}
        variant="contained"
        color="primary"
        text={isLoading ? 'Processing...' : `Pay`}
        disabled={isLoading || !stripe || !elements}
      />
    </div>
  );
};
