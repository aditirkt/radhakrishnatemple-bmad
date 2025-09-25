import React from 'react';
import Link from 'next/link';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Clock, MapPin, Users } from 'lucide-react';

const scheduleData = [
  {
    date: 'October 11 (Saturday)',
    time: '10:30 AM',
    title: '24-Hour Akhand Ramayan Paath',
    description: 'Continuous recitation of Ramayan for 24 hours',
    location: 'Main Temple Hall',
    type: 'Special Event',
    pooja: 'Akhand Paath Poornahuti: 10:30 AM (Sunday)',
  },
  {
    date: 'October 17 (Friday)',
    time: '5:30 PM - 7:30 PM',
    title: 'Opening Ceremony & Family Workshop',
    description: 'Diya lighting, fireworks, family workshop with cards and diya painting',
    location: 'Temple Grounds',
    type: 'Opening',
    pooja: 'Govatsa Duadasi Pooja: 6:00 PM',
  },
  {
    date: 'October 18 (Saturday)',
    time: '10:00 AM - 6:00 PM',
    title: 'Online Session & Ram Leela',
    description: 'Online Diwali Special Interactive Session (10 AM), Ram Leela show (5-6 PM), Diwali Mela activities',
    location: 'Online & Temple',
    type: 'Cultural',
    pooja: 'Dhanteras - Mahalakshmi Pooja (Gold Pooja): 6:00 PM',
  },
  {
    date: 'October 19 (Sunday)',
    time: '10:30 AM - 7:30 PM',
    title: 'Diwali Special Satsang & 11,111 Diya Lighting',
    description: 'Diwali Special Satsang (10:30 AM), Open Stage (1 PM), 11,111 Diya Lighting ceremony',
    location: 'Temple Grounds',
    type: 'Special',
    pooja: 'Kali Chaudas/Narak Chaturdashi: 6:00 PM (Mahakali & Hanuman Pooja)',
  },
  {
    date: 'October 20 (Monday) - DIWALI',
    time: '6:00 PM - 7:30 PM',
    title: 'Sita Ram Abhishek & Grand Finale Fireworks',
    description: 'Sita Ram Abhishek with Kirtan (6 PM), Grand Finale Fireworks (7:30 PM)',
    location: 'Main Temple Hall & Grounds',
    type: 'Main Event',
    pooja: 'Diwali Maha Pooja (Lakshmi Pooja): 6:00 PM',
  },
  {
    date: 'October 21 (Tuesday)',
    time: '6:00 PM',
    title: 'Gujarati New Year Celebration',
    description: 'Celebration of Gujarati New Year with traditional festivities',
    location: 'Temple Hall',
    type: 'Cultural',
    pooja: 'Govardhan Pooja: 6:00 PM',
  },
  {
    date: 'October 26 (Saturday)',
    time: '6:00 PM',
    title: 'Govardhan Pooja & Annakut',
    description: 'Special Govardhan Pooja with Annakut - lots of food items lovingly offered to Shree Krishna',
    location: 'Main Temple Hall',
    type: 'Special Event',
    pooja: 'Govardhan Pooja & Annakut: 6:00 PM',
  },
];

export default function Schedule() {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 100,
    });

    // Refresh AOS when component mounts
    AOS.refresh();

    return () => {
      // Clean up if needed
    };
  }, []);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Setup':
        return 'bg-blue-100 text-blue-800';
      case 'Puja':
        return 'bg-gold/20 text-gold';
      case 'Devotional':
        return 'bg-purple-100 text-purple-800';
      case 'Cultural':
        return 'bg-green-100 text-green-800';
      case 'Dinner':
        return 'bg-orange-100 text-orange-800';
      case 'Children':
        return 'bg-pink-100 text-pink-800';
      case 'Celebration':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="schedule" className="bg-white py-16 md:py-24 lg:py-32 relative text-primaryDark">
      <h2 data-aos="fade-up" className="text-center mb-12 text-4xl md:text-5xl font-marcellus text-primary">
        Event Schedule
      </h2>

      <div className="max-w-4xl mx-auto px-4 font-marcellus">
        <div className="space-y-6">
          {scheduleData.map((event, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-primary"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center mb-2 md:mb-0">
                  <Clock className="w-5 h-5 text-primary mr-2" />
                  <span className="text-lg font-satoshi-medium text-primary">{event.time}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-satoshi-medium ${getTypeColor(event.type)}`}>
                  {event.type}
                </span>
              </div>

              <div className="mb-3">
                <h3 className="text-2xl font-marcellus text-heading mb-1">{event.title}</h3>
                <p className="text-sm text-gold font-satoshi-medium">{event.date}</p>
              </div>

              <p className="text-primary-text font-satoshi-regular mb-3">{event.description}</p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="font-satoshi-regular">{event.location}</span>
                </div>
                {event.pooja && (
                  <div className="bg-gold/10 p-3 rounded-lg">
                    <p className="text-sm font-satoshi-medium text-gold">
                      <strong>Pooja:</strong> {event.pooja}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-primary-text font-satoshi-regular mb-6">
            All activities are free and open to the community. No registration required for general attendance.
          </p>
          <Link
            href="#register"
            className="bg-primary text-white uppercase tracking-wider rounded-md px-8 py-3 font-marcellus text-lg transition duration-300 hover:bg-opacity-80"
          >
            Register for Special Activities
          </Link>
        </div>
      </div>
    </section>
  );
}
