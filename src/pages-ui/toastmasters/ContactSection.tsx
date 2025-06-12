import { Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ContactSection() {
  return (
    <section className="py-24 bg-white50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">Contact & Location</h2>
          <p className="text-primary-text font-satoshi-regular max-w-xl mx-auto text-lg">
            Have questions or want to visit? Find our location and contact details below.
          </p>
        </motion.div>
        <div className="bg-primaryLight rounded-3xl p-0 shadow-xl flex flex-col md:flex-row gap-0 md:gap-8 overflow-hidden">
          <div className="relative w-full md:w-1/2 h-56 md:h-auto">
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/toastmasters/contact.webp`}
              alt="Radha Krishna Temple Wellness Center"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
          <div className="flex-1 p-8 flex flex-col gap-8 justify-center">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-satoshi-bold text-primary mb-1">Location:</h3>
                <p className="text-primary-text font-satoshi-regular">
                  Wellness Center
                  <br />
                  Radha Krishna Temple Annexe,
                  <br />
                  1292, Bossy Boots Dr
                  <br />
                  Allen, TX 75013
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-satoshi-bold text-primary mb-1">Questions?</h3>
                <p className="text-primary-text font-satoshi-regular">
                  Email at{' '}
                  <a href="mailto:classes@jkyog.org" className="underline hover:text-primary">
                    classes@jkyog.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
