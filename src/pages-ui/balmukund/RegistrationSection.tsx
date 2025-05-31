import { Gift, Clock, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function RegistrationSection() {
  return (
    <section className="py-16 bg-primaryLight relative overflow-hidden" id="register">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Registration Fee
        </motion.h2>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Registration Content */}
            <motion.div
              className="w-full lg:w-2/3"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white p-6 md:p-8 rounded-[30px] shadow-lg border border-primary/10">
                <div className="space-y-8">
                  {/* Pricing Information */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 bg-primaryLight px-4 py-2 rounded-full mb-4">
                        <Gift className="w-5 h-5 text-primary" />
                        <span className="font-satoshi-medium text-primary-text">Includes Starter Kit</span>
                      </div>
                      <p className="text-4xl font-marcellus text-heading mb-2">$400</p>
                      <p className="text-primary-text font-satoshi-regular">
                        (includes Balmukund bag, folder, pencil pouch, printed material etc.)
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 bg-primaryLight px-4 py-2 rounded-full mb-4">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="font-satoshi-medium text-primary-text">Early Bird Offer</span>
                      </div>
                      <p className="text-3xl font-marcellus text-primary mb-2">$375</p>
                      <p className="text-primary-text font-satoshi-regular">
                        (EARLY BIRD DISCOUNT until June 20th, 2024)
                      </p>
                    </div>
                  </div>

                  {/* Session Registration Links */}
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <h3 className="text-xl font-marcellus text-heading">Choose Your Session</h3>
                      <p className="text-primary-text font-satoshi-regular text-lg">
                        Click on your preferred session time below to register
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <motion.a
                        href="https://www.tickettailor.com/events/balmukund/1693655"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex flex-col items-center justify-center gap-3 bg-primary text-white p-6 rounded-[30px] hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02] shadow-md border-2 border-transparent hover:border-white"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Calendar className="w-8 h-8" />
                        <div className="text-center">
                          <span className="block font-satoshi-bold text-lg mb-1">Saturday Session</span>
                          <span className="text-sm text-white/90">10 AM - 12 Noon</span>
                        </div>
                        <ArrowRight className="w-5 h-5 absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.a>

                      <motion.a
                        href="http://tickettailor.com/events/balmukund/1661553"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex flex-col items-center justify-center gap-3 bg-primary text-white p-6 rounded-[30px] hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02] shadow-md border-2 border-transparent hover:border-white"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Calendar className="w-8 h-8" />
                        <div className="text-center">
                          <span className="block font-satoshi-bold text-lg mb-1">Sunday Session 1</span>
                          <span className="text-sm text-white/90">9 AM - 10:45 AM</span>
                        </div>
                        <ArrowRight className="w-5 h-5 absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.a>

                      <motion.a
                        href="https://app.tickettailor.com/events/balmukund/1661549"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex flex-col items-center justify-center gap-3 bg-primary text-white p-6 rounded-[30px] hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02] shadow-md border-2 border-transparent hover:border-white sm:col-span-2 lg:col-span-1"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Calendar className="w-8 h-8" />
                        <div className="text-center">
                          <span className="block font-satoshi-bold text-lg mb-1">Sunday Session 2</span>
                          <span className="text-sm text-white/90">11 AM - 1 PM</span>
                        </div>
                        <ArrowRight className="w-5 h-5 absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              className="w-full lg:w-1/3 relative h-[400px] lg:h-[600px] rounded-[50px] overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/registration-main.jpg`}
                alt="Bal Mukund Registration"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
