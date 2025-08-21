import validator from 'validator';

import { isValidPhoneNumber } from 'libphonenumber-js';

import { DonationFormValues, SignupsFormValues } from './types';
import { isName } from './validation/name';
//import { isNumbersOnly } from './validation/numbers-only';

// Import the validation errors type from seva-opportunities
import { SevaOpportunitiesValidationErrors } from './seva-opportunities';

export type ValidationErrors = ReturnType<typeof validatePersonalInformation>['errors'];

// Fields to validate for SevaOpportunitiesValidationErrors (excluding amount)
type SevaFieldsToValidate = keyof Pick<DonationFormValues, 'firstName' | 'lastName' | 'phoneNumber' | 'email'>;

// Extended validation for puja services
export const validatePersonalInformation = (inputs: DonationFormValues, slug?: string) => {
  let passed = true;
  const isPujaServices = slug === 'puja-services';

  // Base fields to validate (excluding amount since it's not in SevaOpportunitiesValidationErrors)
  const baseFields: Record<SevaFieldsToValidate, string> = {
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  };

  // Additional fields for puja services
  const pujaFields: Record<string, string> = isPujaServices
    ? {
        pujaDate: '',
        pujaTime: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
      }
    : {};

  const errors = { ...baseFields, ...pujaFields } as SevaOpportunitiesValidationErrors;

  for (const key in inputs) {
    switch (key) {
      case 'firstName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Name must contain only valid characters';
          passed = false;
        }
        break;
      case 'lastName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Last name must contain only valid characters';
          passed = false;
        }
        break;
      case 'phoneNumber':
        if (!isValidPhoneNumber(inputs[key])) {
          errors[key] =
            'Please enter a valid phone number, including the country code (such as +91 for India, +1 for the US, etc.)';
          passed = false;
        }
        break;
      case 'email':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!validator.isEmail(inputs[key])) {
          errors[key] = 'Please enter a valid email';
          passed = false;
        }
        break;
      // Puja services specific validation
      case 'pujaDate':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'Preferred date is required for puja services';
          passed = false;
        }
        break;
      case 'pujaTime':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'Preferred time is required for puja services';
          passed = false;
        }
        break;
      case 'address':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'Address is required for puja services';
          passed = false;
        }
        break;
      case 'city':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'City is required for puja services';
          passed = false;
        }
        break;
      case 'state':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'State is required for puja services';
          passed = false;
        }
        break;
      case 'zipCode':
        if (isPujaServices && validator.isEmpty(inputs[key] || '')) {
          errors[key] = 'ZIP Code is required for puja services';
          passed = false;
        }
        break;
      default:
        break;
    }
  }

  return { errors, passed };
};

export const validatePersonalInformationSignups = (inputs: SignupsFormValues) => {
  let passed = true;

  const errors: Record<keyof SignupsFormValues, string> = {
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    comment: '',
  };

  for (const key in inputs) {
    switch (key) {
      case 'firstName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Name must contain only valid characters';
          passed = false;
        }
        break;
      case 'lastName':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!isName(inputs[key])) {
          errors[key] = 'Last name must contain only valid characters';
          passed = false;
        }
        break;
      case 'phoneNumber':
        if (!isValidPhoneNumber(inputs[key])) {
          errors[key] =
            'Please enter a valid phone number, including the country code (such as +91 for India, +1 for the US, etc.)';
          passed = false;
        }
        break;
      case 'email':
        if (validator.isEmpty(inputs[key])) {
          errors[key] = 'Field is required';
          passed = false;
          break;
        }
        if (!validator.isEmail(inputs[key])) {
          errors[key] = 'Please enter a valid email';
          passed = false;
        }
        break;
      default:
        break;
    }
  }

  return { errors, passed };
};
