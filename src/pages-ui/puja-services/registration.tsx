'use client';

import React, { useState } from 'react';

import { DatePicker } from '@/components/datepicker/datepicker';

interface RegistrationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  zipCode: string;
  address1: string;
  address2: string;
  countryCode: string;
  joinWhatsApp: boolean;
  selectedDate: string;
  pujaType: string;
  specialRequests: string;
}

// Constants
const EVENT_UUID = '3a198067-d470-40e9-bb5e-19ecaa0ce277';
const WHATSAPP_JOIN_LINK = 'https://rktdallas.live/JoinWhatsApp/RKTInspirations';
const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/your-whatsapp-link'; // TODO: Update with actual WhatsApp group link

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    zipCode: '',
    address1: '',
    address2: '',
    countryCode: '+1',
    joinWhatsApp: true,
    selectedDate: '',
    pujaType: '',
    specialRequests: '',
  });

  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Puja type options
  const pujaTypes = [
    // Special Poojas
    'Annaprasana',
    'Archana',
    'Archana Special (During Festivals)',
    'Archana - 1008 Nama Archana',
    'Baby Shower',
    'Bhumi Pooja',
    'Car Pooja',
    'Engagement',
    'Ganesh Pooja',
    'Graha Pravesh (only Ganesh & Kalash Poojas)',
    'Graha Pravesh (Vastu Pooja, Havan & Graha Shudhi)',
    'Graha Shanti',
    'Maha Archana',
    'Mundan Ceremony',
    'Naming Ceremony (Namakaran)',
    'Navagraha Pooja',
    'New Born First Visit to Temple',
    'New Business Pooja',
    'Randall Mata Pooja',
    'Sacred Thread Ceremony (Upanayanam)',
    'Satyanarayan Katha Pooja',
    'Shradh Pooja (13th, 14th day)',
    'Special Birthday Pooja',
    'Tarpan',
    'Varshik (yearly) Shradh Pooja',
    'Vidhya Aramba Sanskar (Saraswati Pooja)',
    'Wedding Anniversary Pooja',
    'Wedding Anniversary Special Pooja',
    'Wedding Ceremony (one day)',
    'Wedding Ceremony (two days)',

    // Recurring Poojas
    'Radha Krishna Abhishek',
    'Radha Krishna Sahasranama',
    'Radha Krishna Maha Archana',
    'Radha Krishna Aarti',

    // Abhishek
    'Regular Shivling Rudra Abhishek',
    'Special Shivling Rudra Abhishek',
    'Special Shivling Rudra Abhishek Havan',
    'Special Radha Krishna Abhishek',
    'Special Sita Ram Hanuman Abhishek',

    // Havan
    'Shanti Havan',
    'Gayatri Havan',
    'Ganesh Havan',
    'Lakshminarayan Havan',
    'Chandi (Durga) Havan',
    'Rudra Havan',

    // Nakshatra Pooja
    'Magha Shanti',
    'Jayshta Shanti',
    'Moola Shanti',
    'Hiranya Shraddh Tarpan',
    'Yearly Shraddh',
    'Shraddh Pooja 12th/13th Day - Dwadasha Trayodasha Pind Pooja',

    // Legacy Poojas (keeping some original ones)
    'Satyanarayan Puja',
    'Griha Pravesh Puja',
    'Vastu Puja',
    'Marriage Ceremony',
    'Birthday Puja',
    'Anniversary Puja',
    'Business Puja',
    'Vehicle Pooja',
    'Custom Pooja',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleDateChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedDate: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback('');

    if (formData.joinWhatsApp) {
      window.open(WHATSAPP_JOIN_LINK, '_blank');
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    const payload = {
      eventUuid: EVENT_UUID,
      contactInformation: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email.toLowerCase(),
        phoneNumber: formattedPhone,
      },
      personalInformation: {
        country: 'United States',
        state: formData.state,
        city: formData.city,
        zipCode: formData.zipCode,
      },
      saveForFutureUse: true,
      comment: `Puja Type: ${formData.pujaType}\nPreferred Date: ${formData.selectedDate}\nAddress: ${formData.address1}${formData.address2 ? `, ${formData.address2}` : ''}, ${formData.city}, ${formData.state} ${formData.zipCode}\nSpecial Requests: ${formData.specialRequests || 'None'}`,
    };

    try {
      const response = await fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setFeedback('Thank you! Your puja registration has been submitted successfully!');
        setShowWhatsAppLink(formData.joinWhatsApp);
        setIsSubmitted(true);

        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: '',
          state: '',
          zipCode: '',
          address1: '',
          address2: '',
          countryCode: '+1',
          joinWhatsApp: true,
          selectedDate: '',
          pujaType: '',
          specialRequests: '',
        });
      } else {
        const errorData = await response.json();
        const errorMessage =
          typeof errorData.message === 'string' ? errorData.message : 'Registration failed. Please try again.';
        setFeedback(errorMessage);
      }
    } catch {
      setFeedback('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="bg-primaryDark min-h-screen flex items-center justify-center px-6 py-16" id="register">
        <div className="mx-auto w-full max-w-2xl">
          <div className="bg-gradient-to-br from-white50/20 to-primaryLight/10 backdrop-blur-xl rounded-3xl p-12 border border-primaryLight/30 shadow-2xl text-center space-y-8">
            <div className="text-8xl animate-bounce">✓</div>
            <h2 className="text-4xl font-bold text-white50 md:text-5xl text-marcellus bg-gradient-to-r from-white50 to-primaryLight bg-clip-text text-transparent">
              Registration Successful!
            </h2>
            <p className="text-xl text-primaryLight/90 leading-relaxed">{feedback}</p>
            {showWhatsAppLink && (
              <div className="mt-8">
                <a
                  href={WHATSAPP_GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  Join our WhatsApp group for temple updates and spiritual events
                </a>
              </div>
            )}
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-8 px-8 py-4 bg-gradient-to-r from-white50 to-primaryLight text-primaryDark rounded-2xl hover:from-primaryLight hover:to-white50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold"
            >
              Register Another Puja
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero Banner Section */}
      <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src="https://d11n2py6p6cfxh.cloudfront.net/DSC_08908_d12d19b066.JPG"
          alt="Sacred Temple Atmosphere - Divine Blessings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primaryDark/90 via-primaryDark/60 to-primaryDark/40"></div>
        <div className="absolute inset-0 flex items-end justify-center pb-20">
          <div className="text-center max-w-4xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-marcellus leading-tight">
              Sacred Puja Services
            </h1>
            <p className="text-xl md:text-2xl text-primaryLight/90 max-w-3xl mx-auto leading-relaxed mb-8">
              Experience the divine connection through our sacred rituals and spiritual ceremonies. Book your spiritual
              journey today and receive blessings from the divine.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section className="bg-primaryDark px-6 py-20" id="register">
        <div className="mx-auto w-full max-w-7xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-white50/30 to-primaryLight/30 rounded-full border border-primaryLight/40 mb-8">
              <span className="text-white50 text-sm font-medium">Divine Blessings Await</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-marcellus">
              Puja Registration
            </h1>
            <p className="text-xl text-primaryLight/80 max-w-3xl mx-auto leading-relaxed">
              Experience the divine connection through our sacred puja services. Book your spiritual journey today.
            </p>
          </div>

          <div className="flex w-full flex-col gap-16 lg:flex-row">
            {/* Form Column */}
            <div className="w-full lg:w-1/2">
              <div className="bg-gradient-to-br from-white50/20 to-primaryLight/10 backdrop-blur-xl rounded-3xl p-8 border border-primaryLight/30 shadow-2xl">
                <h3 className="text-2xl font-bold text-white50 mb-8 text-marcellus">Personal Information</h3>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Name Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label htmlFor="firstName" className="block text-sm font-semibold text-primaryLight/90">
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Enter First Name"
                        aria-describedby="firstName-help"
                        required
                      />
                      <div id="firstName-help" className="sr-only">
                        Enter your first name
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="lastName" className="block text-sm font-semibold text-primaryLight/90">
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Enter Last Name"
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label htmlFor="email" className="block text-sm font-semibold text-primaryLight/90">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Enter Email Address"
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="phone" className="block text-sm font-semibold text-primaryLight/90">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Enter Phone Number"
                        aria-describedby="phone-help"
                        required
                      />
                      <div id="phone-help" className="sr-only">
                        Enter your phone number for contact purposes
                      </div>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-white50 border-b border-primaryLight/30 pb-2">
                      Address Details
                    </h4>

                    <div className="space-y-3">
                      <label htmlFor="address1" className="block text-sm font-semibold text-primaryLight/90">
                        Street Address 1 *
                      </label>
                      <input
                        id="address1"
                        name="address1"
                        type="text"
                        value={formData.address1}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Enter Street Address, Apartment, Suite, etc."
                        maxLength={70}
                        required
                      />
                      <div className="text-right text-sm text-primaryLight/50">
                        {formData.address1.length}/70 characters
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="address2" className="block text-sm font-semibold text-primaryLight/90">
                        Street Address 2
                      </label>
                      <input
                        id="address2"
                        name="address2"
                        type="text"
                        value={formData.address2}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        placeholder="Additional address information (optional)"
                        maxLength={50}
                      />
                      <div className="text-right text-sm text-primaryLight/50">
                        {formData.address2.length}/50 characters
                      </div>
                    </div>

                    {/* City, State, ZIP Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-3">
                        <label htmlFor="city" className="block text-sm font-semibold text-primaryLight/90">
                          City *
                        </label>
                        <input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-4 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                          placeholder="City"
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="state" className="block text-sm font-semibold text-primaryLight/90">
                          State *
                        </label>
                        <input
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-4 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                          placeholder="State"
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="zipCode" className="block text-sm font-semibold text-primaryLight/90">
                          ZIP Code *
                        </label>
                        <input
                          id="zipCode"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-4 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                          placeholder="ZIP Code"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Puja Details Section */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-white50 border-b border-primaryLight/30 pb-2">
                      Puja Details
                    </h4>

                    <div className="space-y-3">
                      <label htmlFor="pujaType" className="block text-sm font-semibold text-primaryLight/90">
                        Puja Type *
                      </label>
                      <select
                        id="pujaType"
                        name="pujaType"
                        value={formData.pujaType}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                        required
                      >
                        <option value="" className="text-primaryDark">
                          Select Puja Type
                        </option>
                        {pujaTypes.map((type, index) => (
                          <option key={index} value={type} className="text-primaryDark">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="selectedDate" className="block text-sm font-semibold text-primaryLight/90">
                        Preferred Date *
                      </label>
                      <DatePicker
                        value={formData.selectedDate}
                        onChange={handleDateChange}
                        min={new Date().toISOString().split('T')[0]}
                        required={true}
                        colorScheme="primary"
                      />
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="specialRequests" className="block text-sm font-semibold text-primaryLight/90">
                        Special Requests
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-primaryLight/30 bg-white50/10 backdrop-blur-sm px-6 py-4 text-white placeholder-primaryLight/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                        placeholder="Any special requests or additional information..."
                        rows={4}
                      />
                    </div>
                  </div>

                  {/* WhatsApp Opt-in */}
                  <div className="flex items-center space-x-4 p-4">
                    <input
                      id="joinWhatsApp"
                      name="joinWhatsApp"
                      type="checkbox"
                      checked={formData.joinWhatsApp}
                      onChange={handleChange}
                      className="w-5 h-5 text-primary focus:ring-primary focus:ring-2"
                    />
                    <label htmlFor="joinWhatsApp" className="text-white50/90 text-sm leading-relaxed">
                      Join our WhatsApp group for temple updates and spiritual events
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary to-gold text-white font-bold py-5 px-8 rounded-2xl hover:from-gold hover:to-primary transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
                      </span>
                    ) : (
                      'Submit Registration'
                    )}
                  </button>

                  {/* Feedback Message */}
                  {feedback && (
                    <div
                      className={`p-6 rounded-2xl text-center border ${
                        feedback.includes('successfully')
                          ? 'bg-green-500/20 text-green-100 border-green-500/30'
                          : 'bg-red-500/20 text-red-100 border-red-500/30'
                      }`}
                    >
                      {feedback}
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Information Column */}
            <div className="w-full lg:w-1/2">
              <div className="sticky top-8">
                <div className="bg-gradient-to-br from-white50/20 to-primaryLight/10 backdrop-blur-xl rounded-3xl p-10 border border-primaryLight/30 shadow-2xl">
                  <div className="text-center mb-10">
                    <h3 className="text-3xl font-bold text-white50 mb-4 text-marcellus">Experience Divine Blessings</h3>
                    <p className="text-primaryLight/80 text-lg">
                      Connect with the divine through our sacred puja services
                    </p>
                  </div>

                  <div className="space-y-8 text-primaryLight/90">
                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white50 flex items-center">
                        <span className="w-8 h-8 bg-white50/30 rounded-full flex items-center justify-center mr-3">
                          •
                        </span>
                        The Sacred Temple Experience
                      </h4>
                      <p className="text-sm leading-relaxed pl-11">
                        Every time we visit a temple and have God&apos;s darshan, we feel reinvigorated, and a sense of
                        calm descends on the storm of our thoughts.
                      </p>
                      <p className="text-sm leading-relaxed pl-11">
                        When we gather together with our family and friends to perform a pooja, or offer aarti, flowers,
                        bhog to God, or unite our voices in singing kirtans or bhajans expressing our love and devotion
                        to Him, we feel elated and uplifted.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white50 flex items-center">
                        <span className="w-8 h-8 bg-white50/30 rounded-full flex items-center justify-center mr-3">
                          •
                        </span>
                        Special Occasions & Blessings
                      </h4>
                      <p className="text-sm leading-relaxed pl-11">
                        It is an incredible blessing to be able to visit a place of prayer and receive God&apos;s
                        blessings, particularly on special occasions such as birthdays, anniversaries, starting a new
                        job, or opening a new business, and several such joyous occurrences in life.
                      </p>
                      <p className="text-sm leading-relaxed pl-11">
                        However, our hectic schedules and modern life style, especially in the US, do not permit us to
                        partake in poojas on the days we desire.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl font-semibold text-white50 flex items-center">
                        <span className="w-8 h-8 bg-white50/30 rounded-full flex items-center justify-center mr-3">
                          •
                        </span>
                        Flexible Pooja Options
                      </h4>
                      <p className="text-sm leading-relaxed pl-11">
                        In-Person and virtual poojas are available to allow for tight schedules to accommodate those
                        desiring the pooja.
                      </p>
                    </div>

                    <div className="bg-gradient-to-br from-white50/30 to-primaryLight/30 p-6 rounded-2xl border border-primaryLight/40">
                      <h4 className="text-xl font-semibold mb-4 text-white50 flex items-center">
                        <span className="w-8 h-8 bg-white50/40 rounded-full flex items-center justify-center mr-3">
                          •
                        </span>
                        Online Poojas
                      </h4>
                      <p className="text-sm mb-4 pl-11">
                        Please call us at <span className="font-semibold text-white50">+1 (469) 795-9130</span> for
                        scheduling the Pooja&apos;s.
                      </p>
                      <div className="text-sm space-y-3 pl-11">
                        <div className="flex items-center">
                          <span className="w-6 h-6 bg-white50/40 rounded-full flex items-center justify-center mr-3 text-xs">
                            •
                          </span>
                          <span>
                            <span className="font-semibold">Phone:</span> +1 (469) 795-9130
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className="w-6 h-6 bg-white50/40 rounded-full flex items-center justify-center mr-3 text-xs">
                            •
                          </span>
                          <span>
                            <span className="font-semibold">Address:</span> 1450 North Watters Road, Allen, TX 75013
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className="w-6 h-6 bg-white50/40 rounded-full flex items-center justify-center mr-3 text-xs">
                            •
                          </span>
                          <span>
                            <span className="font-semibold">Available:</span> In-Person & Virtual Poojas
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RegistrationForm;
