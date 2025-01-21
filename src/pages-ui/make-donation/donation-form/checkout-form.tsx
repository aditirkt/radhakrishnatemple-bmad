import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

import { type PaymentIntent } from '@stripe/stripe-js';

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

export const CheckoutForm: FC<CheckoutFormProps> = ({
  firstName,
  lastName,
  email,
  phoneNumber,
  amount,
  stepForward,
  currency,
}) => {
  const stripe = useStripe();
  const elements = useElements();

  const [isLoading, setIsLoading] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);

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
  }, [paymentIntent]);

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
