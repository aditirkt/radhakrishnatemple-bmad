import { Calendar, Users, Star, Mic, Clock, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';

const schedule = [
  {
    level: 'Level 1: Foundations (Beginner)',
    icon: Users,
    session: 1,
    dates: 'August 2025 - May 2026',
    days: '1st & 3rd Saturday of the month',
    time: '12:00 to 1:00 PM',
    startDate: 'August 16, 2025',
    color: 'from-primary to-primary/80',
  },
  {
    level: 'Level 1: Foundations (Beginner)',
    icon: Users,
    session: 2,
    dates: 'August 2025 - May 2026',
    days: '2nd & 4th Saturday of the month',
    time: '12:00 to 1:00 PM',
    startDate: 'August 23, 2025',
    color: 'from-primary to-primary/80',
  },
  {
    level: 'Level 2: Emerging Communicators (Intermediate)',
    icon: Star,
    session: 1,
    dates: 'August 2025 - May 2026',
    days: '1st & 3rd Saturday of the month',
    time: '10:30 to 11:30 AM',
    startDate: 'August 16, 2025',
    color: 'from-secondary to-primary',
  },
  {
    level: 'Level 3: Confident Speakers (Advanced)',
    icon: Mic,
    session: 1,
    dates: 'August 2025 - May 2026',
    days: '2nd & 4th Saturday of the month',
    time: '10:30 to 11:30 AM',
    startDate: 'August 23, 2025',
    color: 'from-accent to-primary',
  },
];

export default function ScheduleSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="schedule">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Class Schedule</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">2025-26 Class Breakdown</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Schedule: There are 2 Beginners classes, 1 Intermediate, and 1 Advanced
          </p>
        </motion.div>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
            {schedule.map((item, idx) => (
              <motion.div
                key={item.level + item.session}
                className="group bg-gradient-to-br rounded-3xl p-8 flex flex-col items-start shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden border border-primary/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.04 }}
                style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center bg-primary/20 group-hover:bg-primary transition-colors duration-300 shadow-lg">
                    <item.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300 drop-shadow" />
                  </div>
                  <div>
                    <h3 className="text-xl font-marcellus text-heading group-hover:text-primary transition-colors duration-300">
                      {item.level}
                    </h3>
                    <p className="text-sm text-primary font-satoshi-medium">Session {item.session}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mb-2">
                  <div className="flex items-center gap-2 text-primaryDark font-satoshi-medium">
                    <CalendarDays className="w-4 h-4" />
                    <span>{item.dates}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primaryDark font-satoshi-medium">
                    <Users className="w-4 h-4" />
                    <span>{item.days}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primaryDark font-satoshi-medium">
                    <Clock className="w-4 h-4" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primaryDark font-satoshi-medium">
                    <Calendar className="w-4 h-4" />
                    <span>Start Date: {item.startDate}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-base text-primary font-satoshi-medium bg-primary/10 rounded-lg inline-block px-6 py-3">
              Note: The Fee is non-refundable. Please ensure you enroll in the appropriate class.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
