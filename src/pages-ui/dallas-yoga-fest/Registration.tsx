'use client';

import React, { useState, useRef, useEffect } from 'react';

import { useUserStore } from './../../zustand/user-store';
import useScheduleData from './scheduleData';

// Helper to categorize sessions (kept the same)
const categorizeSession = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes('keynote') && t.includes('swami mukundananda')) return "Swamiji's Keynote";
  if (t.includes('yoga')) return 'Yoga';
  if (t.includes('meditation') || t.includes('pranayam') || t.includes('breath')) return 'Meditation & Pranayama';
  if (
    t.includes('health') ||
    t.includes('panel') ||
    t.includes('diabetes') ||
    t.includes('screening') ||
    t.includes('cpr') ||
    t.includes('blood')
  )
    return 'Health Talks & Fair';
  if (t.includes('kid') || t.includes('family')) return 'Kids & Family Programs';
  if (
    t.includes('sound') ||
    t.includes('chanting') ||
    t.includes('dance') ||
    t.includes('contest') ||
    t.includes('ayurveda') ||
    t.includes('satsang') ||
    t.includes('opening')
  )
    return 'Special Events';
  return 'Other';
};

const RegistrationForm = () => {
  const { accountDetails } = useUserStore();
  const schedule = useScheduleData();

  // Flatten all sessions and group by category (more concise implementation)
  const allSessions = schedule.flatMap((day) =>
    day.sessions.map((session) => ({
      ...session,
      day: day.fullName,
    })),
  );

  // Get unique categories and ensure Swamiji's Keynote is first
  const categories = Array.from(new Set(allSessions.map((s) => categorizeSession(s.title))));
  const keynoteIndex = categories.indexOf("Swamiji's Keynote");
  if (keynoteIndex > -1) {
    categories.splice(keynoteIndex, 1);
    categories.unshift("Swamiji's Keynote");
  }

  // Group sessions by category
  const sessionsByCategory: Record<string, { label: string; value: string; id: string }[]> = {};
  categories.forEach((cat) => {
    sessionsByCategory[cat] = allSessions
      .filter((s) => categorizeSession(s.title) === cat)
      .map((s) => ({
        label: `${s.title} (${s.day}, ${s.time})`,
        value: `${s.title} (${s.day}, ${s.time})`,
        id: s.id,
      }));
  });

  // State for selected sessions and form data
  const [selectedSessions, setSelectedSessions] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);

  // Form state initialized with user data when available
  const [formData, setFormData] = useState({
    firstName: accountDetails?.firstName || '',
    lastName: accountDetails?.lastName || '',
    email: accountDetails?.email || '',
    phone: accountDetails?.phoneNumber || '',
    city: accountDetails?.city || '',
    countryCode: '+1',
    joinWhatsApp: true,
  });

  // References
  const formRef = useRef<HTMLFormElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [imageHeight, setImageHeight] = useState<number | undefined>(undefined);

  const countryCodes = [
    { code: '+1', label: 'United States' },
    { code: '+91', label: 'India' },
    { code: '+44', label: 'United Kingdom' },
    { code: '+61', label: 'Australia' },
    { code: '+81', label: 'Japan' },
  ];

  // Effect to update form data when account details change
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

  // Effect to adjust image height to match form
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

  // Effect to handle clicking outside the dropdown
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isDropdownOpen]);

  // Handle session selection
  const handleSessionChange = (value: string, checked: boolean) => {
    setSelectedSessions((prev) => (checked ? [...prev, value] : prev.filter((v) => v !== value)));
  };

  // Handle select all toggle
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    setSelectedSessions(checked ? allSessions.map((s) => `${s.title} (${s.day}, ${s.time})`) : []);
  };

  // Form field handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData({ ...formData, [name]: finalValue });
  };

  // Form submit handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open('https://chat.whatsapp.com/IpDx6sGG9im5vhFbrdrRIY', '_blank');
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    const payload = {
      eventUuid: '6e0fbea1-c151-44d5-b527-63b697bedecf',
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formattedPhone,
        city: formData.city,
        comment: selectedSessions.length
          ? `Selected sessions: ${selectedSessions.map((s) => s.replace(/["']/g, '')).join('; ')}`
          : '',
      },
    };

    console.log('Payload:', payload);
    debugger; // Debug point to inspect selectedSessions and comment formation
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
        setSelectedSessions([]);
        setSelectAll(false);
      } else {
        const error = await response.json();
        const errorMessage: string = error.message || 'Registration failed. Please try again.';
        setFeedback(errorMessage);
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
    }
  };

  const handleKeynoteRegistration = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Scroll to registration section
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });

      // Wait for scroll to complete before selecting the session
      setTimeout(() => {
        const keynoteSession = document.querySelector('input[id="swamiji-keynote"]');
        if (keynoteSession instanceof HTMLInputElement) {
          keynoteSession.click();
        }
      }, 1000);
    }
  };

  // Multi-select dropdown component (simplified)
  const SessionsMultiSelect = () => {
    // Count selected sessions
    const selectedCount = selectedSessions.length;

    return (
      <div className="mb-6">
        <label className="mb-2 block text-lg font-semibold text-white">Select Sessions</label>

        {/* Dropdown Container */}
        <div className="relative w-full" ref={dropdownRef}>
          {/* Dropdown Button */}
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex w-full items-center justify-between rounded-lg bg-white px-4 py-3 text-gray-800 shadow hover:bg-gray-50 focus:outline-none"
          >
            <span className="truncate">
              {selectedCount > 0
                ? `${selectedCount} Session${selectedCount !== 1 ? 's' : ''} Selected`
                : 'Select sessions to attend'}
            </span>
            <svg
              className={`h-5 w-5 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Selected Pills (show below dropdown when closed) */}
          {!isDropdownOpen && selectedCount > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedSessions.slice(0, 3).map((session) => (
                <div
                  key={session}
                  className="flex items-center rounded-full bg-white bg-opacity-20 px-3 py-1 text-sm text-white"
                >
                  <span className="mr-1 max-w-xs truncate">{session.split('(')[0]}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSessionChange(session, false);
                    }}
                    className="text-white hover:text-gray-200"
                  >
                    ×
                  </button>
                </div>
              ))}
              {selectedCount > 3 && (
                <div className="rounded-full bg-white bg-opacity-20 px-3 py-1 text-sm text-white">
                  +{selectedCount - 3} more
                </div>
              )}
            </div>
          )}

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 w-full rounded-lg bg-white shadow-lg">
              {/* Header with Select All */}
              <div className="sticky top-0 border-b border-gray-200 bg-white p-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="selectAllSessions"
                    checked={selectAll}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="h-5 w-5 cursor-pointer rounded border-gray-300 text-primaryDark"
                  />
                  <label
                    htmlFor="selectAllSessions"
                    className="ml-2 cursor-pointer select-none font-medium text-gray-700"
                  >
                    Select All Sessions
                  </label>
                </div>
              </div>

              {/* Session Categories & Options */}
              <div className="max-h-64 overflow-y-auto p-3">
                {categories.map((cat) => (
                  <div key={cat} className="mb-4 last:mb-0">
                    <h3 className="mb-2 font-semibold text-gray-800">{cat}</h3>
                    <div className="ml-2 space-y-2">
                      {sessionsByCategory[cat].map((option) => (
                        <div key={option.id} className="flex items-center">
                          <input
                            type="checkbox"
                            id={option.id}
                            checked={selectedSessions.includes(option.value)}
                            onChange={(e) => handleSessionChange(option.value, e.target.checked)}
                            className="h-5 w-5 cursor-pointer rounded border-gray-300 text-primaryDark"
                          />
                          <label htmlFor={option.id} className="ml-2 cursor-pointer select-none text-sm text-gray-700">
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer with Close button */}
              <div className="sticky bottom-0 border-t border-gray-200 bg-white p-3">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(false)}
                  className="w-full rounded bg-primaryDark py-2 text-sm font-medium text-white hover:bg-opacity-90"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-b-3xl bg-primary py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center font-marcellus justify-center px-6 py-8">
        <h1 className="mb-10 text-center text-5xl font-marcellus font-bold text-white md:text-6xl">Register Now</h1>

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

              {/* Session Selection */}
              <SessionsMultiSelect />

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
                  href="https://chat.whatsapp.com/IpDx6sGG9im5vhFbrdrRIY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-100 hover:underline"
                >
                  Stay Connected – Join the WhatsApp Group for Yoga Sessions & Updates
                </a>
              </div>
            )}
          </div>

          {/* Image Column */}
          <div className="w-full md:w-1/2">
            <div className="flex items-center justify-center ">
              <img
                ref={imageRef}
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/dallas-yoga-fest/registration-image.webp`}
                alt="Event Registration"
                className="rounded-[50px] shadow-lg h-80 md:h-full"
                width={500}
                height={imageHeight}
                style={{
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
