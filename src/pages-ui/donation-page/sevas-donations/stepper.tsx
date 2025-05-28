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
  //const isMobile = useBreakpoint();
  //const [isMounted, setIsMounted] = useState(false);

  //useEffect(() => {
  //setIsMounted(true);
  //}, []);

  // REMOVED: The useEffect that was causing auto-scroll on mobile
  // useEffect(() => {
  //   if (isMobile && isMounted) {
  //     const stepElement = document.getElementById(`stepper-step-${activeStep}-${id}`);
  //     if (stepElement) {
  //       stepElement.scrollIntoView({
  //         behavior: 'smooth',
  //         block: 'center',
  //         inline: 'nearest',
  //       });
  //     }
  //   }
  // }, [activeStep, isMobile, isMounted, id]);

  return (
    <div className="w-full overflow-hidden lg:overflow-auto">
      <ul
        className={`flex flex-wrap lg:flex-nowrap items-center lg:justify-center justify-start gap-3 font-cinzel text-black 
          overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory w-full ${className}`}
      >
        {steps.map((step, index) => {
          const currentStep = index + 1;
          return (
            <li
              id={`stepper-step-${currentStep}-${id}`}
              key={index}
              className={`flex shrink-0 items-center gap-3 snap-start min-w-fit
                ${currentStep <= activeStep ? 'text-heading' : ''}
              `}
            >
              <div className="flex grow items-center gap-2">
                <div
                  className={`flex size-[32px] items-center justify-center rounded-full border border-primaryBlack 
                    ${currentStep < activeStep ? 'border-button bg-primary' : 'bg-transparent'}
                  `}
                >
                  {currentStep < activeStep ? (
                    <Image
                      alt="check"
                      height={24}
                      width={24}
                      src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/icons/tick.svg`}
                    />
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
