import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_PATH || '';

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
  return (
    <section id="schedule" className="py-24 bg-white50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header - Mobile Only */}
        <motion.div
          className="text-center mb-16 block lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 font-marcellus text-4xl text-heading md:text-5xl">Event Schedule</h2>
          <div className="mx-auto mb-6 h-0.5 w-16 bg-primary"></div>
          <p className="mx-auto max-w-2xl font-satoshi-regular text-lg text-primary-text">
            Join us for a week of spiritual celebration and cultural festivities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side - Schedule Content */}
          <div className="relative z-10">
            {/* Compact Timeline */}
            <div className="space-y-4">
              {scheduleData.map((event, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Timeline Line */}
                  {index < scheduleData.length - 1 && (
                    <div className="absolute left-6 top-16 w-0.5 h-full bg-primaryLight"></div>
                  )}

                  {/* Event Card */}
                  <div className="flex gap-6">
                    {/* Date Badge */}
                    <div className="flex-shrink-0">
                      <div className="flex size-12 items-center justify-center rounded-full bg-primary font-satoshi-bold text-sm text-white">
                        {index + 1}
                      </div>
                    </div>

                    {/* Event Content */}
                    <div className="flex-1 pb-4">
                      {/* Date - Highlighted on top */}
                      <div className="mb-2">
                        <p className="mb-1 font-satoshi-bold text-base text-primary">{event.date}</p>
                        <div className="mb-1 flex items-center gap-2 text-sm text-primary-text">
                          <Clock className="w-4 h-4" />
                          <span className="font-satoshi-medium">{event.time}</span>
                        </div>
                      </div>

                      {/* Title - Prominent */}
                      <h3 className="mb-2 font-marcellus text-xl text-heading">{event.title}</h3>

                      {/* Description */}
                      <p className="mb-2 font-satoshi-regular text-sm leading-relaxed text-primary-text">
                        {event.description}
                      </p>

                      {/* Pooja Information */}
                      {event.pooja && (
                        <div className="rounded-r-lg border-l-3 border-primary bg-primaryLight/20 p-3">
                          <p className="font-satoshi-medium text-sm text-primary">
                            <span className="font-semibold">Pooja:</span> {event.pooja}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side - Big Vertical Image with Horizontal Text show only on desktop */}
          <div className="relative lg:block hidden">
            {/* Header on Right - Extreme Top */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 font-marcellus text-4xl text-heading md:text-6xl">Event Schedule</h2>
              <div className="mb-6 h-0.5 w-16 bg-primary"></div>
              <p className="font-satoshi-regular text-lg text-primary-text">
                Join us for a week of spiritual celebration and cultural festivities
              </p>
            </motion.div>

            {/* Image Container */}
            <div className="h-[800px] overflow-hidden">
              {/* Horizontal Moving Text - Marquee */}
              <div className="absolute inset-0 flex items-center justify-center z-10 overflow-hidden">
                <motion.div
                  className="flex whitespace-nowrap"
                  animate={{ x: [0, -1000] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <h1 className="text-[180px] font-marcellus text-primaryLight select-none leading-none mr-32">
                    SCHEDULE SCHEDULE SCHEDULE SCHEDULE SCHEDULE SCHEDULE
                  </h1>
                </motion.div>
              </div>

              {/* Vertical Image */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-20"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src={`${IMAGE_BASE_PATH}/diwali/schedule-vertical.png`}
                  alt="Diwali Schedule Visual"
                  className="h-full w-auto object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* Additional Horizontal Text Layer - Marquee */}
              <div className="absolute inset-0 flex items-center justify-center z-10 overflow-hidden">
                <motion.div
                  className="flex whitespace-nowrap"
                  animate={{ x: [1000, 0] }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                >
                  <h1 className="text-[120px] font-marcellus text-primaryLight select-none leading-none mr-24 opacity-30">
                    DIWALI DIWALI DIWALI DIWALI DIWALI DIWALI DIWALI
                  </h1>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
