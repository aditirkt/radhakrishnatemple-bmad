import * as React from "react";

import { cn } from "@/utils/tailwind";
import { PhoneInputVariants } from "./phone-input-container";

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    variants: PhoneInputVariants;
}

const phoneInputStyles = {
    default: "",
    ltp: "text-base font-bold focus-within:border-dashed p-3.5 placeholder:text-primary-light bg-transparent w-full font-satoshi-regular outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-white",
};

const PhoneInput = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(className, phoneInputStyles[props.variants])}
                ref={ref}
                {...props}
            />
        );
    }
);
PhoneInput.displayName = "PhoneInput";

export { PhoneInput };
