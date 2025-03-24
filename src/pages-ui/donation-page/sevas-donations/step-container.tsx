import { toast } from "react-toastify";
import { useEffect, useMemo, useRef, useState } from "react";

import { SevaTable } from "./Cards";

import {
  initialErrors,
  initialValuesSevas,
  SevaOpportunitiesFormValues,
  SevaOpportunitiesProps,
  SevaOpportunitiesValidationErrors,
} from "./seva-opportunities";
import { Heading } from "./ui/heading";
import {
  createSevaOpportunitiesPayment,
  SevaOpportunitiesParams,
} from "./api/payment";
import { Stepper } from "./stepper";
import { PersonalInformation } from "./personal-information";
import { Payment } from "./payment";
import { HandleFormValues, PaymentService } from "./types";
import { SuccessDonation } from "./success-donation";
import { validatePersonalInformation } from "./validation";
import { Button } from "./ui/button/button";

interface StepContainerProps
  extends Pick<SevaOpportunitiesProps, "eventSevas" | "slug"> {
  id: string;
}

export const StepContainer = ({ eventSevas, id, slug }: StepContainerProps) => {
  const successRef = useRef<null | HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [userChoiseItems, setUserChoiseItems] = useState<Set<number>>(
    new Set()
  );
  const [paymentService, setPaymentService] = useState<PaymentService>(
    PaymentService.STRIPE
  );
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [contactDetailsErrors, setContactDetailsErrors] =
    useState<SevaOpportunitiesValidationErrors>(initialErrors);
  const [formValues, setFormValues] =
    useState<SevaOpportunitiesFormValues>(initialValuesSevas);
  const [paypalAmount] = useState(0);

  const amount = useMemo(() => {
    return eventSevas.reduce((amount, eventSeva) => {
      if (selectedItems.has(eventSeva.id)) {
        return amount + eventSeva.Price;
      }

      return amount;
    }, 0);
  }, [selectedItems]);

  const handleFormValues: HandleFormValues = (field, value) => {
    setFormValues({ ...formValues, [field]: value });
  };

  const nextStep = async () => {
    if (activeStep === 2) {
      setUserChoiseItems(selectedItems);
    }

    if (activeStep >= 2) {
      const { passed, errors } = validatePersonalInformation({
        ...formValues,
        amount: amount.toString(),
      });

      if (!passed) {
        setContactDetailsErrors(errors);
        return;
      }

      setContactDetailsErrors(initialErrors);
    }

    if (activeStep === 3) {
      setLoading(true);

      const { comment, ...contactDetails } = formValues;

      const params: SevaOpportunitiesParams = {
        contactDetails,
        comment,
        paymentType: paymentService,
        selectedSevaOpportunities: Array.from(userChoiseItems).map((id) => {
          return {
            sevaOpportunityId: id,
            quantity: 1,
          };
        }),
      };

      try {
        const {
          data: { clientSecret },
        } = await createSevaOpportunitiesPayment({
          ...params,
          slug,
        });

        setClientSecret(clientSecret);
        setActiveStep(activeStep + 1);
      } catch (error) {
        toast.error((error as Error).message || "Something went wrong!");
        console.error(error);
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
  }, [eventSevas]);

  return (
    <>
      <div className="p-6">
        <Stepper
          activeStep={activeStep}
          steps={[
            "Choose a seva",
            "Fill in information about yourself",
            "Check information",
            "Payment",
          ]}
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
              amount={amount}
            />
          )}
          {activeStep === 2 && (
            <>
              <Heading
                variant="h4"
                title="Personal information"
                classes="mb-5"
              />
              <div className="rounded-2xl bg-white p-6">
                <PersonalInformation
                  {...formValues}
                  handleFormValues={handleFormValues}
                  errors={{
                    ...contactDetailsErrors,
                    amount: amount.toString(),
                  }}
                />
              </div>
            </>
          )}
          {activeStep === 3 && (
            <>
              <Heading variant="h4" title="Check information" classes="mb-5" />
              <Heading
                variant="h5"
                title="Personal information"
                classes="mb-2 text-start"
              />
              <div className="mb-4 rounded-2xl bg-white p-6	">
                <PersonalInformation
                  {...formValues}
                  handleFormValues={handleFormValues}
                  errors={{
                    ...contactDetailsErrors,
                    amount: amount.toString(),
                  }}
                />
              </div>
              <Heading
                variant="h5"
                title="Your choice"
                classes="mb-2 text-start"
              />
              <div className="mb-5">
                <SevaTable
                  eventSevas={eventSevas.filter((eventSeva) =>
                    userChoiseItems.has(eventSeva.id)
                  )}
                  selectedItems={selectedItems}
                  setSelectedItems={setSelectedItems}
                  amount={amount}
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
                amount={amount.toString()}
                stepForward={() => {
                  setActiveStep(activeStep + 1);
                  if (successRef && successRef.current) {
                    if ("scrollIntoView" in successRef.current) {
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
              amount={amount ? amount.toString() : paypalAmount.toString()}
              description=""
              toFormStep={() => {
                setActiveStep(1);
              }}
              className="pb-8 pt-0 md:pt-0"
            />
          )}
          {activeStep !== 5 && (
            <div className="mt-8 flex w-full flex-col-reverse justify-between gap-3 sm:flex-row">
              <Button
                text="Back"
                variant="outlined"
                type="button"
                classes="px-10"
                color="secondary"
                disabled={activeStep === 1}
                onClick={previousStep}
              />
              <Button
                text={
                  activeStep === 3
                    ? loading
                      ? "Processing..."
                      : "Go to payment"
                    : "Pay Now"
                }
                type="button"
                classes="px-10"
                disabled={
                  selectedItems.size === 0 || activeStep === 4 || loading
                }
                onClick={nextStep}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
