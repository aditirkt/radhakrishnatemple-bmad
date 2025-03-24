import { FC } from "react";
import { Radio } from "./radio";

type RadioGroupOption = {
    id: string | number;
    value: string;
    text: string;
};

export interface RadioGroupProps {
    value: string;
    options: RadioGroupOption[];
    onChange: (value: string) => void;
}

export const RadioGroup: FC<RadioGroupProps> = ({
    options,
    value,
    onChange,
}) => {
    const handleChange = (option: RadioGroupOption) => {
        onChange(option.value);
    };

    return options.map((option) => {
        return (
            <Radio
                text={option.text}
                key={option.id}
                checked={value === option.value}
                value={option.value}
                onChange={() => {
                    handleChange(option);
                }}
            />
        );
    });
};
