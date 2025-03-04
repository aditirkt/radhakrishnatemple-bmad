import Select, {
  type OptionProps,
  components,
  type DropdownIndicatorProps,
  type SingleValue,
  type SingleValueProps,
} from 'react-select';
import Image from 'next/image';

import CountryFlag from 'react-country-flag';

import { useIsMount } from '@/hooks/use-is-mount';

import { ArrowDownIcon } from '../icons/arrow-down';

const DropdownIndicator = <T,>(props: DropdownIndicatorProps<T>) => {
  return (
    <components.DropdownIndicator {...props}>
      <ArrowDownIcon variant="primary-dark" width={20} height={20} />
    </components.DropdownIndicator>
  );
};

const Option = <T,>(props: OptionProps<T, false>) => {
  const { isSelected } = props;
  return (
    <components.Option {...props}>
      <div className="flex cursor-pointer items-center gap-2.5 rounded-2xl px-5 py-3 hover:bg-gray-50">
        <div className="size-5 rounded-full border border-warm-gray">
          {isSelected && (
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL ?? ''}/icons/radio-checked.svg`}
              alt=""
              width={20}
              height={20}
            />
          )}
        </div>
        <span className="font-satoshi-medium text-base text-heading">{props.label}</span>
      </div>
    </components.Option>
  );
};

const SingleValue = <T,>({ children, ...props }: SingleValueProps<T>) => {
  const data = props.data as { value: string; label: string };
  const flag = data.value;

  return (
    <components.SingleValue {...props}>
      <div className="flex items-center gap-2">
        {flag && <CountryFlag svg countryCode={flag} />}
        {children}
      </div>
    </components.SingleValue>
  );
};

const controlStyles =
  'border py-3 pl-5 pr-4 bg-white rounded-[56px] hover:cursor-pointer hover:bg-gray-50 border-dark-beige';
const selectInputStyles = '';
const valueContainerStyles = 'font-satoshi-medium text-base text-heading';
const dropdownIndicatorStyles = 'hover:bg-gray-100 text-gray-500 rounded-md hover:text-black';
const menuStyles = 'bg-white rounded-2xl border border-dark-beige py-2 shadow-md mt-2 !z-50';

type CustomSelectProps<T> = {
  options: T[];
  value: T;
  onChange: (value: SingleValue<T>) => void;
  placeholder?: string;
  country?: boolean;
};

export const CustomSelectInner = <T,>(props: CustomSelectProps<T>) => {
  const isMount = useIsMount();
  const { country } = props;

  const components = country ? { DropdownIndicator, Option, SingleValue } : { DropdownIndicator, Option };
  return (
    isMount && (
      <Select<T>
        {...props}
        unstyled
        styles={{
          dropdownIndicator: (base, state) => ({
            ...base,
            transform: state.selectProps.menuIsOpen ? 'rotate(180deg)' : '',
          }),
        }}
        components={components}
        classNames={{
          control: () => controlStyles,
          input: () => selectInputStyles,
          valueContainer: () => valueContainerStyles,
          dropdownIndicator: () => dropdownIndicatorStyles,
          menu: () => menuStyles,
        }}
      />
    )
  );
};
