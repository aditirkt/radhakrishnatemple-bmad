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
    time: '5:00 PM - 10:00 PM',
    title: 'Diwali Family Celebration',
    description:
      '• 5:00 PM (Session 1) & 6:00 PM (Session 2) – Family Workshop (Pushpak-Making)\n• 6:30 PM: Govatsa Dwadashi Pooja\n• 7:30 PM: Diwali Family Celebration\n  - Family Fireworks\n  - Interactive Fun Activities\n  - Cultural Program\n  - Fireworks Display',
    location: 'Temple Grounds & Main Temple Hall',
    type: 'Workshop & Pooja',
    highlights: 'Family Workshop, Govatsa Dwadashi Pooja & Diwali Family Celebration',
  },
  {
    date: 'October 18 (Saturday)',
    time: '4:00 PM - 10:00 PM',
    title: 'Diwali Mela',
    description:
      '• 10:00 AM: Online Interactive Session\n• 5:00 PM: Ram Leela - Grand Show\n• 6:00 PM: Dhanteras - Mahalakshmi Pooja/Gold Pooja\n• 7:30 PM: Diwali Family Celebration (City-approved Sparklers available at RKT)\n  - Family Fireworks\n  - Interactive Fun Activities\n  - Cultural Program\n  - Fireworks Display',
    location: 'Temple Grounds & Main Temple Hall',
    type: 'Cultural & Main Event',
    highlights:
      'Ram Leela, Diwali Family Celebration, Dhanteras Pooja, & Diwali Carnival Games (Face tattoo, mehndi tattoo, rangoli, & more.)',
  },
  {
    date: 'October 19 (Sunday)',
    time: '4:00 PM - 10:00 PM',
    title: 'Diwali Mela',
    description:
      '• 10:30 AM: Diwali Special Satsang\n• 2:00 PM: Open Stage\n• 6:00 PM: Kids Workshop - Make Clay Hanuman, Learn Hanuman Chalisa, Group Chanting in courtyard\n• 6:00 PM: 11,111 Diyas\n• 6:00 PM: **1008 Hanuman Chalisa Chanting**\n• 7:00 PM: Diwali Family Celebration (City-approved Sparklers available at RKT)\n  - Family Fireworks\n  - Interactive Fun Activities\n  - Sit Ram Procession\n  - Fireworks Display',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Spiritual & Special Event',
    highlights:
      '11,111 Diyas, Diwali Family Celebrations, Kali Chaudas/Narak Chaturdashi, Mahakali & Hanuman Pooja, & 1008 Hanuman Chalisa chants (In person & Online)',
  },
  {
    date: 'October 20 (Monday) - DIWALI',
    time: 'Darshan Open All Day (9:30 AM - 10:00 PM)',
    title: 'Happy Diwali! Sita Ram Abhishek & Diwali Mahapooja',
    description:
      '• 9:30 AM to 1:00 PM: Diwali Special Hourly Archana\n• 6:00 PM: Kids Workshop - Make Rangoli & Diwali Greeting Card\n• 6:00 PM: Sita Ram Abhishek\n• 6:30 PM: Diwali Mahapooja (Lakshmi Pooja/Chopda Poojan)\n• 7:30 PM: Diwali Family Celebration\n  - Family Fireworks\n  - Interactive Fun Activities\n  - Cultural Program\n  - Grand Finale Fireworks',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Main Event',
    highlights: 'Sita Ram Abhishek, Diwali Mahapooja & Diwali Family Celebration',
  },
  {
    date: 'October 21 (Tuesday)',
    time: '6:00 PM - 10:00 PM',
    title: 'Gujarati New Year! Diwali Family Celebration',
    description:
      '• 6:00 PM: Govardhan Pooja & Gujarati New Year Archana\n• 7:00 PM: Gujarati Bhajan Sandhya\n• 8:30 PM: Mahaprasad',
    location: 'Main Temple Hall & Temple Grounds',
    type: 'Cultural',
    highlights: 'Govardhan Pooja & Gujarati Bhajan Sandhya',
  },
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-16 sm:py-20 md:py-24 bg-white50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header - Mobile Only */}
        <motion.div
          className="text-center mb-12 sm:mb-16 block lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-3 sm:mb-4 font-marcellus text-3xl sm:text-4xl md:text-5xl text-heading">Event Schedule</h2>
          <div className="mx-auto mb-4 sm:mb-6 h-0.5 w-12 sm:w-16 bg-primary"></div>
          <p className="mx-auto max-w-2xl font-satoshi-regular text-base sm:text-lg text-primary-text px-2">
            Join us for a week of spiritual celebration and cultural festivities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
          {/* Left Side - Schedule Content */}
          <div className="relative z-10">
            {/* Compact Timeline */}
            <div className="space-y-6 sm:space-y-8">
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
                    <div className="absolute left-4 sm:left-6 top-12 sm:top-16 w-0.5 h-full bg-primaryLight"></div>
                  )}

                  {/* Event Card */}
                  <div className="flex gap-4 sm:gap-6">
                    {/* Date Badge */}
                    <div className="flex-shrink-0">
                      <div className="flex size-8 sm:size-10 md:size-12 items-center justify-center rounded-full bg-primary font-satoshi-bold text-xs sm:text-sm text-white">
                        {index + 1}
                      </div>
                    </div>

                    {/* Event Content */}
                    <div className="flex-1 pb-4">
                      {/* Date - Highlighted on top */}
                      <div className="mb-2">
                        <p className="mb-1 font-satoshi-bold text-sm sm:text-base text-primary">{event.date}</p>
                        <div className="mb-1 flex items-center gap-2 text-xs sm:text-sm text-primary-text">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="font-satoshi-medium">{event.time}</span>
                        </div>
                      </div>

                      {/* Title - Prominent */}
                      <h3 className="mb-2 font-marcellus text-lg sm:text-xl text-heading">{event.title}</h3>

                      {/* Description */}
                      <div className="mb-2 font-satoshi-regular text-xs sm:text-sm leading-relaxed text-primary-text">
                        {event.description.split('\n').map((line, lineIndex) => {
                          // Parse bold syntax **text**
                          const parts = line.split(/(\*\*.*?\*\*)/g);
                          return (
                            <p key={lineIndex} className={lineIndex > 0 ? 'mt-1' : ''}>
                              {parts.map((part, partIndex) => {
                                if (part.startsWith('**') && part.endsWith('**')) {
                                  return (
                                    <strong key={partIndex} className="font-satoshi-bold text-primary">
                                      {part.slice(2, -2)}
                                    </strong>
                                  );
                                }
                                return part;
                              })}
                            </p>
                          );
                        })}
                      </div>

                      {/* Pooja Information */}
                      {event.highlights && (
                        <div className="rounded-r-lg border-l-3 border-primary bg-primaryLight/20 p-2 sm:p-3">
                          <p className="font-satoshi-medium text-xs sm:text-sm text-primary">
                            <span className="font-semibold">Highlights:</span> {event.highlights}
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

            {/* WhatsApp Kids Community Link - Above Safety Notice */}
            <motion.div
              className="mt-auto mb-6 px-6 py-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                </div>
                <h4 className="font-satoshi-bold text-lg text-blue-800">Kids & Family Events</h4>
              </div>
              <p className="font-satoshi-regular text-blue-700 mb-3 leading-relaxed">
                Stay updated about kids events and family activities by joining our WhatsApp community!
              </p>
              <a
                href="https://rktdallas.live/kids-community"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-satoshi-medium transition-all duration-200 hover:scale-105"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
                Join Kids Community
              </a>
            </motion.div>

            {/* Safety Notice - Bottom of right column */}
            <motion.div
              className="px-6 pb-6 bg-red-50 border-l-4 border-red-500 rounded-r-lg"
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

        {/* WhatsApp Kids Community Link - Mobile Only */}
        <motion.div
          className="mt-12 sm:mt-16 p-4 sm:p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
              </svg>
            </div>
            <h4 className="font-satoshi-bold text-base sm:text-lg text-blue-800">Kids & Family Events</h4>
          </div>
          <p className="font-satoshi-regular text-sm sm:text-base text-blue-700 mb-3 leading-relaxed">
            Stay updated about kids events and family activities by joining our WhatsApp community!
          </p>
          <a
            href="https://rktdallas.live/kids-community"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-satoshi-medium text-sm sm:text-base transition-all duration-200 hover:scale-105"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
            </svg>
            Join Kids Community
          </a>
        </motion.div>

        {/* Safety Notice - Mobile Only */}
        <motion.div
          className="mt-4 sm:mt-6 p-4 sm:p-6 bg-red-50 border-l-4 border-red-500 rounded-r-lg lg:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-start">
            <div className="text-xl sm:text-2xl mr-3">🚫</div>
            <div>
              <h4 className="font-satoshi-bold text-base sm:text-lg text-red-800 mb-2">
                No Outside (non-city-approved) Fireworks Allowed
              </h4>
              <p className="font-satoshi-regular text-sm sm:text-base text-red-700 leading-relaxed">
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
