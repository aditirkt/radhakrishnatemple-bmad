import { FC, useEffect, useState } from 'react';
import Image from 'next/image';
import axios, { AxiosError } from 'axios';
import qs from 'qs';

import { toast } from 'react-toastify';

import { Heading } from '@/components/heading/heading';
import { cn } from '@/utils/tailwind';
import { formatPrice } from '@/utils/format-price';

import { AmountProps } from '../donation-form/amount';
import { CurrencyCode } from '../donation-form';

type RKTSeva = {
  name: string;
  amount: number;
  image: RKTSevaImage;
  amountINR?: number;
};

type RKTSevaImage = {
  data: {
    id: number;
    attributes: {
      url: string;
    };
  };
};

type RKTSevasResponse = {
  data: [
    {
      id: number;
      attributes: RKTSeva;
    },
  ];
};

export const SevaPicker: FC<Pick<AmountProps, 'amount' | 'handleFormValues' | 'currentCurrency'>> = ({
  amount,
  currentCurrency,
  handleFormValues,
}) => {
  const [sevas, setSevas] = useState<RKTSevasResponse['data'] | null>(null);

  useEffect(() => {
    const getSevas = async () => {
      const query = qs.stringify(
        {
          populate: {
            image: {
              fields: ['url'],
            },
          },
        },
        { encodeValuesOnly: true },
      );

      try {
        const { data } = await axios.get<RKTSevasResponse>(
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/apprktsevas?${query}`,
        );

        setSevas(data.data);
      } catch (error) {
        toast.error((error as AxiosError).message || 'Something went wrong!');
        console.error(error);
      }
    };

    void getSevas();
  }, []);

  if (!sevas) {
    return <></>;
  }

  return (
    <section className="mx-auto mt-20 flex max-w-[770px] flex-col gap-3 border border-gray-300 bg-white px-4 py-10 md:rounded-[40px] md:px-8">
      <Heading variant="h3" title="Empower Change Through Your Generosity" classes="!text-left" />
      <p className="mb-5 font-satoshi-medium text-base text-heading">
        Your contribution can make a significant impact. <br /> Choose a suggested donation or customize your gift:
      </p>
      <div className="flex flex-wrap gap-4">
        {sevas?.map(({ id, attributes }) => {
          const price = (currentCurrency === CurrencyCode.USD ? attributes.amount : attributes.amountINR) || 0;

          if (!price) {
            return;
          }

          return (
            <div
              key={id}
              onClick={() => {
                if (amount === String(price)) {
                  handleFormValues('amount', '');
                } else {
                  handleFormValues('amount', String(price));
                }
              }}
              className={cn(
                'flex flex-col rounded-lg border border-gray-300 ',
                price && 'cursor-pointer hover:scale-[1.01]',
                amount === String(price) && 'bg-beige scale-[1.01]',
              )}
            >
              <Image
                src={attributes?.image?.data?.attributes?.url}
                alt="logo"
                width={150}
                height={130}
                className="min-h-[150px] rounded-t-lg object-cover"
              />
              <div className="flex max-w-[150px] flex-col justify-between p-3">
                <span className="font-satoshi-medium text-base text-heading">{attributes.name}</span>
                <span className="font-satoshi-bold text-lg text-heading">{formatPrice(price, currentCurrency)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
