'use client';

import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

interface ScheduleItem {
  Date: string;
  StartTime: string;
  EndTime: string;
  Title: string;
}

interface RegistrationFormProps {
  uuid?: string;
  schedule?: ScheduleItem[];
}

interface ErrorResponse {
  message?: string;
  [key: string]: unknown;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ uuid = 'e26b8a1e-1cf5-4694-b0d1-409b45ced656' }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    countryCode: '+1',
    joinWhatsApp: true,
    selectedEvents: [] as string[],
  });
  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Event schedule items
  const eventScheduleItems = [
    {
      id: 'fancy-dress-aug14',
      date: 'Friday, Aug 14',
      time: '5:30 PM - 8:00 PM',
      title: 'Fancy Dress Competition, Kids Kirtans, Jhankis & Games',
    },
    {
      id: 'kids-workshop-aug15',
      date: 'Saturday, Aug 15',
      time: '6:00 PM - 8:00 PM',
      title: 'Kids Workshop, Krishna Leela Cultural Program, Bhajan Sandhya, Jhankis & Games, Food for Sale',
    },
    {
      id: 'krishna-abhishek-aug16',
      date: 'Sunday, Aug 16',
      time: '10:00 AM - 11:00 AM',
      title: 'Krishna Abhishek',
    },
    {
      id: 'open-stage-aug16',
      date: 'Sunday, Aug 16',
      time: '2:00 PM - 5:00 PM',
      title: 'Open Stage Performance',
    },
    {
      id: 'kirtans-bhakti-aug16',
      date: 'Sunday, Aug 16',
      time: '7:00 PM - midnight',
      title:
        'Kirtans & Bhakti Beats, Aarti & Jhoolan, Midnight Celebration with Cake Cutting, Abhishek, Archana, Cultural Programs & Leelas',
    },
    {
      id: 'cultural-program-aug17',
      date: 'Monday, Aug 17',
      time: '10:30 AM - 8:10 PM',
      title: 'Cultural Program, Flash Mob, Bhakti Beats, Dahi Handi & Winner Announcements',
    },
    {
      id: 'satsang-aug17',
      date: 'Monday, Aug 17',
      time: '10:30 AM - 12:30 PM',
      title: 'Satsang with Swamiji',
    },
  ];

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

  const handleEventSelection = (eventId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      selectedEvents: checked ? [...prev.selectedEvents, eventId] : prev.selectedEvents.filter((id) => id !== eventId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    // Get selected event details
    const selectedEventDetails = formData.selectedEvents
      .map((eventId) => {
        const event = eventScheduleItems.find((item) => item.id === eventId);
        return event ? `${event.title} on ${event.date} • ${event.time}` : eventId;
      })
      .join('; ');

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
        comment: '',
      },
      comment: selectedEventDetails ? `Selected Events: ${selectedEventDetails}` : '',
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
        setIsSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: '',
          countryCode: '+1',
          joinWhatsApp: true,
          selectedEvents: [],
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
    <section className="bg-primary px-4 py-8 md:px-6 md:py-12" id="registration">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="mb-6 md:mb-10 text-center text-3xl md:text-5xl font-marcellus font-bold text-white lg:text-6xl">
            Register Now
          </h2>
          <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-base">
            Join us for the most divine celebration of Lord Krishna&apos;s birth. Experience the magic of Janmashtami
            with our community.
          </p>
        </div>

        {/* Form and Image Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Form Container */}
          <div className="flex flex-col">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} ref={formRef} className="space-y-6 flex-1">
                {/* Personal Information - 2 Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-white mb-2">
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                        placeholder="Enter first name"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                        placeholder="Enter email address"
                        required
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">Phone Number *</label>
                      <div className="flex gap-2">
                        <select
                          id="countryCode"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-20 px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                          required
                        >
                          {countryCodes.map((code) => (
                            <option key={code.code} value={code.code}>
                              {code.code}
                            </option>
                          ))}
                        </select>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-white mb-2">
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                        placeholder="Enter last name"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-sm font-semibold text-white mb-2">
                        City *
                      </label>
                      <input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryDark focus:border-primaryDark text-gray-900"
                        placeholder="Enter city"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Event Selection */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-white">
                      Select Events to Attend{' '}
                      <span className="text-gray-200 font-medium text-xs">
                        ({formData.selectedEvents.length} selected)
                      </span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {eventScheduleItems.map((event) => (
                      <div
                        key={event.id}
                        className={`relative transition-all duration-200 cursor-pointer p-3 rounded-lg border border-gray-200 hover:border-gray-300 ${
                          formData.selectedEvents.includes(event.id) ? 'bg-white/10 border-white/30' : 'bg-white/5'
                        }`}
                        onClick={() => handleEventSelection(event.id, !formData.selectedEvents.includes(event.id))}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="relative">
                            <input
                              type="checkbox"
                              id={event.id}
                              checked={formData.selectedEvents.includes(event.id)}
                              onChange={(e) => handleEventSelection(event.id, e.target.checked)}
                              className="sr-only"
                            />
                            <div
                              className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200 ${
                                formData.selectedEvents.includes(event.id)
                                  ? 'bg-primaryDark border-primaryDark text-white'
                                  : 'border-gray-300'
                              }`}
                            >
                              {formData.selectedEvents.includes(event.id) && (
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              )}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-primaryDark leading-tight">{event.title}</div>
                            <div className="text-xs text-gray-200 mt-1">
                              {event.date} • {event.time}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp Checkbox */}
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 border border-gray-200">
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="joinWhatsApp"
                      name="joinWhatsApp"
                      checked={formData.joinWhatsApp}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="joinWhatsApp"
                      className={`flex items-center justify-center w-5 h-5 rounded border-2 cursor-pointer transition-all duration-200 ${
                        formData.joinWhatsApp
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {formData.joinWhatsApp && (
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </label>
                  </div>
                  <div>
                    <label
                      htmlFor="joinWhatsApp"
                      className="text-sm font-medium text-white cursor-pointer flex items-center"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} className="text-green-500 mr-2" />
                      Join RKT WhatsApp Inspirations
                    </label>
                    <p className="text-xs text-gray-200 mt-1">
                      Stay connected with daily spiritual inspirations and temple updates.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="w-full">
                  <button
                    type="submit"
                    className="w-full bg-primaryDark hover:opacity-90 text-white font-semibold py-4 px-6 rounded-full transition-colors duration-200 text-base"
                  >
                    Complete Registration
                  </button>
                </div>

                {/* Terms & Conditions */}
                <div className="text-center pt-2">
                  <p className="text-xs text-gray-200">
                    By registering, you acknowledge the{' '}
                    <a
                      href="https://www.radhakrishnatemple.net/terms-and-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-gray-200 underline"
                    >
                      Terms & Conditions
                    </a>
                  </p>
                </div>
              </form>
            ) : (
              /* Success Message Container */
              <div className="flex flex-col items-center justify-center h-full space-y-6">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-primaryLight rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Success Message */}
                <div className="text-center">
                  <h3 className="text-2xl font-marcellus font-bold text-white mb-4">Registration Successful!</h3>
                  <p className="text-gray-200 text-lg mb-6">{feedback}</p>
                </div>

                {/* WhatsApp Link */}
                {showWhatsAppLink && (
                  <div className="text-center">
                    <a
                      href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-full transition-colors duration-200"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                      <span>Join WhatsApp Group</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Image Container */}
          <div className="hidden lg:flex flex-col items-center justify-center h-full">
            <div className="relative w-full max-w-md flex-1 flex flex-col justify-center">
              <img
                src="/janmashtami/registeration.jpg"
                alt="Krishna Janmashtami Celebration"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-xl font-marcellus font-bold text-white mb-2">Divine Celebrations</h3>
              <p className="text-gray-200 text-sm">
                Experience the spiritual joy and cultural richness of Janmashtami celebrations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
