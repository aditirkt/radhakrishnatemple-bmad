import { cn } from "@/utils/tailwind";
import { forwardRef, InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    button?: ReactNode;
    error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ error, button, ...props }, ref) => {
        return (
            <label
                className={cn(
                    "flex justify-between font-satoshi-regular rounded-[56px] border pl-5 pr-2 cursor-pointer",
                    button ? "py-2" : "py-3",
                    props.disabled ? "bg-disabled" : "bg-white",
                    error ? "border-red-500" : "border-rose-300",
                    props.className
                )}
            >
                <input
                    ref={ref}
                    className={cn(
                        "placeholder:text-primary-light w-full font-satoshi-regular cursor-pointer outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                        props.disabled && "text-opacity-50",
                        props.className
                    )}
                    disabled={props.disabled}
                    {...props}
                    value={props.value || ""}
                />
                {button}
            </label>
        );
    }
);

Input.displayName = "Input";
