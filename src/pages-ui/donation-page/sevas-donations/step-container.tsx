import { useEffect, useMemo, useRef, useState } from 'react';

import { toast } from 'react-toastify';

import { useAuthStore } from '@/zustand/auth-store';

import { SevaTable } from './Cards';
import {
  initialErrors,
  initialValuesSevas,
  SevaOpportunitiesFormValues,
  SevaOpportunitiesProps,
  SevaOpportunitiesValidationErrors,
} from './seva-opportunities';
import { Heading } from './ui/heading';
import { createSevaOpportunitiesPayment, SevaOpportunitiesParams } from './api/payment';
import { Stepper } from './stepper';
import { PersonalInformation } from './personal-information';
import { Payment } from './payment';
import { HandleFormValues, PaymentService } from './types';
import { SuccessDonation } from './success-donation';
import { validatePersonalInformation } from './validation';
import { Button } from './ui/button/button';

interface StepContainerProps extends Pick<SevaOpportunitiesProps, 'eventSevas' | 'slug' | 'preselectedSeva'> {
  id: string;
}

export enum CurrencyCode {
  USD = 'usd',
  INR = 'inr',
}

export const StepContainer = ({ eventSevas, id, slug, preselectedSeva }: StepContainerProps) => {
  const { accessToken } = useAuthStore();
  const successRef = useRef<null | HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [userChoiseItems, setUserChoiseItems] = useState<Set<number>>(new Set());
  const [paymentService, setPaymentService] = useState<PaymentService>(PaymentService.STRIPE);
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [contactDetailsErrors, setContactDetailsErrors] = useState<SevaOpportunitiesValidationErrors>(initialErrors);
  const [formValues, setFormValues] = useState<SevaOpportunitiesFormValues>(initialValuesSevas);
  const [paypalAmount] = useState(0);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(CurrencyCode.USD);
  const [quantities, setQuantities] = useState<Map<number, number>>(new Map());

  // Helper function to check if a seva is a diya seva
  const isDiyaSeva = (sevaTitle: string) => {
    const isDiya = sevaTitle?.toLowerCase().includes('offer a diya') || sevaTitle?.toLowerCase().includes('diya');
    console.log('Checking diya seva for title:', sevaTitle, 'isDiya:', isDiya);
    return isDiya;
  };

  // Check if INR is available
  const isInrAvailable = useMemo(() => {
    return eventSevas.some((eventSeva) => eventSeva.InrPrice > 0);
  }, [eventSevas]);

  // Auto-set payment type to Stripe when INR is selected
  useEffect(() => {
    if (selectedCurrency === CurrencyCode.INR) {
      setPaymentService(PaymentService.STRIPE);
    }
  }, [selectedCurrency]);

  // Set currency to USD if INR is not available
  useEffect(() => {
    if (!isInrAvailable && selectedCurrency === CurrencyCode.INR) {
      setSelectedCurrency(CurrencyCode.USD);
    }
  }, [isInrAvailable, selectedCurrency]);

  const amount = useMemo(() => {
    return eventSevas.reduce((amount, eventSeva) => {
      if (selectedItems.has(eventSeva.id)) {
        const quantity = quantities.get(eventSeva.id) || 1;
        const multiplier = isDiyaSeva(eventSeva.Title) ? quantity : 1;
        return amount + eventSeva.Price * multiplier;
      }

      return amount;
    }, 0);
  }, [selectedItems, quantities, eventSevas]);

  const inrAmount = useMemo(() => {
    return eventSevas.reduce((amount, eventSeva) => {
      if (selectedItems.has(eventSeva.id)) {
        const quantity = quantities.get(eventSeva.id) || 1;
        const multiplier = isDiyaSeva(eventSeva.Title) ? quantity : 1;
        return amount + eventSeva.InrPrice * multiplier;
      }

      return amount;
    }, 0);
  }, [selectedItems, quantities, eventSevas]);

  const amounts = useMemo(
    () => ({
      usd: amount,
      inr: inrAmount,
    }),
    [amount, inrAmount],
  );

  const selectedAmount = selectedCurrency === CurrencyCode.USD ? amounts.usd : amounts.inr;

  const handleFormValues: HandleFormValues = (field, value) => {
    setFormValues({ ...formValues, [field]: value });
  };

  const handleCurrencyChange = (currency: CurrencyCode) => {
    setSelectedCurrency(currency);
    // Auto-set payment type to Stripe when INR is selected
    if (currency === CurrencyCode.INR) {
      setPaymentService(PaymentService.STRIPE);
    }
  };

  const nextStep = async () => {
    if (activeStep === 2) {
      setUserChoiseItems(selectedItems);
    }

    if (activeStep >= 2) {
      const { passed, errors } = validatePersonalInformation(
        {
          ...formValues,
          amount: selectedAmount.toString(),
        },
        slug,
      );

      if (!passed) {
        setContactDetailsErrors(errors);
        return;
      }

      setContactDetailsErrors(initialErrors);
    }

    if (activeStep === 3) {
      setLoading(true);

      // Extract only the basic contact details, excluding puja services fields
      const { comment, pujaDate, pujaTime, address, city, state, zipCode, ...contactDetails } = formValues;

      // Build enhanced comment for puja services
      let enhancedComment = comment || '';
      if (slug === 'puja-services') {
        const pujaInfo = [
          `${pujaDate || 'Not specified'}`,
          `${pujaTime || 'Not specified'}`,
          `${address || 'Not specified'}`,
          `${city || 'Not specified'}`,
          `${state || 'Not specified'}`,
          `${zipCode || 'Not specified'}`,
        ].join(' | ');

        enhancedComment = (
          enhancedComment ? `${enhancedComment}\n\nPuja Services Information:\n${pujaInfo}` : pujaInfo
        ).substring(0, 100);
      }

      // Debug: Log current quantities state
      console.log('Current quantities state:', quantities);
      console.log('User choice items:', Array.from(userChoiseItems));

      const params: SevaOpportunitiesParams = {
        contactDetails,
        comment: enhancedComment,
        paymentType: paymentService,
        selectedSevaOpportunities: Array.from(userChoiseItems).map((id) => {
          const seva = eventSevas.find((seva) => seva.id === id);
          const isDiya = seva && isDiyaSeva(seva.Title);
          const quantity = isDiya ? quantities.get(id) || 1 : 1;

          // Debug logging
          console.log('Seva ID:', id, 'Title:', seva?.Title, 'Is Diya:', isDiya, 'Quantity:', quantity);

          return {
            sevaOpportunityId: id,
            quantity: quantity,
          };
        }),
        currency: selectedCurrency,
      };

      // Debug: Log final params
      console.log('Final payment params:', params);

      try {
        const {
          data: { clientSecret },
        } = await createSevaOpportunitiesPayment(
          {
            ...params,
            slug,
          },
          accessToken,
        );

        setClientSecret(clientSecret);
        setActiveStep(activeStep + 1);
      } catch (error) {
        toast.error((error as Error).message || 'Something went wrong!');
      } finally {
        setLoading(false);
      }

      return;
    }

    setActiveStep(activeStep + 1);
  };

  const previousStep = () => {
    setActiveStep(activeStep - 1);
  };

  useEffect(() => {
    setActiveStep(1);
    setSelectedItems(new Set());
    setUserChoiseItems(new Set());
    setPaymentService(PaymentService.STRIPE);
    setQuantities(new Map());
    if (eventSevas && eventSevas.length > 0) {
      setIsDataLoaded(true);
    }
  }, [eventSevas]);

  // Handle preselected seva from URL parameter
  useEffect(() => {
    if (preselectedSeva && eventSevas && eventSevas.length > 0) {
      // Find the seva that matches the preselectedSeva parameter
      const matchingSeva = eventSevas.find(
        (seva) => seva.Title.toLowerCase().trim() === preselectedSeva.toLowerCase().trim(),
      );

      if (matchingSeva) {
        setSelectedItems(new Set([matchingSeva.id]));
        setUserChoiseItems(new Set([matchingSeva.id]));
      }
    }
  }, [preselectedSeva, eventSevas]);

  return (
    <>
      <div className="p-6">
        <Stepper
          activeStep={activeStep}
          steps={['Choose a seva', 'Fill in information about yourself', 'Check information', 'Payment']}
          id={id}
        />
      </div>
      <hr className="mb-8 border-primaryLight" />
      <div className="flex flex-col items-center p-6 pt-0">
        <div ref={successRef} className="w-full max-w-[668px] lg:max-w-7xl">
          {activeStep === 1 && (
            <SevaTable
              eventSevas={eventSevas}
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
              amounts={amounts}
              selectedCurrency={selectedCurrency}
              onCurrencyChange={handleCurrencyChange}
              isDataLoaded={isDataLoaded}
              quantities={quantities}
              setQuantities={setQuantities}
            />
          )}
          {activeStep === 2 && (
            <>
              <Heading variant="h4" title="Personal information" classes="mb-5" />
              <div className="rounded-2xl bg-white p-6">
                <PersonalInformation
                  {...formValues}
                  handleFormValues={handleFormValues}
                  errors={contactDetailsErrors}
                  slug={slug}
                />
              </div>
            </>
          )}
          {activeStep === 3 && (
            <>
              <Heading variant="h4" title="Check information" classes="mb-5" />
              <Heading variant="h5" title="Personal information" classes="mb-2 text-start" />
              <div className="mb-4 rounded-2xl bg-white p-6	">
                <PersonalInformation
                  {...formValues}
                  handleFormValues={handleFormValues}
                  errors={contactDetailsErrors}
                  slug={slug}
                />
              </div>
              <Heading variant="h5" title="Your choice" classes="mb-2 text-start" />
              <div className="mb-5">
                <SevaTable
                  eventSevas={eventSevas.filter((eventSeva) => userChoiseItems.has(eventSeva.id))}
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                  amounts={amounts}
                  selectedCurrency={selectedCurrency}
                  onCurrencyChange={handleCurrencyChange}
                  isDataLoaded={isDataLoaded}
                  quantities={quantities}
                  setQuantities={setQuantities}
                />
              </div>
            </>
          )}
          {activeStep === 4 && (
            <>
              <Heading variant="h4" title="Payment" classes="mb-5" />
              <Payment
                {...formValues}
                clientSecret={clientSecret}
                amount={selectedAmount.toString()}
                currency={selectedCurrency}
                stepForward={() => {
                  setActiveStep(activeStep + 1);
                  if (successRef && successRef.current) {
                    if ('scrollIntoView' in successRef.current) {
                      successRef.current.scrollIntoView();
                    }
                  }
                }}
                className="p-0"
              />
            </>
          )}
          {activeStep === 5 && (
            <SuccessDonation
              email={formValues.email}
              amount={selectedAmount ? selectedAmount.toString() : paypalAmount.toString()}
              description=""
              toFormStep={() => {
                setActiveStep(1);
              }}
              className="pb-8 pt-0 md:pt-0"
            />
          )}
          {activeStep !== 5 && (
            <div
              className={`mt-8 flex w-full ${activeStep === 1 ? 'justify-center' : 'flex-col-reverse justify-between gap-3 sm:flex-row'}`}
            >
              {activeStep !== 1 && (
                <Button
                  text="Back"
                  variant="outlined"
                  type="button"
                  classes="px-10"
                  color="secondary"
                  onClick={previousStep}
                />
              )}
              <Button
                text={activeStep === 3 ? (loading ? 'Processing...' : 'Go to payment') : 'Pay Now'}
                type="button"
                classes="px-10"
                disabled={selectedItems.size === 0 || activeStep === 4 || loading}
                onClick={nextStep}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
