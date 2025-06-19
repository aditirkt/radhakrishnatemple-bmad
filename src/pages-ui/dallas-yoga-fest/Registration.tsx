'use client';

import React, { useState, useRef, useEffect } from 'react';

import { useUserStore } from './../../zustand/user-store';
import useScheduleData from './scheduleData';
import { termsAndConditions } from './terms-and-conditions';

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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Form state initialized with user data when available
  const [formData, setFormData] = useState({
    firstName: accountDetails?.firstName || '',
    lastName: accountDetails?.lastName || '',
    email: accountDetails?.email || '',
    phone: accountDetails?.phoneNumber || '',
    city: accountDetails?.city || '',
    countryCode: '+1',
    joinWhatsApp: true,
    referralCode: '',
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
        referralCode: '',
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
  const handleSessionChange = (
    value: string,
    checked: boolean,
    e?: React.MouseEvent | React.ChangeEvent<HTMLInputElement>,
  ) => {
    // Prevent default behavior to stop scrolling
    if (e) {
      e.preventDefault();
    }

    if (value === 'all') {
      setSelectedSessions(checked ? ['all'] : []);
    } else {
      setSelectedSessions((prev) => {
        const filtered = prev.filter((v) => v !== 'all');
        return checked ? [...filtered, value] : filtered.filter((v) => v !== value);
      });
    }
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
      promocode: formData.referralCode,
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formattedPhone,
      },
      personalInformation: {
        city: formData.city,
        comment: selectedSessions.includes('all')
          ? 'All DYF Sessions'
          : selectedSessions.length > 0
            ? selectedSessions.map((s) => s.replace(/["']/g, '')).join('; ')
            : '',
      },
      comment: selectedSessions.includes('all')
        ? 'All DYF Sessions'
        : selectedSessions.length > 0
          ? selectedSessions.map((s) => s.replace(/["']/g, '')).join('; ')
          : '',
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
          referralCode: '',
        });
        setSelectedSessions([]);
        // Hide form after successful submission
        if (formRef.current) {
          formRef.current.style.display = 'none';
        }
      } else {
        const error = await response.json();
        const errorMessage: string = error.message || 'Registration failed. Please try again.';
        setFeedback(errorMessage);
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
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
                ? selectedSessions.includes('all')
                  ? 'All Sessions Selected'
                  : `${selectedCount} Session${selectedCount !== 1 ? 's' : ''} Selected`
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
              {selectedSessions.includes('all') ? (
                <div className="flex items-center rounded-full bg-white bg-opacity-20 px-3 py-1 text-sm text-white">
                  <span className="mr-1">All Sessions</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSessionChange('all', false, e);
                    }}
                    className="text-white hover:text-gray-200"
                  >
                    ×
                  </button>
                </div>
              ) : (
                selectedSessions.slice(0, 3).map((session) => (
                  <div
                    key={session}
                    className="flex items-center rounded-full bg-white bg-opacity-20 px-3 py-1 text-sm text-white"
                  >
                    <span className="mr-1 max-w-xs truncate">{session.split('(')[0]}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSessionChange(session, false, e);
                      }}
                      className="text-white hover:text-gray-200"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
              {!selectedSessions.includes('all') && selectedCount > 3 && (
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
                    checked={selectedSessions.includes('all')}
                    onChange={(e) => handleSessionChange('all', e.target.checked, e)}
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
                            onChange={(e) => handleSessionChange(option.value, e.target.checked, e)}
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

  // Modal component for Terms and Conditions
  const TermsModal = () => {
    if (!showTermsModal) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
        <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-800">{termsAndConditions.title}</h2>
            <button
              onClick={() => setShowTermsModal(false)}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div
            className="text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: termsAndConditions.content }}
          />

          {/* Footer */}
          <div className="mt-6 flex justify-end border-t border-gray-200 pt-4">
            <button
              onClick={() => setShowTermsModal(false)}
              className="rounded-lg bg-primaryDark px-6 py-2 text-white hover:bg-opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-b-3xl bg-primary py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center min-h-[80vh] px-6 py-8">
        <h1 className="mb-10 text-center text-5xl font-marcellus font-bold text-white md:text-6xl">Register Now</h1>

        <div className="flex w-full flex-col gap-20 md:flex-row items-center">
          <div className="w-full md:w-1/2">
            <form className="space-y-6" id="registration-form" onSubmit={handleSubmit} ref={formRef}>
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
              {/* Referral Code */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="referralCode" className="font-semibold text-white">
                  Referral Code (Optional)
                </label>
                <input
                  id="referralCode"
                  name="referralCode"
                  value={formData.referralCode}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter Referral Code"
                />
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
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    className="text-primaryDark hover:underline ml-1"
                  >
                    Terms & Conditions
                  </button>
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
                  className="text-green-100 underline"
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

        {/* Terms and Conditions Modal */}
        <TermsModal />
      </div>
    </section>
  );
};

export default RegistrationForm;
