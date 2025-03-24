import { FC } from "react";
import Image from "next/image";
import { Button } from "./ui/button/button";

type SuccessDonationProps = {
    email: string;
    amount: string;
    toFormStep: () => void;
    description?: string;
    className?: string;
};

export const SuccessDonation: FC<SuccessDonationProps> = ({
    email,
    amount,
    className,
    description,
    toFormStep,
}) => {
    return (
        <div
            className={`
        mx-auto flex h-fit w-full max-w-[670px] flex-col items-center px-4 pb-20 pt-10 md:px-0 md:pt-14
        ${className}
      `}
        >
            <Image
                src="/icons/thank-you-icon.svg"
                alt="thank you"
                width={72}
                height={72}
                className="mb-4"
            />
            <div className="mb-6 flex max-w-[560px] flex-col items-center justify-start gap-3">
                <h2 className="text-center font-ptserif text-[32px] font-bold leading-10 text-heading md:text-[40px] md:leading-[48px]">
                    Thank You for Your Generous Contribution!
                </h2>
                <p className="text-center text-base md:text-lg md:leading-6">
                    <span className="font-satoshi-regular text-primary">
                        A confirmation email with all the details has been sent
                        to:{" "}
                    </span>
                    <span className="font-satoshi-medium text-heading">
                        {email}{" "}
                    </span>
                </p>
            </div>
            <span className="mt-8 text-center font-satoshi-medium text-base leading-5 text-primary">
                Your Contribution:
            </span>
            <div className="relative my-3 flex w-[279px] flex-col items-center gap-1 rounded-xl px-6 py-3 ">
                <span className="font-ptserif text-[32px] font-bold leading-10 text-heading">
                    {amount}$
                </span>
                <span className="block w-32 text-center font-satoshi-medium text-base leading-5 text-heading">
                    {description}
                </span>
                <Image
                    src="/icons/leafes.svg"
                    alt="leafes"
                    width={38}
                    height={80}
                    className="absolute left-[-38px] top-0"
                />
                <Image
                    src="/icons/leafes-right.svg"
                    alt="leafes"
                    width={38}
                    height={80}
                    className="absolute right-[-38px] top-0"
                />
            </div>
            {/* <div className="pb-8 pt-3 font-satoshi-regular text-sm text-heading">
        This donation is eligible fot <span className="font-satoshi-medium">80G tax deduction</span>
      </div> */}
            <Button
                type="button"
                variant="contained"
                color="primary"
                text="Make Another Blessed Donation"
                onClick={toFormStep}
                classes="mt-6"
            />
        </div>
    );
};
