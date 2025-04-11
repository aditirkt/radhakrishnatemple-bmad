import { ChangeEvent, FC } from 'react';

import { Input } from '@/components/input/input';
import { CheckBox } from '@/components/checkbox';
import { Heading } from '@/components/heading/heading';
import { DatePicker } from '../datepicker/datepicker';
import { invalidCharsRegex } from '@/utils/constants/regex';
import { ValidationErrors } from '@/pages-ui/make-donation/donation-form/validation';
import { DonationFormValues, HandleFormValues } from '@/pages-ui/make-donation/donation-form/types';
import { PhoneInputContainer, PhoneInputVariants } from '@/components/phone-input-container';

const formInputs = [
  {
    id: 1,
    label: 'First Name *',
    placeholder: 'First name',
    name: 'firstName',
    type: 'text',
    regex: invalidCharsRegex,
  },
  {
    id: 2,
    label: 'Last Name *',
    placeholder: 'Last name',
    name: 'lastName',
    type: 'text',
    regex: invalidCharsRegex,
  },
  {
    id: 4,
    label: 'Email *',
    placeholder: 'Type your email',
    name: 'email',
    type: 'email',
    regex: null,
  },
  {
    id: 5,
    label: 'Phone *',
    placeholder: '+15555555555',
    name: 'phoneNumber',
    type: 'tel',
    regex: null,
  },
] as const;

type PersonalInformationProps = Omit<DonationFormValues, 'currency' | 'amount'> & {
  handleFormValues: HandleFormValues;
  errors: ValidationErrors;
  title?: string;
};

export const PersonalInformation: FC<PersonalInformationProps> = ({
  handleFormValues,
  errors,
  title,
  ...formValues
}) => {
  return (
    <div className="flex flex-col">
      {title && <Heading variant="h5" title={title} classes="mb-3 text-start" />}
      <div className="flex flex-col gap-2">
        {formInputs.map(({ id, label, placeholder, type, name, regex }) => {
          if (type === 'tel') {
            return (
              <div key={id} className="flex flex-col gap-1">
                <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">{label}</span>
                <PhoneInputContainer
                  onChange={(value) => {
                    handleFormValues(name, value);
                  }}
                  placeholder={placeholder}
                  type={type}
                  name={name}
                  value={formValues[name]}
                  defaultCountry="US"
                  variants={PhoneInputVariants.DEFAULT}
                  className="flex w-full cursor-pointer justify-between rounded-[56px] border border-dark-beige bg-white py-3 pl-5 pr-2 font-satoshi-regular"
                />
                <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors[name]}</span>
              </div>
            );
          }
          return (
            <div key={id} className="flex flex-col gap-1">
              <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">{label}</span>
              <Input
                placeholder={placeholder}
                type={type}
                name={name}
                value={formValues[name]}
                error={!!errors[name]}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleFormValues(name, regex ? e.target.value.replace(regex, '') : e.target.value)
                }
              />
              <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors[name]}</span>
            </div>
          );
        })}

        {/* DatePicker */}
        <div className="flex flex-col gap-1">
          <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Seva Date *</span>
          <DatePicker
            label="Select Donation Date"
            value={formValues.donationDate || new Date().toISOString().split('T')[0]}
            onChange={(value) => handleFormValues('donationDate', value)}
            error={errors.donationDate}
            colorScheme="primary"
          />
          <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors.donationDate}</span>
        </div>

        {formValues?.contact && (
          <CheckBox
            name="contact"
            id="contact"
            checked={formValues.contact}
            text="It's okay to contact me in the future"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              handleFormValues('contact', e.target.checked);
            }}
          />
        )}

        <div className="flex flex-col gap-1">
          <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Leave a comment</span>
          <label className="flex h-40 justify-between rounded-2xl border border-dark-beige py-4 pl-5 pr-2">
            <textarea
              maxLength={240}
              placeholder="Type text"
              className="w-full resize-none font-satoshi-regular text-heading outline-none placeholder:text-primary-light"
              value={formValues.comment}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleFormValues('comment', e.target.value)}
            />
          </label>
        </div>
      </div>
    </div>
  );
};
