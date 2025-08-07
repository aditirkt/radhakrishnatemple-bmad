import { Calendar, ArrowRight, Users, Clock, Star, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegistrationSection() {
  return (
    <section
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden"
      id="register"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-gold/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-gold/10 px-6 py-3 rounded-full mb-6 border border-primary/20">
            <Star className="w-4 h-4 text-primary" />
            <span className="font-satoshi-medium text-primary text-sm tracking-wide">REGISTRATION NOW OPEN</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-heading mb-6 leading-tight">
            Join the
            <span className="block bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
              Youth Club
            </span>
          </h2>
          <p className="text-xl text-primary-text/80 font-satoshi-regular max-w-2xl mx-auto leading-relaxed">
            Embark on a transformative journey of holistic development with our comprehensive youth program
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Main Registration Card */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-[40px] shadow-xl border border-white/50 relative overflow-hidden">
                {/* Card background pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-gold/5 opacity-50"></div>
                <div className="relative z-10">
                  {/* Program Badge */}
                  <div className="flex items-center justify-center mb-8">
                    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-gold px-6 py-3 rounded-full shadow-lg">
                      <Users className="w-5 h-5 text-white" />
                      <span className="font-satoshi-bold text-white text-sm tracking-wide">AGES 13+</span>
                    </div>
                  </div>

                  {/* Program Title */}
                  <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-marcellus text-heading mb-3">RKT Youth Club</h3>
                    <p className="text-lg text-primary-text/70 font-satoshi-regular">
                      Holistic Youth Development Program
                    </p>
                  </div>

                  {/* Batch Selection */}
                  <div className="space-y-8">
                    <div className="text-center">
                      <h4 className="text-2xl font-marcellus text-heading mb-3">Choose Your Preferred Batch</h4>
                      <p className="text-primary-text/70 font-satoshi-regular">
                        Select the time that works best for your schedule
                      </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Saturday Batch */}
                      <motion.a
                        href="https://forms.zohopublic.com/RKT_JKYog/form/RKTYouthClub20252026SaturdayBatch/formperma/tivfhRdlZ3v7979kNVn2wkRhp_lbaDpPzEFeY_Yx27k"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block bg-primary text-white p-6 rounded-[20px] shadow-md hover:shadow-lg transition-all duration-300 border border-primary/20 hover:bg-primary/90"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-6 h-6" />
                            <span className="font-satoshi-bold text-lg">Saturday Batch</span>
                          </div>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/90 font-satoshi-medium">2:30 PM - 4:00 PM</p>
                          <div className="flex items-center gap-2 text-sm text-white/80">
                            <CheckCircle className="w-4 h-4" />
                            <span>Madhan Thirukonda</span>
                          </div>
                        </div>
                      </motion.a>

                      {/* Sunday Batch */}
                      <motion.a
                        href="https://forms.zohopublic.com/RKT_JKYog/form/RKTYouthClub20252026TEST/formperma/wFv_EOD2RHIY3unkZNCh7FzA88Ebk4LfN_OF_0dLMFY"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block bg-gold text-white p-6 rounded-[20px] shadow-md hover:shadow-lg transition-all duration-300 border border-gold/20 hover:bg-gold/90"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-6 h-6" />
                            <span className="font-satoshi-bold text-lg">Sunday Batch</span>
                          </div>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/90 font-satoshi-medium">10:30 AM - 12:00 PM</p>
                          <div className="flex items-center gap-2 text-sm text-white/80">
                            <CheckCircle className="w-4 h-4" />
                            <span>Ajay Arora</span>
                          </div>
                        </div>
                      </motion.a>
                    </div>
                  </div>

                  {/* Express Interest Form */}
                  <motion.div
                    className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-6 rounded-[25px] border border-blue-200/50"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <h5 className="font-satoshi-bold text-heading mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Friday Batch - Coming Soon
                    </h5>
                    <p className="text-sm text-primary-text/80 mb-4">
                      We&apos;re exploring a new Friday batch (6:30 PM - 8:00 PM). This is not formal enrollment—simply
                      an expression of interest.
                    </p>
                    <a
                      href="https://forms.gle/gTfVkpDxXJzeNGFM6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-satoshi-medium text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Express Interest →
                    </a>
                  </motion.div>

                  {/* Important Information */}
                  <motion.div
                    className="mt-8 bg-gradient-to-r from-slate-50 to-blue-50/50 p-6 rounded-[25px] border border-slate-200/50"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h5 className="font-satoshi-bold text-heading mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Important Information
                    </h5>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm text-primary-text/80">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>First-come, first-served registration</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>Same curriculum across both batches</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>August 2025 - May 2026 program</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>Limited transfers between batches</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Side Information Panel */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* Program Highlights */}
              <div className="bg-gradient-to-br from-primary/5 to-gold/5 p-8 rounded-[30px] border border-primary/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="text-xl font-marcellus text-heading">Program Highlights</h4>
                </div>
                <div className="space-y-4">
                  {[
                    '4 Pillars for Holistic Development',
                    'Wisdom from Swami Mukundananda Ji',
                    'Expert Speakers & Mentors',
                    'Capstone Project',
                    'Community Service Opportunities',
                    'Special Workshops & Events',
                  ].map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-primary to-gold rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-primary-text/80 font-satoshi-regular">{highlight}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Instructor Profiles */}
              <div className="bg-white/60 backdrop-blur-sm p-8 rounded-[30px] border border-white/50 shadow-lg">
                <h4 className="text-xl font-marcellus text-heading mb-6">Meet Your Instructors</h4>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-4 rounded-[20px] border border-primary/20">
                    <p className="font-satoshi-medium text-primary-text text-sm mb-1">Saturday 2:30-4:00 PM</p>
                    <p className="font-satoshi-bold text-primary text-lg">Madhan Thirukonda</p>
                  </div>
                  <div className="bg-gradient-to-r from-gold/5 to-gold/10 p-4 rounded-[20px] border border-gold/20">
                    <p className="font-satoshi-medium text-primary-text text-sm mb-1">Sunday 10:30-12:00 PM</p>
                    <p className="font-satoshi-bold text-gold text-lg">Ajay Arora</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
