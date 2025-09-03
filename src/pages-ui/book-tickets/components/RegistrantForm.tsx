import React from 'react';

import { FamilyMember, PrimaryRegistrant, ValidationErrors } from '../types';

interface RegistrantFormProps {
  data: FamilyMember | PrimaryRegistrant;
  onChange: (id: string, field: string, value: string | boolean) => void;
  onRemove?: (id: string) => void;
  isFamily?: boolean;
  familyIndex?: number;
  errors?: ValidationErrors;
  isFamilyTicket?: boolean; // New prop to identify family pass tickets
}

const RegistrantForm: React.FC<RegistrantFormProps> = ({
  data,
  onChange,
  onRemove,
  isFamily = false,
  familyIndex = 0,
  errors,
  isFamilyTicket = false,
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

  const getFieldError = (fieldName: string) => {
    return fieldErrors?.[fieldName as keyof typeof fieldErrors];
  };

  const hasError = (fieldName: string) => {
    return !!getFieldError(fieldName);
  };

  return (
    <div className={`space-y-6 ${isFamily ? 'bg-white/5 p-4 rounded-lg border border-white/20' : ''}`}>
      {isFamily && (
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white"> Member {familyIndex + 1}</h3>
          {onRemove && !isFamilyTicket && (
            <button
              type="button"
              onClick={() => onRemove(data.id)}
              className="text-red-400 hover:text-red-300 transition-colors p-1"
              title="Remove family member"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          )}
        </div>
      )}

      {/* First Name */}
      <div className="flex flex-col space-y-2">
        <label htmlFor={`${fieldPrefix}-firstName`} className="font-semibold text-white">
          First Name <span className="text-red-400">*</span>
        </label>
        <input
          id={`${fieldPrefix}-firstName`}
          name="firstName"
          value={data.firstName}
          onChange={handleChange}
          className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
            hasError('firstName')
              ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
          }`}
          placeholder="Enter First Name"
          required
        />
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
        <input
          id={`${fieldPrefix}-lastName`}
          name="lastName"
          value={data.lastName}
          onChange={handleChange}
          className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
            hasError('lastName')
              ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
          }`}
          placeholder="Enter Last Name"
          required
        />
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
        <input
          id={`${fieldPrefix}-email`}
          name="email"
          type="email"
          value={data.email}
          onChange={handleChange}
          className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
            hasError('email')
              ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
          }`}
          placeholder="Enter Email Address"
          required
        />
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
            <input
              id={`${fieldPrefix}-phone`}
              name="phone"
              type="tel"
              pattern="[0-9]{10}"
              value={data.phone}
              onChange={handleChange}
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
          <input
            id={`${fieldPrefix}-city`}
            name="city"
            value={(data as PrimaryRegistrant).city}
            onChange={handleChange}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('city')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Enter City"
            required
          />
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

export default RegistrantForm;
