import React from 'react';

import { KidsForm, ValidationErrors } from '../types';

interface KidsFormProps {
  data: KidsForm;
  onChange: (id: string, field: string, value: string | number | boolean) => void;
  kidsIndex?: number;
  errors?: ValidationErrors;
  isFamilyPass?: boolean;
}

const KidsFormComponent: React.FC<KidsFormProps> = ({
  data,
  onChange,
  kidsIndex = 0,
  errors,
  isFamilyPass = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    let finalValue: string | number | boolean;

    if (type === 'checkbox') {
      finalValue = checked;
    } else if (type === 'number') {
      finalValue = parseInt(value) || 0;
    } else {
      finalValue = value;
    }

    onChange(data.id, name, finalValue);
  };
  //add comment
  const handleNotApplicableChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    onChange(data.id, 'isNotApplicable', isChecked);

    if (isChecked) {
      // Set firstName and lastName to "NA" when Not Applicable is checked
      onChange(data.id, 'firstName', 'NA');
      onChange(data.id, 'lastName', 'NA');
    } else {
      // Clear the fields when unchecked
      onChange(data.id, 'firstName', '');
      onChange(data.id, 'lastName', '');
    }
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
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Kids Form {kidsIndex + 1}</h3>
        {/* Show Not Applicable checkbox only for second kid form in family pass */}
        {isFamilyPass && kidsIndex === 1 && (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id={`kids-${data.id}-notApplicable`}
              name="isNotApplicable"
              checked={data.isNotApplicable || false}
              onChange={handleNotApplicableChange}
              className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500 focus:ring-2"
            />
            <label htmlFor={`kids-${data.id}-notApplicable`} className="text-sm font-medium text-white">
              Not Applicable
            </label>
          </div>
        )}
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
            disabled={data.isNotApplicable}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              data.isNotApplicable
                ? 'border-white/10 bg-white/5 text-white/50 cursor-not-allowed'
                : hasError('firstName')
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
            disabled={data.isNotApplicable}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              data.isNotApplicable
                ? 'border-white/10 bg-white/5 text-white/50 cursor-not-allowed'
                : hasError('lastName')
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
            min="3"
            max="10"
            disabled={data.isNotApplicable}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              data.isNotApplicable
                ? 'border-white/10 bg-white/5 text-white/50 cursor-not-allowed'
                : hasError('age')
                  ? 'border-red-400 bg-red-50/10 focus:border-red-400 focus:ring-red-400/20'
                  : 'border-white/20 bg-white/10 focus:border-white/40 focus:ring-white/20'
            } text-white placeholder-white/50 focus:outline-none focus:ring-2`}
            placeholder="Enter child's age (3-10)"
            required
          />
          {hasError('age') && <p className="text-red-400 text-sm">{getFieldError('age')}</p>}
        </div>
      </div>
    </div>
  );
};

export default KidsFormComponent;
