import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

export const formatPrice = (price: number = 0, currencyCode: CurrencyCode = CurrencyCode.USD) => {
  let currencySymbol: string;

  switch (currencyCode) {
    case CurrencyCode.USD:
      currencySymbol = '$';
      break;
    case CurrencyCode.INR:
      currencySymbol = '₹';
      break;
    default:
      currencySymbol = '$';
      break;
  }

  return `${currencySymbol}${price}`;
};
