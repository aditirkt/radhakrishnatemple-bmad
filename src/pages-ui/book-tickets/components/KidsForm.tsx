import React from 'react';

import { KidsForm, ValidationErrors } from '../types';

interface KidsFormProps {
  data: KidsForm;
  onChange: (id: string, field: string, value: string | number) => void;
  kidsIndex?: number;
  errors?: ValidationErrors;
}

const KidsFormComponent: React.FC<KidsFormProps> = ({ data, onChange, kidsIndex = 0, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'number' ? parseInt(value) || 0 : value;
    onChange(data.id, name, finalValue);
  };

  const fieldErrors = errors?.kids?.[data.id];

  const getFieldError = (fieldName: string) => {
    return fieldErrors?.[fieldName as keyof typeof fieldErrors];
  };

  const hasError = (fieldName: string) => {
    return !!getFieldError(fieldName);
  };

  return (
    <div className="bg-white/5 p-4 rounded-lg border border-white/20">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Kids Form {kidsIndex + 1}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* First Name Field */}
        <div className="space-y-2">
          <label htmlFor={`kids-${data.id}-firstName`} className="block text-sm font-medium text-white">
            First Name *
          </label>
          <input
            type="text"
            id={`kids-${data.id}-firstName`}
            name="firstName"
            value={data.firstName}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              hasError('firstName')
                ? 'border-red-400 bg-red-50/10 focus:border-red-400 focus:ring-red-400/20'
                : 'border-white/20 bg-white/10 focus:border-white/40 focus:ring-white/20'
            } text-white placeholder-white/50 focus:outline-none focus:ring-2`}
            placeholder="Enter first name"
            required
          />
          {hasError('firstName') && <p className="text-red-400 text-sm">{getFieldError('firstName')}</p>}
        </div>

        {/* Last Name Field */}
        <div className="space-y-2">
          <label htmlFor={`kids-${data.id}-lastName`} className="block text-sm font-medium text-white">
            Last Name *
          </label>
          <input
            type="text"
            id={`kids-${data.id}-lastName`}
            name="lastName"
            value={data.lastName}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              hasError('lastName')
                ? 'border-red-400 bg-red-50/10 focus:border-red-400 focus:ring-red-400/20'
                : 'border-white/20 bg-white/10 focus:border-white/40 focus:ring-white/20'
            } text-white placeholder-white/50 focus:outline-none focus:ring-2`}
            placeholder="Enter last name"
            required
          />
          {hasError('lastName') && <p className="text-red-400 text-sm">{getFieldError('lastName')}</p>}
        </div>

        {/* Age Field */}
        <div className="space-y-2">
          <label htmlFor={`kids-${data.id}-age`} className="block text-sm font-medium text-white">
            Age *
          </label>
          <input
            type="number"
            id={`kids-${data.id}-age`}
            name="age"
            value={data.age}
            onChange={handleChange}
            min="1"
            max="17"
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              hasError('age')
                ? 'border-red-400 bg-red-50/10 focus:border-red-400 focus:ring-red-400/20'
                : 'border-white/20 bg-white/10 focus:border-white/40 focus:ring-white/20'
            } text-white placeholder-white/50 focus:outline-none focus:ring-2`}
            placeholder="Enter child's age"
            required
          />
          {hasError('age') && <p className="text-red-400 text-sm">{getFieldError('age')}</p>}
        </div>
      </div>
    </div>
  );
};

export default KidsFormComponent;
