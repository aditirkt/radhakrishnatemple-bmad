'use client';

import React, { useState, useRef, useEffect } from 'react';
import validator from 'validator';
import { isValidPhoneNumber } from 'libphonenumber-js';

import { useUserStore } from './../../zustand/user-store';

// Tooltip Component
const Tooltip: React.FC<{ message: string; children: React.ReactNode; show: boolean }> = ({
  message,
  children,
  show,
}) => {
  return (
    <div className="relative">
      {children}
      {show && (
        <div className="absolute z-50 px-3 py-2 text-sm text-white bg-red-600 rounded-lg shadow-lg -top-2 left-1/2 transform -translate-x-1/2 -translate-y-full whitespace-nowrap">
          {message}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-red-600"></div>
        </div>
      )}
    </div>
  );
};

interface FamilyMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
}

interface PrimaryRegistrant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  countryCode: string;
  joinWhatsApp: boolean;
}

interface ValidationErrors {
  primary?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    city?: string;
  };
  family?: {
    [key: string]:
      | {
          firstName?: string;
          lastName?: string;
          email?: string;
          phone?: string;
        }
      | undefined;
  };
}

interface RegistrantFormProps {
  data: FamilyMember | PrimaryRegistrant;
  onChange: (id: string, field: string, value: string | boolean) => void;
  onRemove?: (id: string) => void;
  isFamily?: boolean;
  familyIndex?: number;
  errors?: ValidationErrors;
}

