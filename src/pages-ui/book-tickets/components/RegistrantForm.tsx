import React from 'react';

import { FamilyMember, PrimaryRegistrant, ValidationErrors } from '../types';

interface RegistrantFormProps {
  data: FamilyMember | PrimaryRegistrant;
  onChange: (id: string, field: string, value: string | boolean) => void;
  isFamily?: boolean;
  familyIndex?: number;
  errors?: ValidationErrors;
  isFamilyTicket?: boolean; // New prop to identify family pass tickets
  isKidOnly?: boolean; // New prop to determine if this is for kid-only selection
}

const RegistrantForm: React.FC<RegistrantFormProps> = ({
  data,
  onChange,
  isFamily = false,
  familyIndex = 0,
  errors,
  isFamilyTicket: _isFamilyTicket = false, // eslint-disable-line @typescript-eslint/no-unused-vars
  isKidOnly = false,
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

  const fieldPrefix = isFamily ? `family-${data.id}` : 'primary';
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
        <div className="mb-2">
          <h3 className="text-xl font-semibold text-white"> Member {familyIndex + 1}</h3>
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

      {/* Age and City - side by side on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Age */}
        <div className="flex flex-col space-y-2">
          <label htmlFor={`${fieldPrefix}-age`} className="font-semibold text-white">
            Age <span className="text-red-400">*</span>
          </label>
          <input
            id={`${fieldPrefix}-age`}
            name="age"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            value={data.age === 0 ? '' : data.age || ''}
            onChange={handleChange}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('age')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder={isKidOnly ? 'Enter Age (3-10)' : 'Enter Age (11+)'}
            required
            autoComplete="off"
          />
          {hasError('age') && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {getFieldError('age')}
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

      {/* Promo Code - only for primary registrant */}
      {!isFamily && (
        <div className="flex flex-col space-y-2">
          <label htmlFor={`${fieldPrefix}-promoCode`} className="font-semibold text-white">
            Promo Code (Optional)
          </label>
          <input
            id={`${fieldPrefix}-promoCode`}
            name="promoCode"
            value={(data as PrimaryRegistrant).promoCode || ''}
            onChange={handleChange}
            className={`w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError('promoCode')
                ? 'border-red-500 bg-red-50 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500'
            }`}
            placeholder="Enter Promo Code"
          />
          {hasError('promoCode') && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {getFieldError('promoCode')}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default RegistrantForm;
