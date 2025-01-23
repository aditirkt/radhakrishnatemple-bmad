import * as yup from 'yup';

import { isValidPhoneNumber } from 'libphonenumber-js';

import { isName } from '@/utils/validation/name';
import { isNumbersOnly } from '@/utils/validation/numbers-only';
import { isSpecialCharacters } from '@/utils/validation/no-special-characters';

export type FamilyMember = {
  firstName: string;
  lastName: string;
  email: string;
  age?: string;
  gender?: string | null;
  ticketType: string;
};

type PersonalInformation = {
  country: string;
  state?: string | null;
  city?: string | null;
  zipCode?: string | null;
  age?: string;
  gender?: string | null;
};

type ContactInformation = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  consentToContact: boolean;
};

export type FormFields = {
  contactInformation: ContactInformation;
  personalInformation: PersonalInformation;
  saveForFutureUse: boolean;
  discoveryMethod?: string;
  additionalInformation: {
    arrivalDate: Date;
    arrivalTime?: string;
    departureDate: Date;
    departureTime?: string;
  };
  comment?: string;
  ticketType: string;
  familyMembers: FamilyMember[];
  promocode?: string;
};

export type FormFieldsShort = {
  contactInformation: ContactInformation;
  personalInformation: PersonalInformation;
  discoveryMethod?: string;
  ticketType: string;
  familyMembers: FamilyMember[];
  saveForFutureUse: boolean;
  promocode?: string;
};

function isPhoneNumber(this: yup.StringSchema, message: string) {
  return this.test('isPhoneNumber', message, function (value) {
    const { path, createError } = this;

    return (value && isValidPhoneNumber(value)) || createError({ path, message });
  });
}

function isValidName(this: yup.StringSchema, message: string) {
  return this.test('isValidName', message, function (value) {
    if (!value) {
      return true;
    }

    const { path, createError } = this;

    return isName(value) || createError({ path, message });
  });
}

// const ticketTypeValidation = () => {
//   return yup.string().required('The ticket type must be selected, please check the age you entered');
// };

const isValidAge = (value?: string | null) => {
  if (!value) {
    return true;
  }

  const age = parseInt(value || '');
  return !isNaN(age) && age > 0 && age < 130;
};

const isValidAddress = (value?: string | null) => {
  if (!value) {
    return true;
  }

  return isName(value);
};

const isNumeric = (value?: string | null) => {
  if (!value) {
    return true;
  }

  return isNumbersOnly(value);
};

const noSpecialCharacters = (value?: string | null) => {
  if (!value) {
    return true;
  }

  return isSpecialCharacters(value);
};

yup.addMethod(yup.string, 'isPhoneNumber', isPhoneNumber);
yup.addMethod(yup.string, 'isValidName', isValidName);

const ageField = yup
  .string()
  .required('Field is required')
  .test('is-numeric', 'The field should have digits only', isNumeric)
  .test('is-valid-age', 'Should be valid age', isValidAge);

// const notRequiredAgeField = yup
//   .string()
//   .test('is-numeric', 'The field should have digits only', isNumeric)
//   .test('is-valid-age', 'Should be valid age', isValidAge);

const genderField = yup.string().required('Field is required');
// const notReqGenderField = yup.string().nullable();

const personalInformationSchema = {
  city: yup
    .string()
    .nullable()
    .test('is-valid-address', 'Field should not contain numbers or special characters', isValidAddress),
  state: yup
    .string()
    .nullable()
    .test('is-valid-address', 'Field should not contain numbers or special characters', isValidAddress),
  zipCode: yup
    .string()
    .nullable()
    .max(15, 'Field length should be maximum of 15')
    .test('no-special-characters', 'Should not contain any special characters or spaces', noSpecialCharacters),
  country: yup.string().required('Choose country'),
};

const contactInformationSchema = {
  firstName: yup
    .string()
    .required('Field is required')
    .isValidName('Field should not contain numbers or special characters'),
  lastName: yup
    .string()
    .required('Field is required')
    .isValidName('Field should not contain numbers or special characters'),
  email: yup.string().required('Field is required').email('Invalid email'),
  phoneNumber: yup
    .string()
    .required('Field is required')
    .isPhoneNumber(
      'Please enter a valid phone number, including the country code (such as +91 for India, +1 for the US, etc.)',
    ),
};

export const userDetailsSchema = () => {
  return yup
    .object({
      ...contactInformationSchema,
      ...personalInformationSchema,
      age: ageField,
      gender: genderField,
    })
    .required();
};