// Validation functions
const validateName = (name: string): { isValid: boolean; message: string } => {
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

const validateEmail = (email: string): { isValid: boolean; message: string } => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email address is required' };
  }
  if (!validator.isEmail(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  return { isValid: true, message: '' };
};

const validatePhone = (phone: string, countryCode: string): { isValid: boolean; message: string } => {
  if (!phone.trim()) {
    return { isValid: false, message: 'Phone number is required' };
  }
  const fullPhone = `${countryCode}${phone}`;
  if (!isValidPhoneNumber(fullPhone)) {
    return { isValid: false, message: 'Please enter a valid phone number' };
  }
  return { isValid: true, message: '' };
};

const validateCity = (city: string): { isValid: boolean; message: string } => {
  if (!city.trim()) {
    return { isValid: false, message: 'City is required' };
  }
  if (city.trim().length < 2) {
    return { isValid: false, message: 'City must be at least 2 characters long' };
  }
  return { isValid: true, message: '' };
};

const RegistrantForm: React.FC<RegistrantFormProps> = ({
  data,
  onChange,
  onRemove,
  isFamily = false,
  familyIndex = 0,
  errors,
}) => {
  const countryCodes = [
    { code: '+1', label: 'United States' },
    { code: '+91', label: 'India' },
    { code: '+44', label: 'United Kingdom' },
    { code: '+61', label: 'Australia' },
    { code: '+81', label: 'Japan' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    onChange(data.id, name, finalValue);
  };

  const fieldPrefix = isFamily ? `family-${familyIndex}` : 'primary';
  const fieldErrors = isFamily ? errors?.family?.[data.id] : errors?.primary;

  // Real-time validation for tooltips
  const [showTooltips, setShowTooltips] = useState<{ [key: string]: boolean }>({});

  const handleFieldBlur = (fieldName: string) => {
    setShowTooltips((prev) => ({ ...prev, [fieldName]: false }));
  };

  const handleFieldFocus = (fieldName: string) => {
    if (fieldErrors?.[fieldName as keyof typeof fieldErrors]) {
      setShowTooltips((prev) => ({ ...prev, [fieldName]: true }));
    }
  };

  const getFieldError = (fieldName: string) => {
    return fieldErrors?.[fieldName as keyof typeof fieldErrors];
  };

  const hasError = (fieldName: string) => {
    return !!getFieldError(fieldName);
  };

  return (
    <div className={`space-y-6 ${isFamily ? 'bg-white/5 p-4 rounded-lg border border-white/20' : ''}`}>
      {isFamily && (
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-semibold text-white">Family Member {familyIndex + 1}</h3>
          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(data.id)}
              className="text-red-300 hover:text-red-100 text-sm font-medium"
            >
              Remove
            </button>
          )}
        </div>
      )}

      {/* First Name */}
      <div className="flex flex-col space-y-2">
        <label htmlFor={`${fieldPrefix}-firstName`} className="font-semibold text-white">
          First Name <span className="text-red-400">*</span>
        </label>
        <Tooltip message={getFieldError('firstName') || ''} show={showTooltips.firstName || false}>
          <input
            id={`${fieldPrefix}-firstName`}
            name="firstName"
            value={data.firstName}
            onChange={handleChange}
            onFocus={() => handleFieldFocus('firstName')}
            onBlur={() => handleFieldBlur('firstName')}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('firstName')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Enter First Name"
            required
          />
        </Tooltip>
        {hasError('firstName') && (
          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {getFieldError('firstName')}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div className="flex flex-col space-y-2">
        <label htmlFor={`${fieldPrefix}-lastName`} className="font-semibold text-white">
          Last Name <span className="text-red-400">*</span>
        </label>
        <Tooltip message={getFieldError('lastName') || ''} show={showTooltips.lastName || false}>
          <input
            id={`${fieldPrefix}-lastName`}
            name="lastName"
            value={data.lastName}
            onChange={handleChange}
            onFocus={() => handleFieldFocus('lastName')}
            onBlur={() => handleFieldBlur('lastName')}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('lastName')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Enter Last Name"
            required
          />
        </Tooltip>
        {hasError('lastName') && (
          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {getFieldError('lastName')}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col space-y-2">
        <label htmlFor={`${fieldPrefix}-email`} className="font-semibold text-white">
          Email Address <span className="text-red-400">*</span>
        </label>
        <Tooltip message={getFieldError('email') || ''} show={showTooltips.email || false}>
          <input
            id={`${fieldPrefix}-email`}
            name="email"
            type="email"
            value={data.email}
            onChange={handleChange}
            onFocus={() => handleFieldFocus('email')}
            onBlur={() => handleFieldBlur('email')}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('email')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Enter Email Address"
            required
          />
        </Tooltip>
        {hasError('email') && (
          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {getFieldError('email')}
          </p>
        )}
      </div>

      {/* Country Code & Phone */}
      <div className="flex flex-col space-y-2">
        <label className="font-semibold text-white">
          Phone Number {!isFamily && <span className="text-red-400">*</span>} {isFamily && '(Optional)'}
        </label>
        <div className="flex space-x-2">
          <div className="w-2/5">
            <select
              id={`${fieldPrefix}-countryCode`}
              name="countryCode"
              value={data.countryCode}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-gray-300 bg-white p-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required={!isFamily}
            >
              {countryCodes.map((code) => (
                <option key={code.code} value={code.code}>
                  {code.code} ({code.label})
                </option>
              ))}
            </select>
          </div>
          <div className="w-3/5">
            <Tooltip message={getFieldError('phone') || ''} show={showTooltips.phone || false}>
              <input
                id={`${fieldPrefix}-phone`}
                name="phone"
                type="tel"
                pattern="[0-9]{10}"
                value={data.phone}
                onChange={handleChange}
                onFocus={() => handleFieldFocus('phone')}
                onBlur={() => handleFieldBlur('phone')}
                onKeyPress={(e) => {
                  // Only allow numbers
                  if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
                  hasError('phone')
                    ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
                }`}
                placeholder="Enter Phone Number"
                required={!isFamily}
                title="Enter a valid 10-digit phone number"
              />
            </Tooltip>
          </div>
        </div>
        {hasError('phone') && (
          <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {getFieldError('phone')}
          </p>
        )}
      </div>

      {/* City - only for primary registrant */}
      {!isFamily && (
        <div className="flex flex-col space-y-2">
          <label htmlFor={`${fieldPrefix}-city`} className="font-semibold text-white">
            City <span className="text-red-400">*</span>
          </label>
          <Tooltip message={getFieldError('city') || ''} show={showTooltips.city || false}>
            <input
              id={`${fieldPrefix}-city`}
              name="city"
              value={(data as PrimaryRegistrant).city}
              onChange={handleChange}
              onFocus={() => handleFieldFocus('city')}
              onBlur={() => handleFieldBlur('city')}
              className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
                hasError('city')
                  ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                  : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
              }`}
              placeholder="Enter City"
              required
            />
          </Tooltip>
          {hasError('city') && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {getFieldError('city')}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

const RegistrationForm = () => {
  const { accountDetails } = useUserStore();

  const store_phone_number = accountDetails.phoneNumber?.replace(/^\+?1/, '') || '';

  // Initialize primary registrant (has all fields)
  const [primaryRegistrant, setPrimaryRegistrant] = useState<PrimaryRegistrant>({
    id: 'primary',
    firstName: accountDetails.firstName || '',
    lastName: accountDetails.lastName || '',
    email: accountDetails.email || '',
    phone: store_phone_number || '',
    city: accountDetails.city || '',
    countryCode: '+1',
    joinWhatsApp: true,
  });

  // Family members state (simplified fields only)
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (accountDetails) {
      const phoneWithoutCountryCode = accountDetails.phoneNumber?.replace(/^\+?1/, '') || '';

      setPrimaryRegistrant({
        id: 'primary',
        firstName: accountDetails.firstName || '',
        lastName: accountDetails.lastName || '',
        email: accountDetails.email || '',
        phone: phoneWithoutCountryCode,
        city: accountDetails.city || '',
        countryCode: '+1',
        joinWhatsApp: true,
      });
    }
  }, [accountDetails]);

  const handlePrimaryChange = (id: string, field: string, value: string | boolean) => {
    setPrimaryRegistrant((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Real-time validation
    if (typeof value === 'string') {
      let validationResult: { isValid: boolean; message: string } | null = null;

      switch (field) {
        case 'firstName':
        case 'lastName':
          validationResult = validateName(value);
          break;
        case 'email':
          validationResult = validateEmail(value);
          break;
        case 'phone':
          validationResult = validatePhone(value, primaryRegistrant.countryCode);
          break;
        case 'city':
          validationResult = validateCity(value);
          break;
      }

      if (validationResult && !validationResult.isValid) {
        setValidationErrors((prev) => ({
          ...prev,
          primary: {
            ...prev.primary,
            [field]: validationResult!.message,
          },
        }));
      } else {
        // Clear validation error for this field
        setValidationErrors((prev) => ({
          ...prev,
          primary: {
            ...prev.primary,
            [field]: undefined,
          },
        }));
      }
    }
  };

  const handleFamilyMemberChange = (id: string, field: string, value: string | boolean) => {
    setFamilyMembers((prev) => prev.map((member) => (member.id === id ? { ...member, [field]: value } : member)));

    // Real-time validation for family members
    if (typeof value === 'string') {
      const member = familyMembers.find((m) => m.id === id);
      if (!member) return;

      let validationResult: { isValid: boolean; message: string } | null = null;

      switch (field) {
        case 'firstName':
        case 'lastName':
          validationResult = validateName(value);
          break;
        case 'email':
          validationResult = validateEmail(value);
          break;
        case 'phone':
          if (value.trim()) {
            validationResult = validatePhone(value, member.countryCode);
          }
          break;
      }

      if (validationResult && !validationResult.isValid) {
        setValidationErrors((prev) => ({
          ...prev,
          family: {
            ...prev.family,
            [id]: {
              ...prev.family?.[id],
              [field]: validationResult!.message,
            },
          },
        }));
      } else {
        // Clear validation error for this field
        setValidationErrors((prev) => ({
          ...prev,
          family: {
            ...prev.family,
            [id]: {
              ...prev.family?.[id],
              [field]: undefined,
            },
          },
        }));
      }
    }
  };

  const addFamilyMember = () => {
    if (familyMembers.length >= 10) {
      alert('Maximum 10 family members allowed');
      return;
    }

    const newMember: FamilyMember = {
      id: `family-${Date.now()}`,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      countryCode: '+1',
    };

    setFamilyMembers((prev) => [...prev, newMember]);
  };

  const removeFamilyMember = (id: string) => {
    const updatedMembers = familyMembers.filter((member) => member.id !== id);
    setFamilyMembers(updatedMembers);

    // Clear validation errors for removed member
    if (validationErrors.family?.[id]) {
      setValidationErrors((prev) => ({
        ...prev,
        family: {
          ...prev.family,
          [id]: undefined,
        },
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: ValidationErrors = {};
    let isValid = true;

    // Validate primary registrant
    const primaryErrors: {
      firstName?: string;
      lastName?: string;
      email?: string;
      phone?: string;
      city?: string;
    } = {};

    const firstNameValidation = validateName(primaryRegistrant.firstName);
    if (!firstNameValidation.isValid) {
      primaryErrors.firstName = firstNameValidation.message;
      isValid = false;
    }

    const lastNameValidation = validateName(primaryRegistrant.lastName);
    if (!lastNameValidation.isValid) {
      primaryErrors.lastName = lastNameValidation.message;
      isValid = false;
    }

    const emailValidation = validateEmail(primaryRegistrant.email);
    if (!emailValidation.isValid) {
      primaryErrors.email = emailValidation.message;
      isValid = false;
    }

    const phoneValidation = validatePhone(primaryRegistrant.phone, primaryRegistrant.countryCode);
    if (!phoneValidation.isValid) {
      primaryErrors.phone = phoneValidation.message;
      isValid = false;
    }

    const cityValidation = validateCity(primaryRegistrant.city);
    if (!cityValidation.isValid) {
      primaryErrors.city = cityValidation.message;
      isValid = false;
    }

    if (Object.keys(primaryErrors).length > 0) {
      errors.primary = primaryErrors;
    }

    // Validate family members
    const familyErrors: {
      [key: string]: {
        firstName?: string;
        lastName?: string;
        email?: string;
        phone?: string;
      };
    } = {};

    familyMembers.forEach((member) => {
      const memberErrors: {
        firstName?: string;
        lastName?: string;
        email?: string;
        phone?: string;
      } = {};

      const memberFirstNameValidation = validateName(member.firstName);
      if (!memberFirstNameValidation.isValid) {
        memberErrors.firstName = memberFirstNameValidation.message;
        isValid = false;
      }

      const memberLastNameValidation = validateName(member.lastName);
      if (!memberLastNameValidation.isValid) {
        memberErrors.lastName = memberLastNameValidation.message;
        isValid = false;
      }

      const memberEmailValidation = validateEmail(member.email);
      if (!memberEmailValidation.isValid) {
        memberErrors.email = memberEmailValidation.message;
        isValid = false;
      }

      // Phone is optional for family members, but if provided, validate it
      if (member.phone.trim()) {
        const memberPhoneValidation = validatePhone(member.phone, member.countryCode);
        if (!memberPhoneValidation.isValid) {
          memberErrors.phone = memberPhoneValidation.message;
          isValid = false;
        }
      }

      if (Object.keys(memberErrors).length > 0) {
        familyErrors[member.id] = memberErrors;
      }
    });

    if (Object.keys(familyErrors).length > 0) {
      errors.family = familyErrors;
    }

    setValidationErrors(errors);
    return isValid;
  };

  // Function to call the signups API
  const callSignupsAPI = async () => {
    try {
      // Prepare the signups API payload for Diwali
      const signupsPayload = {
        contactDetails: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          phoneNumber: `${primaryRegistrant.countryCode}${primaryRegistrant.phone}`,
          email: primaryRegistrant.email,
        },
        comment: `Diwali Mahotsav 2025 Registration - City: ${primaryRegistrant.city}`,
        selectedSignupsOpportunities: [
          {
            id: 1, // Diwali General Registration
            title: 'Diwali Mahotsav 2025 - General Registration',
          },
        ],
        slug: 'diwali',
      };

      // Make the API call
      const response = await fetch('https://api.jkyog.org/api/signups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupsPayload),
      });

      if (!response.ok) {
        console.warn('Signups API call failed:', response.status, response.statusText);
      } else {
        console.log('Signups API call successful');
      }
    } catch (error) {
      console.warn('Error calling signups API:', error);
      // Don't show error to user as this is a background API call
    }
  };

  const submitRegistration = async () => {
    // Validate form before submission
    if (!validateForm()) {
      //setFeedback('Please fix the validation errors before submitting.');
      return;
    }

    setIsSubmitting(true);
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    // Open WhatsApp if primary registrant opted in
    if (primaryRegistrant.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    const formattedPhone = `${primaryRegistrant.countryCode}${primaryRegistrant.phone}`;

    const payload = {
      eventUuid: 'diwali-mahotsav-2025-uuid', // Update with actual Diwali event UUID
      contactInformation: {
        firstName: primaryRegistrant.firstName,
        lastName: primaryRegistrant.lastName,
        email: primaryRegistrant.email.toLowerCase(),
        phoneNumber: formattedPhone,
        city: primaryRegistrant.city,
      },
      personalInformation: {
        city: primaryRegistrant.city,
      },
      saveForFutureUse: true,
      familyMembers: familyMembers.map((member) => ({
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email.toLowerCase(),
        phoneNumber: member.phone ? `${member.countryCode}${member.phone}` : '',
        city: primaryRegistrant.city,
      })),
    };

    try {
      // Call both APIs in parallel
      const [registrationResponse] = await Promise.allSettled([
        fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }),
        callSignupsAPI(), // Call signups API in background
      ]);

      if (registrationResponse.status === 'fulfilled' && registrationResponse.value.ok) {
        const totalRegistrations = 1 + familyMembers.length;
        setFeedback(
          `Thank you! ${totalRegistrations} registration${totalRegistrations > 1 ? 's' : ''} submitted successfully!`,
        );
        setShowWhatsAppLink(primaryRegistrant.joinWhatsApp);
        setIsSubmitted(true);

        // Reset form
        setPrimaryRegistrant({
          id: 'primary',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: '',
          countryCode: '+1',
          joinWhatsApp: true,
        });

        setFamilyMembers([]);
        setValidationErrors({});
      } else {
        const error =
          registrationResponse.status === 'fulfilled'
            ? ((await registrationResponse.value.json()) as { message?: string })
            : { message: 'Registration failed. Please try again.' };

        setFeedback(error.message || 'Registration failed. Please try again.');
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitRegistration();
  };

  return (
    <section className="rounded-b-3xl bg-primaryDark py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-8">
        <h1 className="mb-10 text-center text-5xl font-bold font-marcellus text-white md:text-6xl">
          Register for Diwali Mahotsav
        </h1>

        {isSubmitted ? (
          // Success View
          <div className="w-full max-w-2xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Diwali Registration Successful!</h2>
                <p className="text-xl text-white/90">{feedback}</p>
              </div>

              {showWhatsAppLink && (
                <div className="mt-6">
                  <p className="text-white/80 mb-4">Join our WhatsApp group to stay connected:</p>
                  <a
                    href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-200 hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                    Join WhatsApp Group
                  </a>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-white/20">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFeedback('');
                    setShowWhatsAppLink(false);
                  }}
                  className="text-white/70 hover:text-white underline text-sm"
                >
                  Register Another Person for Diwali
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Registration Form View
          <>
            <div className="flex w-full flex-col md:gap-20 md:flex-row md:items-stretch">
              {/* Left Column - Primary Registrant Form */}
              <div className="w-full md:w-1/2 flex flex-col">
                {/* Required Fields Notice */}
                <div className="mb-6 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-blue-300 text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Fields marked with <span className="text-red-400 font-semibold">*</span> are required
                  </p>
                </div>

                <form className="space-y-0" onSubmit={handleSubmit} ref={formRef}>
                  {/* Primary Registrant */}
                  <div className="mb-6">
                    <RegistrantForm
                      data={primaryRegistrant}
                      onChange={handlePrimaryChange}
                      isFamily={false}
                      errors={validationErrors}
                    />
                  </div>

                  {/* Desktop-only: Join WhatsApp, Terms, and Submit */}
                  <div className="hidden md:block">
                    {/* Join WhatsApp */}
                    <div className="mt-4 flex items-center">
                      <input
                        type="checkbox"
                        id="joinWhatsApp-desktop"
                        name="joinWhatsApp"
                        checked={primaryRegistrant.joinWhatsApp}
                        onChange={(e) => handlePrimaryChange('primary', 'joinWhatsApp', e.target.checked)}
                        className="mr-2"
                      />
                      <label htmlFor="joinWhatsApp-desktop" className="text-sm text-white">
                        <strong>Join RKT WhatsApp Inspirations</strong>
                      </label>
                    </div>

                    <div className="text-md mb-4 text-white">
                      <p>Please uncheck if you are already a part of RKT Inspiration WhatsApp</p>
                      <p className="mt-2">
                        I acknowledge the
                        <a
                          href="https://www.radhakrishnatemple.net/terms-and-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {' '}
                          Terms & Conditions
                        </a>
                      </p>
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full rounded-full py-4 text-lg font-semibold text-white transition ${
                          isSubmitting ? 'bg-gray-500 cursor-not-allowed opacity-70' : 'bg-primary hover:opacity-90'
                        }`}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center gap-2">
                            <svg
                              className="animate-spin h-5 w-5 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Submitting...
                          </div>
                        ) : (
                          `Submit Diwali Registration${familyMembers.length > 0 ? `s (${1 + familyMembers.length} total)` : ''}`
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                {showWhatsAppLink && (
                  <div className="mt-2 text-center">
                    <a
                      href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-100 hover:underline"
                    >
                      Click here to join WhatsApp
                    </a>
                  </div>
                )}
              </div>

              {/* Right Column - Image and Family Members */}
              <div className="w-full md:w-1/2">
                <div className="flex flex-col space-y-6 h-full">
                  {/* Add Family Member Button - Always visible at top */}
                  {familyMembers.length === 0 && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <h2 className="text-lg font-semibold text-white mb-4">Bring Your Family!</h2>
                        <p className="text-white/80 text-sm mb-4">
                          Register your family members to join the Diwali Mahotsav celebration
                        </p>
                        <button
                          type="button"
                          onClick={addFamilyMember}
                          className="w-full group relative overflow-hidden bg-gradient-to-r from-gold/20 to-gold/10 hover:from-gold/30 hover:to-gold/20 backdrop-blur-sm border-2 border-gold/40 hover:border-gold/60 text-white py-4 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02]"
                        >
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-6 h-6 bg-gold/30 rounded-full flex items-center justify-center group-hover:bg-gold/40 transition-colors">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                              </svg>
                            </div>
                            <span className="text-base">Add Family Member</span>
                          </div>
                          <div className="text-sm text-white/60 mt-1">Up to 10 family members can be registered</div>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Image - Only show when no family members and on desktop */}
                  {familyMembers.length === 0 && (
                    <div className="hidden md:flex items-center justify-center h-full">
                      <img
                        src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/diwali-registration.jpg`}
                        alt="Diwali Mahotsav Celebration"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Family Members Section */}
                  {familyMembers.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-white">Family Members</h2>
                        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                          <span className="text-white/80 text-sm font-medium">{familyMembers.length} of 10 added</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {familyMembers.map((member, index) => (
                          <div key={member.id}>
                            <RegistrantForm
                              data={member}
                              onChange={handleFamilyMemberChange}
                              onRemove={removeFamilyMember}
                              isFamily={true}
                              familyIndex={index}
                              errors={validationErrors}
                            />
                          </div>
                        ))}

                        {familyMembers.length < 10 && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={addFamilyMember}
                              className="w-full group relative overflow-hidden bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 backdrop-blur-sm border-2 border-dashed border-white/20 hover:border-white/40 text-white py-4 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02]"
                            >
                              <div className="flex items-center justify-center gap-2">
                                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                    />
                                  </svg>
                                </div>
                                <span className="text-base">Add Family Member</span>
                              </div>
                              <div className="text-sm text-white/60 mt-1">
                                {10 - familyMembers.length} more {10 - familyMembers.length === 1 ? 'spot' : 'spots'}{' '}
                                available
                              </div>
                            </button>
                          </div>
                        )}

                        {familyMembers.length >= 10 && (
                          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 text-center">
                            <p className="text-amber-200 font-medium">Maximum family members reached (10/10)</p>
                            <p className="mt-1 text-sm text-amber-200/70">
                              You&apos;ve added the maximum number of family members allowed.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile-only: Add Family Member Button */}
            <div className="block md:hidden mt-6">
              {familyMembers.length === 0 && (
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Bring Your Family!</h3>
                  <p className="text-white/80 text-sm mb-4">
                    Register your family members to join the Diwali Mahotsav celebration
                  </p>
                  <button
                    type="button"
                    onClick={addFamilyMember}
                    className="w-full group relative overflow-hidden bg-gradient-to-r from-gold/20 to-gold/10 hover:from-gold/30 hover:to-gold/20 backdrop-blur-sm border-2 border-gold/40 hover:border-gold/60 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 bg-gold/30 rounded-full flex items-center justify-center group-hover:bg-gold/40 transition-colors">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </div>
                      <span className="text-sm">Add Family Member</span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile-only: Join WhatsApp, Terms, and Submit - appears after all forms */}
            <div className="block md:hidden mt-8">
              {/* Join WhatsApp */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="joinWhatsApp-mobile"
                  name="joinWhatsApp"
                  checked={primaryRegistrant.joinWhatsApp}
                  onChange={(e) => handlePrimaryChange('primary', 'joinWhatsApp', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="joinWhatsApp-mobile" className="text-sm text-white">
                  <strong>Join RKT WhatsApp Inspirations</strong>
                </label>
              </div>

              <div className="text-md mb-4 text-white">
                <p>Please uncheck if you are already a part of RKT Inspiration WhatsApp</p>
                <p className="mt-2">
                  I acknowledge the
                  <a
                    href="https://www.radhakrishnatemple.net/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primaryDark hover:underline"
                  >
                    {' '}
                    Terms & Conditions
                  </a>
                </p>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={async (e) => {
                    e.preventDefault();
                    await submitRegistration();
                  }}
                  className={`w-full rounded-full py-4 text-lg font-semibold text-white transition ${
                    isSubmitting ? 'bg-gray-500 cursor-not-allowed opacity-70' : 'bg-primary hover:opacity-90'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </div>
                  ) : (
                    `Submit Diwali Registration${familyMembers.length > 0 ? `s (${1 + familyMembers.length} total)` : ''}`
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default RegistrationForm;
