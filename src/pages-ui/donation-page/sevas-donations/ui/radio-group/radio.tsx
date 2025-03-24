import { FC } from "react";
import { SelectToggler, SelectTogglerProps } from "./select-togler";

export const Radio: FC<SelectTogglerProps> = (props) => {
    return (
        <SelectToggler
            {...props}
            type="radio"
            className={`rounded-full ${props.className}`}
        />
    );
};
