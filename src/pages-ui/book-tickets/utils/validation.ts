import validator from 'validator';
import { isValidPhoneNumber } from 'libphonenumber-js';

// Validation functions
export const validateName = (name: string): { isValid: boolean; message: string } => {
  if (!name.trim()) {
    return { isValid: false, message: 'This field is required' };
  }
  if (!/^[a-z ,.'-]+$/gi.test(name)) {
    return { isValid: false, message: 'Name can only contain letters, spaces, commas, periods, and hyphens' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, message: 'Name must be at least 2 characters long' };
  }
  return { isValid: true, message: '' };
};

export const validateEmail = (email: string): { isValid: boolean; message: string } => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email address is required' };
  }
  if (!validator.isEmail(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  return { isValid: true, message: '' };
};

export const validatePhone = (phone: string, countryCode: string): { isValid: boolean; message: string } => {
  if (!phone.trim()) {
    return { isValid: false, message: 'Phone number is required' };
  }
  const fullPhone = `${countryCode}${phone}`;
  if (!isValidPhoneNumber(fullPhone)) {
    return { isValid: false, message: 'Please enter a valid phone number' };
  }
  return { isValid: true, message: '' };
};

export const validateCity = (city: string): { isValid: boolean; message: string } => {
  if (!city.trim()) {
    return { isValid: false, message: 'City is required' };
  }
  if (city.trim().length < 2) {
    return { isValid: false, message: 'City must be at least 2 characters long' };
  }
  return { isValid: true, message: '' };
};

export const validateAge = (age: string | number): { isValid: boolean; message: string } => {
  const ageStr = age.toString().trim();

  if (!ageStr) {
    return { isValid: false, message: 'Age is required' };
  }

  // Check if it's a valid number
  if (!/^\d+$/.test(ageStr)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  const ageNum = parseInt(ageStr, 10);

  if (isNaN(ageNum)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  if (ageNum < 1) {
    return { isValid: false, message: 'Age must be at least 1' };
  }

  if (ageNum > 120) {
    return { isValid: false, message: 'Age must be 120 or less' };
  }

  return { isValid: true, message: '' };
};

// Validation for adult age (primary registrant and family members) - must be 11 or older
export const validateAdultAge = (age: string | number): { isValid: boolean; message: string } => {
  const ageStr = age.toString().trim();

  if (!ageStr) {
    return { isValid: false, message: 'Age is required' };
  }

  // Check if it's a valid number
  if (!/^\d+$/.test(ageStr)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  const ageNum = parseInt(ageStr, 10);

  if (isNaN(ageNum)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  if (ageNum < 11) {
    return { isValid: false, message: 'Age must be 11 or older for primary registrant and family members' };
  }

  if (ageNum > 120) {
    return { isValid: false, message: 'Age must be 120 or less' };
  }

  return { isValid: true, message: '' };
};

// Validation for kids age - must be between 3 and 10 (excluding under 3)
export const validateKidsAge = (age: string | number): { isValid: boolean; message: string } => {
  const ageStr = age.toString().trim();

  if (!ageStr) {
    return { isValid: false, message: 'Age is required' };
  }

  // Check if it's a valid number
  if (!/^\d+$/.test(ageStr)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  const ageNum = parseInt(ageStr, 10);

  if (isNaN(ageNum)) {
    return { isValid: false, message: 'Age must be a valid number' };
  }

  if (ageNum < 3) {
    return {
      isValid: false,
      message: 'Kids age must be 3 or older (under 3 is free and does not require registration)',
    };
  }

  if (ageNum > 10) {
    return { isValid: false, message: 'Kids age must be 10 or younger (ages 11+ should register as youth/adult)' };
  }

  return { isValid: true, message: '' };
};
