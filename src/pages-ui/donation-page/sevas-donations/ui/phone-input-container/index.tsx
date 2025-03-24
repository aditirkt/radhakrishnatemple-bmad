import { cn } from "@/utils/tailwind";
import { CheckIcon, ChevronDown } from "lucide-react";

import * as React from "react";

import * as RPNInput from "react-phone-number-input";

import flags from "react-phone-number-input/flags";
import { PhoneInput, InputProps } from "../phone-input";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { ShadButton } from "../shad-button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "../command";
import { ScrollArea } from "../scroll-area";

export enum PhoneInputVariants {
    DEFAULT = "default",
    LTP = "ltp",
}

type PhoneInputProps = Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "value"
> &
    Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
        onChange?: (value: string) => void;
        variants: PhoneInputVariants;
    };

const PhoneInputContainer: React.ForwardRefExoticComponent<PhoneInputProps> =
    React.forwardRef<
        React.ElementRef<typeof RPNInput.default>,
        PhoneInputProps
    >(({ className, onChange, ...props }, ref) => {
        return (
            <RPNInput.default
                ref={ref}
                className={cn("flex", className)}
                flagComponent={FlagComponent}
                countrySelectComponent={CountrySelect}
                inputComponent={InputComponent}
                /**
                 * Handles the onChange event.
                 *
                 * react-phone-number-input might trigger the onChange event as undefined
                 * when a valid phone number is not entered. To prevent this,
                 * the value is coerced to an empty string.
                 *
                 * @param {E164Number | undefined} value - The entered value
                 */
                onChange={(value) => onChange?.(value || "")}
                {...props}
            />
        );
    });
PhoneInputContainer.displayName = "PhoneInputContainer";

const InputComponent = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => {
        return (
            <PhoneInput
                className={cn(
                    "placeholder:text-primary-light w-full cursor-pointer outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                    className
                )}
                {...props}
                ref={ref}
            />
        );
    }
);
InputComponent.displayName = "InputComponent";

type CountrySelectOption = { label: string; value: RPNInput.Country };

type CountrySelectProps = {
    disabled?: boolean;
    value: RPNInput.Country;
    onChange: (value: RPNInput.Country) => void;
    options: CountrySelectOption[];
    variants: PhoneInputVariants;
};

const CountrySelect = ({
    disabled,
    value,
    onChange,
    options,
    variants,
}: CountrySelectProps) => {
    const handleSelect = React.useCallback(
        (country: RPNInput.Country) => {
            onChange(country);
        },
        [onChange]
    );

    return (
        <Popover>
            <PopoverTrigger asChild>
                <ShadButton
                    type="button"
                    variant="ghost"
                    className={cn("flex gap-1")}
                    disabled={disabled}
                >
                    <FlagComponent country={value} countryName={value} />
                    <ChevronDown
                        stroke={
                            variants === PhoneInputVariants.LTP
                                ? "white"
                                : "black"
                        }
                        className={cn(
                            "-mr-2 h-4 w-4 opacity-50",
                            disabled ? "hidden" : "opacity-100"
                        )}
                    />
                </ShadButton>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] overflow-hidden p-0">
                <Command>
                    <CommandList>
                        <ScrollArea className="h-72">
                            <CommandInput
                                placeholder="Search country..."
                                className={
                                    variants === PhoneInputVariants.LTP
                                        ? ""
                                        : "font-satoshi-regular"
                                }
                            />
                            <CommandEmpty>No country found.</CommandEmpty>
                            <CommandGroup>
                                {options
                                    .filter((x) => x.value)
                                    .map((option) => (
                                        <CommandItem
                                            className={
                                                variants ===
                                                PhoneInputVariants.LTP
                                                    ? "gap-2"
                                                    : "gap-2 font-satoshi-regular"
                                            }
                                            key={option.value}
                                            onSelect={() =>
                                                handleSelect(option.value)
                                            }
                                        >
                                            <FlagComponent
                                                country={option.value}
                                                countryName={option.label}
                                            />
                                            <span className="flex-1 text-sm">
                                                {option.label}
                                            </span>
                                            {option.value && (
                                                <span className="text-sm text-foreground/50">
                                                    {`+${RPNInput.getCountryCallingCode(
                                                        option.value
                                                    )}`}
                                                </span>
                                            )}
                                            <CheckIcon
                                                className={cn(
                                                    "ml-auto h-4 w-4",
                                                    option.value === value
                                                        ? "opacity-100"
                                                        : "opacity-0"
                                                )}
                                            />
                                        </CommandItem>
                                    ))}
                            </CommandGroup>
                        </ScrollArea>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

const FlagComponent = ({ country, countryName }: RPNInput.FlagProps) => {
    const Flag = flags[country];

    return (
        <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20">
            {Flag && <Flag title={countryName} />}
        </span>
    );
};
FlagComponent.displayName = "FlagComponent";

export { PhoneInputContainer };
