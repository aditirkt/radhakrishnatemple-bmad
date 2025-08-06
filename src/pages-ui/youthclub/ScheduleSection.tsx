import { Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ScheduleSection() {
  return (
    <section className="py-20 bg-primaryLight">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">Schedule</h2>
          <p className="text-lg text-primary-text font-satoshi-regular max-w-2xl mx-auto">
            Join our weekend classes designed for youth development and growth
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Class Schedule */}
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-marcellus text-heading">Class Times</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-satoshi-medium text-primary-text uppercase tracking-wide">
                    Saturday
                  </span>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-satoshi-medium">
                    Afternoon
                  </span>
                </div>
                <p className="text-2xl font-satoshi-bold text-heading">2:30 PM – 4:00 PM</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-satoshi-medium text-primary-text uppercase tracking-wide">Sunday</span>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-satoshi-medium">
                    Morning
                  </span>
                </div>
                <p className="text-2xl font-satoshi-bold text-heading">10:30 AM – 12:00 PM</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-satoshi-medium text-blue-700 uppercase tracking-wide">Friday</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-satoshi-medium">
                    Coming Soon
                  </span>
                </div>
                <p className="text-lg font-satoshi-bold text-blue-800 mb-2">6:30 PM – 8:00 PM</p>
                <p className="text-sm text-blue-700 font-satoshi-medium mb-3">
                  We&apos;re exploring a new Friday batch. This is not formal enrollment—simply an expression of
                  interest.
                </p>
                <a
                  href="https://forms.gle/gTfVkpDxXJzeNGFM6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-satoshi-medium text-blue-600 hover:text-blue-800 transition-colors"
                >
                  Express Interest →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Program Details */}
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-marcellus text-heading">Program Details</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-satoshi-bold text-heading mb-2">Duration</h4>
                <p className="text-primary-text font-satoshi-medium">1 hour 30 minutes per session</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-satoshi-bold text-heading mb-2">Schedule</h4>
                <p className="text-primary-text font-satoshi-medium">Weekly classes (except AISD long weekends)</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-satoshi-bold text-heading mb-2">Academic Year</h4>
                <p className="text-primary-text font-satoshi-medium">Fall to Spring semester</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
