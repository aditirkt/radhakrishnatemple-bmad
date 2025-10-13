import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const scheduleData = [
  {
    date: 'October 11 (Saturday)',
    time: '10:30 AM',
    title: '24 Hour Akhand Ramayan',
    description: 'Continuous recitation of Ramayan for 24 hours',
    location: 'Main Temple Hall',
    type: 'Special Event',
  },

  {
    date: 'October 17 (Friday) - Diwali Program Starts',
    time: '5:00 PM - 8:15 PM',
    title: 'Family Workshop & Govatsa Duadasi Pooja',
    description:
      '• Diwali Special Family Workshop - Session 1 at 5:00 PM\n• Govatsa Duadasi Pooja (Cow mata pooja) at 6:00 PM\n• Diwali Special Family Workshop - Session 2 at 6:15 PM\n• 7:00 PM: Family fireworks (City-approved Sparklers available at RKT)\n• 7:30 to 8:15 PM: Interactive Activity and Firework Display\n• 8:15 PM: Family fireworks (City-approved Sparklers available at RKT)\n• No outside (non-city-approved) fireworks',
    location: 'Temple Grounds & Main Temple Hall',
    type: 'Workshop & Pooja',
    pooja: 'Govatsa Duadasi Pooja (Cow mata pooja)',
  },
  {
    date: 'October 18 (Saturday)',
    time: '10:00 AM - 9:00 PM',
    title: 'Diwali Mela & Dhanteras Celebration',
    description:
      '• Online Interactive Session at 10:00 AM\n• 4:30 to 7:30 PM - Diwali Mela (Face painting, mehndi, kids tattoo, games, rangoli, balloons)\n• Ram Leela Show at 5:00 PM\n• Dhanteras - Mahalakshmi Pooja/Gold Pooja at 6:00 PM\n• 7:00 PM - Aarti\n• 7:15 PM - Archana\n• Cultural Program/Dances & Leela at 7:30 PM\n• Fireworks Display with Sparklers for Kids at 8:00 PM',
    location: 'Online & Temple Grounds & Main Temple Hall',
    type: 'Cultural & Main Event',
    pooja: 'Dhanteras - Mahalakshmi Pooja/Gold Pooja',
  },
  {
    date: 'October 19 (Sunday)',
    time: '10:30 AM - 8:15 PM onward',
    title: 'Diwali Special Satsang & 11,111 Diya Lighting',
    description:
      '• Diwali Special Satsang at 10:30 AM\n• Open Stage at 2:00 PM\n• 4:30 to 7:30 PM - Diwali Mela (Face painting, mehndi, kids tattoo, games, rangoli, balloons)\n• 11,111 Diya Lighting with Kali Chaudas/Narak Chaturdashi/Roop Chaturdashi\n• Mahakali & Hanumanji Pooja\n• Hanuman Chalisa Chantings at 5:30 PM\n• 8:15 PM: Firework Display followed by Family fireworks',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Spiritual & Special Event',
    pooja: 'Mahakali & Hanumanji Pooja',
  },
  {
    date: 'October 20 (Monday) - DIWALI',
    time: '6:00 PM - 9:00 PM',
    title: 'Sita Ram Abhishek & Diwali Maha Pooja',
    description:
      '• Sita Ram Abhishek with Kirtans and dressed up characters at 6:00 PM\n• Diwali Maha Pooja (Lakshmi Pooja/Chopda Poojan) at 6:30 PM\n• Cultural Program & Grand Finale Fireworks with Sparklers for Kids at 7:30 PM',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Main Event',
    pooja: 'Sita Ram Abhishek with Kirtans, Diwali Maha Pooja (Lakshmi Pooja/Chopda Poojan)',
  },
  {
    date: 'October 21 (Tuesday)',
    time: '6:00 PM',
    title: 'Govardhan Pooja & Gujarati New Year',
    description: '• Celebration of Govardhan Pooja and Gujarati New Year at 6:00 PM',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Cultural',
    pooja: 'Govardhan Pooja',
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
                      <div className="mb-2 font-satoshi-regular text-sm leading-relaxed text-primary-text">
                        {event.description.split('\n').map((line, lineIndex) => (
                          <p key={lineIndex} className={lineIndex > 0 ? 'mt-1' : ''}>
                            {line}
                          </p>
                        ))}
                      </div>

                      {/* Pooja Information */}
                      {event.pooja && (
                        <div className="rounded-r-lg border-l-3 border-primary bg-primaryLight/20 p-3">
                          <p className="font-satoshi-medium text-sm text-primary">
                            <span className="font-semibold">Pooja:</span> {event.pooja}
                          </p>
                        </div>
                      )}

                      {/* Sign-up Button for Family Workshop */}
                      {index === 1 && (
                        <a
                          href="https://docs.google.com/forms/d/e/1FAIpQLSdv3FheFTGlBsKsBRqa2cXDI4-KX1Z5z9yvBESnGT0FTxA19Q/viewform"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-satoshi-bold text-sm text-white transition-all duration-300 hover:bg-primaryDark hover:shadow-lg"
                        >
                          <span>Sign Up for Pushpak Viman Workshop</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side - Big Vertical Image with Horizontal Text show only on desktop */}
          <div className="relative lg:flex lg:flex-col hidden">
            {/* Header on Right - Top */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="mb-4 font-marcellus text-4xl text-heading md:text-6xl">Event Schedule</h2>
              <div className="mb-6 h-0.5 w-16 bg-primary"></div>
              <p className="font-satoshi-regular text-lg text-primary-text">
                Join us for a week of spiritual celebration and cultural festivities
              </p>
            </motion.div>

            {/* Image Container - Below Heading */}
            <div className="h-[600px] overflow-hidden relative mt-36 flex-shrink-0">
              {/* Horizontal Moving Text - Marquee */}
              <div className="absolute inset-0 flex items-center justify-center z-10 overflow-hidden">
                <motion.div
                  className="flex whitespace-nowrap"
                  animate={{ x: [0, -1000] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <h1 className="text-[180px] font-marcellus text-primaryDark opacity-30 select-none leading-none mr-32">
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
                  <h1 className="text-[120px] font-marcellus text-primaryLight select-none leading-none mr-24">
                    DIWALI DIWALI DIWALI DIWALI DIWALI DIWALI DIWALI
                  </h1>
                </motion.div>
              </div>
            </div>

            {/* Safety Notice - Bottom of right column */}
            <motion.div
              className="mt-auto pt-12 px-6 pb-6 bg-red-50 border-l-4 border-red-500 rounded-r-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start">
                <div className="text-2xl mr-3">🚫</div>
                <div>
                  <h4 className="font-satoshi-bold text-lg text-red-800 mb-2">No Outside Fireworks Allowed</h4>
                  <p className="font-satoshi-regular text-red-700 leading-relaxed">
                    For everyone&apos;s safety, only authorized fireworks are permitted during the show. Thank you for
                    your cooperation.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Safety Notice - Mobile Only */}
        <motion.div
          className="mt-16 p-6 bg-red-50 border-l-4 border-red-500 rounded-r-lg lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-start">
            <div className="text-2xl mr-3">🚫</div>
            <div>
              <h4 className="font-satoshi-bold text-lg text-red-800 mb-2">No Outside Fireworks Allowed</h4>
              <p className="font-satoshi-regular text-red-700 leading-relaxed">
                For everyone&apos;s safety, only authorized fireworks are permitted during the show. Thank you for your
                cooperation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
