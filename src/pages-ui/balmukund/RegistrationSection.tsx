import { Gift, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function RegistrationSection() {
  return (
    <section className="py-16 bg-white relative overflow-hidden" id="register">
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
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 bg-primaryLight px-4 py-2 rounded-full mb-4">
                      <Gift className="w-5 h-5 text-primary" />
                      <span className="font-satoshi-medium text-primary-text">Includes Starter Kit</span>
                    </div>
                    <p className="text-4xl font-marcellus text-heading mb-2">$400</p>
                    <p className="text-primary-text font-satoshi-regular">
                      (includes Balmukund bag, t-shirt, folder, pencil pouch, printed material etc.)
                    </p>
                  </div>

                  {/* Registration Button */}
                  <div className="text-center">
                    <Link href="/balmukund/registration">
                      <motion.button
                        className="group inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-satoshi-medium hover:bg-primary/90 transition-all duration-300 shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Calendar className="w-6 h-6" />
                        <span className="text-lg">Register Now</span>
                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <div className="w-full lg:w-1/3">
              <motion.div
                className="relative h-[400px] rounded-[50px] overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/registration.jpeg`}
                  alt="Bal Mukund Registration"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
