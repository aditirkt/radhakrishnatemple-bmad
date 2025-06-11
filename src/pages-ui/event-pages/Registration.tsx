'use client';

import React, { useState, useRef, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { format } from 'date-fns';

interface ScheduleItem {
  Date: string;
  StartTime: string;
  EndTime: string;
  Title: string;
}

interface RegistrationFormProps {
  uuid: string;
  schedule?: ScheduleItem[];
}

// Define an error response type
interface ErrorResponse {
  message?: string;
  [key: string]: unknown;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ uuid, schedule = [] }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    countryCode: '+1',
    joinWhatsApp: true,
    selectedDate: '',
  });
  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Transform schedule data for dropdown
  const dropdownOptions = useMemo(() => {
    console.log('Creating dropdown options from schedule:', schedule);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day

    const options = schedule
      .map((item) => {
        try {
          // Parse the date from the schedule
          const dateObj = new Date(item.Date);
          // Adjust for timezone offset
          const localDate = new Date(dateObj.getTime() + dateObj.getTimezoneOffset() * 60000);
          localDate.setHours(0, 0, 0, 0);

          // Only include future dates
          if (localDate >= today) {
            const formattedDate = format(localDate, 'MMMM d, yyyy');
            const weekday = format(localDate, 'EEEE');
            console.log('Formatted dropdown option:', {
              original: item.Date,
              localDate: localDate.toISOString(),
              formatted: formattedDate,
              weekday,
            });
            return {
              value: formattedDate,
              display: `${weekday}, ${formattedDate}`,
            };
          }
          return null;
        } catch (error) {
          console.error('Error formatting date:', error, 'Date value:', item.Date);
          return null;
        }
      })
      .filter((item): item is { value: string; display: string } => item !== null)
      .sort((a, b) => {
        // Sort dates chronologically
        const dateA = new Date(a.value);
        const dateB = new Date(b.value);
        return dateA.getTime() - dateB.getTime();
      });

    console.log('Final dropdown options:', options);
    return options;
  }, [schedule]);

  console.log('Current form state:', {
    dropdownOptions,
    selectedDate: formData.selectedDate,
    schedule,
  });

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
    setFormData({ ...formData, [name]: finalValue });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    const payload = {
      eventUuid: uuid,
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formattedPhone,
      },
      personalInformation: {
        city: formData.city,
        comment: formData.selectedDate,
      },
      comment: formData.selectedDate,
    };

    try {
      const response = await fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setFeedback('Thank you! Your submission has been received!');
        setShowWhatsAppLink(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: '',
          countryCode: '+1',
          joinWhatsApp: true,
          selectedDate: '',
        });
      } else {
        const errorData = (await response.json()) as ErrorResponse;
        const errorMessage =
          typeof errorData.message === 'string' ? errorData.message : 'Registration failed. Please try again.';
        setFeedback(errorMessage);
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
    }
  };

  return (
    <section className="bg-primary px-8 py-12 rounded-bl-3xl rounded-br-3xl shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-primaryLight md:text-6xl text-marcellus">
          Register Now
        </h2>

        <div className="flex w-full flex-col gap-20 md:flex-row">
          {/* Form Column */}
          <div className="w-full md:w-1/2">
            <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>
              {/* First Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="firstName" className="font-semibold text-white">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter First Name"
                  required
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="lastName" className="font-semibold text-white">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Last Name"
                  required
                />
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="font-semibold text-white">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Email Address"
                  required
                />
              </div>

              {/* City */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="city" className="font-semibold text-white">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter City"
                  required
                />
              </div>

              {/* Date Selection */}
              {schedule && schedule.length > 0 && (
                <div className="flex flex-col space-y-2">
                  <label htmlFor="selectedDate" className="font-semibold text-white">
                    Select Date
                  </label>
                  <select
                    id="selectedDate"
                    name="selectedDate"
                    value={formData.selectedDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    required
                  >
                    <option value="">Select a date</option>
                    {dropdownOptions.map((option, index) => (
                      <option key={index} value={option.value} className="text-black">
                        {option.display}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Country Code & Phone */}
              <div className="flex flex-col space-y-2">
                <div className="flex justify-between">
                  <label htmlFor="countryCode" className="font-semibold text-white">
                    Country Code
                  </label>
                  <label htmlFor="phone" className="font-semibold text-white">
                    Phone Number
                  </label>
                </div>
                <div className="flex space-x-2">
                  <select
                    id="countryCode"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-2/5 rounded-lg border bg-white px-3 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    {countryCodes.map((code) => (
                      <option key={code.code} value={code.code}>
                        {code.code} ({code.label})
                      </option>
                    ))}
                  </select>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-3/5 rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Phone Number"
                    required
                  />
                </div>
              </div>

              {/* Join WhatsApp */}
              <div className="mt-4 flex items-center">
                <input
                  type="checkbox"
                  id="joinWhatsApp"
                  name="joinWhatsApp"
                  checked={formData.joinWhatsApp}
                  onChange={handleChange}
                  className="mr-2 h-5 w-5 cursor-pointer"
                />
                <label htmlFor="joinWhatsApp" className="text-sm text-white cursor-pointer">
                  <strong>Join RKT WhatsApp Inspirations</strong>
                </label>
              </div>
              <div className="mb-4 text-md text-white">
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
                  className="w-full rounded-full bg-primaryDark py-4 text-lg font-semibold text-white transition hover:opacity-90"
                >
                  Submit
                </button>
              </div>
            </form>

            {/* Feedback Message */}
            {feedback && <p className="mt-4 text-center text-xl font-semibold text-green-100">{feedback}</p>}
            {showWhatsAppLink && (
              <div className="mt-2 text-center">
                <a
                  href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-green-100 hover:underline"
                >
                  <FontAwesomeIcon icon={faWhatsapp} size="xl" className="mx-2 text-green-300" />
                  Click here to join WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* Image Column */}
          <div className="hidden md:block md:w-1/2">
            <div className="flex h-full w-full items-center justify-center">
              <img
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-2.JPG`}
                alt="Event Registration"
                className="max-h-full max-w-full rounded-[50px] object-contain shadow-lg"
                width={500}
                height={700}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
