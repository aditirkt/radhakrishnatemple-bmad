import { ChangeEvent, FC } from 'react';

import { invalidCharsRegex } from './../../../utils/constants/regex';

import { DonationFormValues, HandleFormValues } from './types';

import { ValidationErrors } from './validation';
import { Heading } from './ui/heading';
import { PhoneInputContainer, PhoneInputVariants } from './ui/phone-input-container';
import { Input } from './ui/input';
import { CheckBox } from './ui/checkbox';
import { DatePicker } from './../../../components/datepicker/datepicker';
import { TimePicker } from './../../../components/time-picker/time-picker';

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
  slug?: string;
};

export const PersonalInformation: FC<PersonalInformationProps> = ({
  handleFormValues,
  errors,
  title,
  slug,
  ...formValues
}) => {
  const isPujaServices = slug === 'puja-services';

  return (
    <div className="flex flex-col">
      {title && <Heading variant="h5" title={title} classes="mb-3 text-start" />}
      <div className="flex flex-col gap-4">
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
                  className="flex w-full cursor-pointer justify-between rounded-[56px] border border-primaryLight bg-white py-3 pl-5 pr-2 font-satoshi-regular text-black"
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
                className="text-black w-full focus:outline-none focus:ring-0 focus:border-primaryLight"
              />
              <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors[name]}</span>
            </div>
          );
        })}

        {/* Puja Services specific fields */}
        {isPujaServices && (
          <>
            <div className="flex flex-col gap-1">
              <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Preferred Date *</span>
              <DatePicker
                value={formValues.pujaDate || ''}
                onChange={(value) => handleFormValues('pujaDate', value)}
                error={errors.pujaDate}
                min={new Date().toLocaleDateString('en-CA')}
                required={true}
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Preferred Time *</span>
              <TimePicker
                value={formValues.pujaTime || ''}
                onChange={(value) => handleFormValues('pujaTime', value)}
                error={errors.pujaTime}
                required={true}
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Address *</span>
              <Input
                placeholder="Enter your address"
                type="text"
                name="address"
                value={formValues.address || ''}
                error={!!errors.address}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormValues('address', e.target.value)}
                className="text-black w-full focus:outline-none focus:ring-0 focus:border-primaryLight"
              />
              <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors.address}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">City *</span>
                <Input
                  placeholder="City"
                  type="text"
                  name="city"
                  value={formValues.city || ''}
                  error={!!errors.city}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormValues('city', e.target.value)}
                  className="text-black w-full focus:outline-none focus:ring-0 focus:border-primaryLight"
                />
                <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors.city}</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">State *</span>
                <Input
                  placeholder="State"
                  type="text"
                  name="state"
                  value={formValues.state || ''}
                  error={!!errors.state}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormValues('state', e.target.value)}
                  className="text-black w-full focus:outline-none focus:ring-0 focus:border-primaryLight"
                />
                <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors.state}</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">ZIP Code *</span>
                <Input
                  placeholder="ZIP Code"
                  type="text"
                  name="zipCode"
                  value={formValues.zipCode || ''}
                  error={!!errors.zipCode}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormValues('zipCode', e.target.value)}
                  className="text-black w-full focus:outline-none focus:ring-0 focus:border-primaryLight"
                />
                <span className="ml-3 font-satoshi-medium text-sm text-red-500">{errors.zipCode}</span>
              </div>
            </div>
          </>
        )}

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
          <label className="flex h-40 justify-between rounded-2xl border border-primaryLight py-4 pl-5 pr-2">
            <textarea
              maxLength={240}
              placeholder="Type text"
              className="w-full resize-none font-satoshi-regular outline-none text-black placeholder:text-primary-light"
              value={formValues.comment}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleFormValues('comment', e.target.value)}
            />
          </label>
        </div>
      </div>
    </div>
  );
};
