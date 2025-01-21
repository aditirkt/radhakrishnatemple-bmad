import countryList from 'react-select-country-list';

import { PaymentService } from '@/pages-ui/make-donation/donation-form/types';

export const paymentOptions = [
  {
    id: 1,
    value: PaymentService.STRIPE,
    text: 'Credit card',
  },
  {
    id: 2,
    value: PaymentService.PAYPAL,
    text: 'PayPal',
  },
];

export const countries: { value: string; label: string }[] = [
  { value: 'US', label: 'United States' },
  { value: 'IN', label: 'India' },
  ...countryList()
    .getData()
    .filter(({ value }) => value !== 'US' && value !== 'IN'),
];

export const options = [
  { label: 'Youtube', value: 'youtube' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'JKYog Emails', value: 'emails' },
  { label: 'SMS/Whatsapp', value: 'sms' },
  { label: 'Website', value: 'website' },
];
