'use client';

import React, { useState, useRef, useEffect } from 'react';

import { useUserStore } from './../../zustand/user-store';

const RegistrationForm = () => {
  const { accountDetails } = useUserStore();
  const [formData, setFormData] = useState({
    firstName: accountDetails.firstName || '',
    lastName: accountDetails.lastName || '',
    email: accountDetails.email || '',
    phone: accountDetails.phoneNumber || '',
    city: accountDetails.city || '',
    countryCode: '+1',
    joinWhatsApp: true,
  });
  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  // const [formHeight, setFormHeight] = useState(0);
  const [imageHeight, setImageHeight] = useState<number | undefined>(undefined);

  const formRef = useRef<HTMLFormElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const countryCodes = [
    { code: '+1', label: 'United States' },
    { code: '+91', label: 'India' },
    { code: '+44', label: 'United Kingdom' },
    { code: '+61', label: 'Australia' },
    { code: '+81', label: 'Japan' },
  ];

  useEffect(() => {
    const updateHeight = () => {
      if (formRef.current) {
        const formHeight = formRef.current.offsetHeight;
        setImageHeight(formHeight);
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    if (accountDetails) {
      setFormData({
        firstName: accountDetails.firstName || '',
        lastName: accountDetails.lastName || '',
        email: accountDetails.email || '',
        phone: accountDetails.phoneNumber || '',
        city: accountDetails.city || '',
        countryCode: '+1',
        joinWhatsApp: true,
      });
    }
  }, [accountDetails]);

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
      eventUuid: 'ce242aab-585f-46e8-ab8d-fde5413c172b',
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formattedPhone,
        city: formData.city,
      },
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
        });
      } else {
        const error = await response.json();
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        setFeedback(error.message || 'Registration failed. Please try again.');
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
    }
  };

  return (
    <section className="rounded-b-3xl bg-primary py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-8">
        <h1 className="mb-10 text-center text-5xl font-bold text-white md:text-6xl">Register Now</h1>

        <div className="flex w-full flex-col gap-20 md:flex-row">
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
                    className="w-2/5 rounded-lg border bg-white p-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    pattern="[0-9]{10}"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-3/5 rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Phone Number"
                    required
                    title="Enter a valid 10-digit phone number"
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
                  className="mr-2"
                />
                <label htmlFor="joinWhatsApp" className="text-sm text-white">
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
                  className="text-green-100 hover:underline"
                >
                  Click here to join WhatsApp
                </a>
              </div>
            )}
          </div>
          {/* Image Column */}
          <div className="w-full md:w-1/2">
            <div className="flex items-center justify-center">
              <img
                ref={imageRef}
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/dallas-yoga-fest/registration-image.webp`}
                alt="Event Registration"
                className="rounded-[50px] shadow-lg"
                width={500}
                height={imageHeight}
                style={{
                  height: imageHeight ? `${imageHeight}px` : 'auto',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
