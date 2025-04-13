import validator from 'validator';

import { isValidPhoneNumber } from 'libphonenumber-js';

import { isName } from '@/utils/validation/name';

import { isNumbersOnly } from '@/utils/validation/numbers-only';

import { DonationFormValues, SignupsFormValues } from './types';

import { CurrencyCode } from '.';

// Define fields to validate including the new donationDate field
type FieldsToValidate = keyof Pick<
  DonationFormValues,
  'amount' | 'firstName' | 'lastName' | 'phoneNumber' | 'email' | 'donationDate'
>;

export type ValidationErrors = Record<FieldsToValidate, string>;

export const validatePersonalInformation = (inputs: DonationFormValues, currency: CurrencyCode) => {
  let passed = true;
  const mininalAmount = currency === CurrencyCode.INR ? 50 : 1;

  const errors: Record<FieldsToValidate, string> = {
    amount: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    donationDate: '',
  };

  for (const key in inputs) {
    switch (key) {
      case 'firstName':
        if (validator.isEmpty(inputs[key])) {
          errors[key as FieldsToValidate] = 'Field is required';
          break;
        }
        if (!isName(inputs[key])) {
          errors[key as FieldsToValidate] = 'Name must contain only valid characters';
        }
        break;
      case 'lastName':
        if (validator.isEmpty(inputs[key])) {
          errors[key as FieldsToValidate] = 'Field is required';
          break;
        }
        if (!isName(inputs[key])) {
          errors[key as FieldsToValidate] = 'Last name must contain only valid characters';
        }
        break;
      case 'phoneNumber':
        if (!isValidPhoneNumber(inputs[key])) {
          errors[key as FieldsToValidate] =
            'Please enter a valid phone number, including the country code (such as +91 for India, +1 for the US, etc.)';
        }
        break;
      case 'email':
        if (validator.isEmpty(inputs[key])) {
          errors[key as FieldsToValidate] = 'Field is required';
          break;
        }
        if (!validator.isEmail(inputs[key])) {
          errors[key as FieldsToValidate] = 'Please enter a valid email';
        }
        break;
      case 'amount':
        if (validator.isEmpty(inputs[key].toString())) {
          errors[key as FieldsToValidate] = 'Please enter or choose an amount';
          break;
        }

        if (!isNumbersOnly(inputs[key])) {
          errors[key as FieldsToValidate] = 'Please enter a valid amount';
          break;
        }

        if (Number(inputs[key]) < mininalAmount) {
          errors[key as FieldsToValidate] = `Minimal amount for your currency is ${mininalAmount}`;
          break;
        }
        break;
      case 'donationDate':
        if (inputs[key] && typeof inputs[key] === 'string') {
          // Only validate if donationDate exists and is a string
          const selectedDate = new Date(inputs[key] as string);
          if (isNaN(selectedDate.getTime())) {
            errors['donationDate'] = 'Please select a valid date';
            break;
          }

          // Get today's date without time component for proper comparison
          const today = new Date();
          today.setHours(0, 0, 0, 0);

          // Get selected date without time component
          const selectedWithoutTime = new Date(selectedDate);
          selectedWithoutTime.setHours(0, 0, 0, 0);

          // Only check if date is strictly before today (allowing today's date)
          if (selectedWithoutTime < today) {
            errors['donationDate'] = 'Date cannot be in the past';
          }
        }
        break;
      default:
        break;
    }
  }

  if (Object.values(errors).some((error) => error)) {
    passed = false;
  }

  return { errors, passed };
};

// Keep the existing validatePersonalInformationSignups function
export const validatePersonalInformationSignups = (inputs: SignupsFormValues) => {
  let passed = true;

  const errors: Record<keyof Pick<SignupsFormValues, 'firstName' | 'lastName' | 'phoneNumber' | 'email'>, string> = {
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  };

  for (const key in inputs) {
    switch (key) {
      case 'firstName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Name must contain only valid characters';
        }
        break;
      case 'lastName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Last name must contain only valid characters';
        }
        break;
      case 'phoneNumber':
        if (!isValidPhoneNumber(inputs[key])) {
          errors[key] =
            'Please enter a valid phone number, including the country code (such as +91 for India, +1 for the US, etc.)';
        }
        break;
      case 'email':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          break;
        }
        if (!validator.isEmail(inputs[key])) {
          errors[key] = 'Please enter a valid email';
        }
        break;
      default:
        break;
    }
  }

  if (Object.values(errors).some((error) => error)) {
    passed = false;
  }

  return { errors, passed };
};
