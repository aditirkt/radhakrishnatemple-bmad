'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import qs from 'qs';

import { EventData, Seva } from '@/pages-ui/donation-page/sevas-donations/types';
import { SevaOpportunitiesPaymentHistory } from '@/utils/helpers';
import { api } from '@/pages-ui/donation-page/sevas-donations/api/axios';
import { DatePicker } from '@/components/datepicker/datepicker';
import { RadioGroup } from '@/components/radio-group';
import { Input } from '@/components/input/input';
import { Button } from '@/components/button/button';

type SevasData = {
  uuid: string;
  sevas: Seva[];
  title: string;
  description: string;
};

type PujaRegistrationForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  countryCode: string;
  pujaDate: string;
  location: 'temple' | 'home';
  address: string;
  specialRequests: string;
};

export default function PujaServicesPage() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [selectedSeva, setSelectedSeva] = useState<Seva | null>(null);
  const [registrationForm, setRegistrationForm] = useState<PujaRegistrationForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    countryCode: '+1',
    pujaDate: new Date().toISOString().split('T')[0],
    location: 'temple',
    address: '',
    specialRequests: '',
  });

  const countryCodes = [
    { code: '+1', label: 'United States' },
    { code: '+91', label: 'India' },
    { code: '+44', label: 'United Kingdom' },
    { code: '+61', label: 'Australia' },
    { code: '+81', label: 'Japan' },
  ];

  const locationOptions = [
    { id: 1, text: 'At Temple', value: 'temple' },
    { id: 2, text: 'At Home', value: 'home' },
  ];

  const fetchPaymentHistory = async (ids: number[]): Promise<void> => {
    try {
      const response = await api.post<SevaOpportunitiesPaymentHistory[]>('/seva-opportunities/payment-history', {
        sevaIds: ids,
      });
      setPaymentHistory(response.data);
    } catch (error) {
      console.error('Error fetching payment history:', error);
      setPaymentHistory([]);
    }
  };

  const fetchEvent = async (slug: string): Promise<void> => {
    try {
      const query = {
        filters: {
          EventURLSlug: {
            $eq: slug,
          },
        },
        fields: ['uuid', 'LiveStreams', 'Schedule'],
        populate: {
          LiveStreams: {
            populate: {
              EventSevas: {
                populate: {
                  SponsorsList: '*',
                },
              },
              Schedule: {
                populate: '*',
              },
              SponsorsInfo: {
                populate: '*',
              },
            },
          },
        },
      };
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
      );
      if (!response.ok) {
        throw new Error('Failed to fetch event data');
      }
      const { data } = (await response.json()) as { data: EventData[] };
      if (!data || data.length === 0) {
        throw new Error('No event data found');
      }
      const uuid = data[0]?.attributes.uuid;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream.EventSevas;
      const fetchedTitle = liveStream?.Title ?? 'Puja Services';
      const fetchedDesc = liveStream?.Description ?? 'Sacred puja services for spiritual upliftment';

      await fetchPaymentHistory(sevas.map(({ id }) => id));
      setSevasData({
        uuid,
        sevas,
        title: fetchedTitle,
        description: fetchedDesc,
      });
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching event:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
      setIsLoading(false);
    }
  };

  const handleSevaSelection = (seva: Seva) => {
    setSelectedSeva(seva);
    setShowRegistrationForm(true);
  };

  const handleFormChange = (field: keyof PujaRegistrationForm, value: string) => {
    setRegistrationForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (registrationForm.location === 'home' && !registrationForm.address.trim()) {
      alert('Please enter your home address');
      return;
    }

    // Here you would typically submit the registration form to your API
    // For now, we'll just show a success message
    alert('Registration submitted successfully! We will contact you soon to confirm your puja service.');
    setShowRegistrationForm(false);
    setSelectedSeva(null);
  };

  useEffect(() => {
    if (!sevasData) {
      void fetchEvent('puja-services');
    }
  }, [sevasData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-heading font-satoshi-medium">Loading Puja Services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white50">
        <div className="p-6 max-w-md bg-white50 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Services</h2>
          <p className="text-primaryDark">{error}</p>
          <button
            onClick={() => {
              setIsLoading(true);
              setError(null);
              void fetchEvent('puja-services');
            }}
            className="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary/80 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tracking-widest bg-white50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-gold py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-7xl font-marcellus text-white mb-6 drop-shadow-lg">Puja Services</h1>
            <p className="text-xl md:text-2xl font-satoshi-regular text-white max-w-3xl mx-auto mb-8 drop-shadow-lg">
              Sacred ceremonies and spiritual services for your divine journey
            </p>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full text-lg font-satoshi-medium">
              <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
              Available for Temple & Home Services
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-8 bg-white50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">Available Puja Services</h2>
            <p className="text-lg text-primary-text font-satoshi-regular max-w-2xl mx-auto">
              Choose from our selection of sacred puja services. Each service can be performed at the temple or at your
              home.
            </p>
          </div>

          {sevasData && (
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sevasData.sevas.map((seva) => (
                  <motion.div
                    key={seva.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => handleSevaSelection(seva)}
                  >
                    <div className="p-6">
                      <h3 className="text-xl font-marcellus text-heading mb-3">{seva.Title}</h3>
                      <p className="text-primary-text text-sm mb-4">{seva.Description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-marcellus text-primary">${seva.Price}</span>
                        <Button
                          text="Register"
                          variant="contained"
                          color="primary"
                          size="small"
                          onClick={() => handleSevaSelection(seva)}
                          type="button"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {showRegistrationForm && selectedSeva && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-marcellus text-heading">Register for {selectedSeva.Title}</h3>
                <button
                  onClick={() => setShowRegistrationForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmitRegistration}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">First Name *</label>
                    <Input
                      value={registrationForm.firstName}
                      onChange={(e) => handleFormChange('firstName', e.target.value)}
                      placeholder="Enter first name"
                      required
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">Last Name *</label>
                    <Input
                      value={registrationForm.lastName}
                      onChange={(e) => handleFormChange('lastName', e.target.value)}
                      placeholder="Enter last name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">Email Address *</label>
                    <Input
                      type="email"
                      value={registrationForm.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">Phone Number *</label>
                    <div className="flex gap-2">
                      <select
                        value={registrationForm.countryCode}
                        onChange={(e) => handleFormChange('countryCode', e.target.value)}
                        className="px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        {countryCodes.map((code) => (
                          <option key={code.code} value={code.code}>
                            {code.code}
                          </option>
                        ))}
                      </select>
                      <Input
                        value={registrationForm.phone}
                        onChange={(e) => handleFormChange('phone', e.target.value)}
                        placeholder="Enter phone number"
                        required
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">City *</label>
                    <Input
                      value={registrationForm.city}
                      onChange={(e) => handleFormChange('city', e.target.value)}
                      placeholder="Enter city"
                      required
                    />
                  </div>

                  {/* Puja Date */}
                  <div>
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">Preferred Puja Date *</label>
                    <DatePicker
                      value={registrationForm.pujaDate}
                      onChange={(value) => handleFormChange('pujaDate', value)}
                      min={new Date().toISOString().split('T')[0]}
                      colorScheme="primary"
                    />
                  </div>
                </div>

                {/* Location Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-satoshi-medium text-heading mb-3">Service Location *</label>
                  <div className="flex gap-6">
                    <RadioGroup
                      options={locationOptions}
                      value={registrationForm.location}
                      onChange={(value) => handleFormChange('location', value)}
                    />
                  </div>
                </div>

                {/* Address Field (shown only when home is selected) */}
                {registrationForm.location === 'home' && (
                  <div className="mb-6">
                    <label className="block text-sm font-satoshi-medium text-heading mb-2">Home Address *</label>
                    <textarea
                      value={registrationForm.address}
                      onChange={(e) => handleFormChange('address', e.target.value)}
                      placeholder="Enter your complete home address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      rows={3}
                      required
                    />
                  </div>
                )}

                {/* Special Requests */}
                <div className="mb-8">
                  <label className="block text-sm font-satoshi-medium text-heading mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={registrationForm.specialRequests}
                    onChange={(e) => handleFormChange('specialRequests', e.target.value)}
                    placeholder="Any special requests or additional information"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={3}
                  />
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 px-8 py-3.5 bg-primary hover:bg-primaryDark text-white font-satoshi-bold text-base rounded-[100px] transition-colors"
                  >
                    Submit Registration
                  </button>
                  <Button
                    text="Cancel"
                    variant="outlined"
                    color="secondary"
                    onClick={() => setShowRegistrationForm(false)}
                    type="button"
                  />
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
