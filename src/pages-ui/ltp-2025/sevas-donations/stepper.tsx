import { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import { useBreakpoint } from './hooks/use-breakpoint';

interface StepperProps {
  steps: string[];
  activeStep: number;
  className?: string;
  id?: string;
}

export const Stepper: FC<StepperProps> = ({ steps, activeStep, className, id }) => {
  const isMobile = useBreakpoint();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMobile && isMounted) {
      const stepElement = document.getElementById(`stepper-step-${activeStep}-${id}`);

      if (stepElement) {
        stepElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest',
        });
      }
    }
  }, [activeStep, isMobile, isMounted, id]);

  return (
    <div className="w-full overflow-hidden lg:overflow-auto">
      <ul
        className={`font-cinzel text-gold no-scrollbar flex w-full snap-x snap-mandatory flex-wrap items-center 
          justify-start gap-3 overflow-x-auto scroll-smooth lg:flex-nowrap lg:justify-center ${className}`}
      >
        {steps.map((step, index) => {
          const currentStep = index + 1;
          return (
            <li
              id={`stepper-step-${currentStep}-${id}`}
              key={index}
              className={`flex min-w-fit shrink-0 snap-start items-center gap-3
                ${currentStep <= activeStep ? 'text-heading' : ''}
              `}
            >
              <div className="flex grow items-center gap-2">
                <div
                  className={`border-gold flex size-[32px] items-center justify-center rounded-full border bg-transparent
                    ${currentStep < activeStep ? 'border-button' : ''}
                  `}
                >
                  {currentStep < activeStep ? (
                    <Image alt="check" height={16} width={16} src="/icons/stepper-tick.svg" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className="text-sm md:text-base">{step}</span>
              </div>
              {index < steps.length - 1 && <div className="h-px w-7 bg-dark-beige" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
