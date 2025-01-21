import validator from 'validator';

import { isValidPhoneNumber } from 'libphonenumber-js';

import { isName } from '@/utils/validation/name';

import { isNumbersOnly } from '@/utils/validation/numbers-only';

import { DonationFormValues, SignupsFormValues } from './types';

import { CurrencyCode } from '.';

export type ValidationErrors = ReturnType<typeof validatePersonalInformation>['errors'];

type FieldsToValidate = keyof Pick<DonationFormValues, 'amount' | 'firstName' | 'lastName' | 'phoneNumber' | 'email'>;

export const validatePersonalInformation = (inputs: DonationFormValues, currency: CurrencyCode) => {
  let passed = true;
  const mininalAmount = currency === CurrencyCode.INR ? 50 : 1;

  const errors: Record<FieldsToValidate, string> = {
    amount: '',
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
      case 'amount':
        if (validator.isEmpty(inputs[key].toString())) {
          errors[key] = 'Please enter or choose an amount';
          break;
        }

        if (!isNumbersOnly(inputs[key])) {
          errors[key] = 'Please enter a valid amount';
          break;
        }

        if (Number(inputs[key]) < mininalAmount) {
          errors[key] = `Minimal amount for your currency is ${mininalAmount}`;
          break;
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

export const validatePersonalInformationSignups = (inputs: SignupsFormValues) => {
  let passed = true;

  const errors: Record<FieldsToValidate, string> = {
    amount: '',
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
