import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Star, Mic } from 'lucide-react';

const registrationLinks = [
  {
    label: 'Foundations A',
    url: 'https://zfrmz.com/rw4D5iOLUKfDpoZuFS8e',
    info: {
      level: 'Level 1: Foundations (Beginner)',
      icon: Users,
    },
  },
  {
    label: 'Foundations B',
    url: 'https://zfrmz.com/bMTYIK1zjPJ9nlw6vIey',
    info: {
      level: 'Level 1: Foundations (Beginner)',
      icon: Users,
    },
  },
  {
    label: 'Intermediate',
    url: 'https://zfrmz.com/EjvOJWYNBKizvMSub43x',
    info: {
      level: 'Level 2: Emerging Communicators (Intermediate)',
      icon: Star,
    },
  },
  {
    label: 'Advanced',
    url: 'https://zfrmz.com/2fkPg1I3y5LZP60JiQDN',
    info: {
      level: 'Level 3: Confident Speakers (Advanced)',
      icon: Mic,
    },
  },
];

export default function RegistrationSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">
            Register for RKT Toastmasters Junior Gavel Club
          </h2>
          <p className="text-primary-text font-satoshi-regular max-w-xl mx-auto text-lg mb-8">
            Choose the appropriate class below to complete your registration for the 2025-26 academic year.
          </p>
        </motion.div>
        <div className="flex flex-col md:flex-row gap-10 items-stretch">
          {/* Registration Cards */}
          <div className="flex-1 grid md:grid-cols-2 gap-8">
            {registrationLinks.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-primaryLight rounded-[50px] p-7 text-left border border-dashed border-primary/20 hover:border-primary transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <link.info.icon className="w-7 h-7 text-primary group-hover:text-primaryDark transition-colors duration-300" />
                  <span className="font-marcellus text-lg md:text-xl text-heading group-hover:text-primaryDark transition-colors duration-300">
                    {link.label}
                  </span>
                </div>
                <div className="text-primary-text font-satoshi-regular text-base mb-4">
                  <span className="block font-satoshi-bold text-primaryDark">{link.info.level}</span>
                </div>
                <span className="inline-block mt-2 px-5 py-2 rounded-full border border-primary text-primary text-base font-satoshi-bold bg-white group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  Register
                </span>
              </motion.a>
            ))}
          </div>
          {/* Image on Right (desktop), above on mobile */}
          <div className="relative w-full md:w-1/3 h-56 md:h-auto min-h-[260px] flex-shrink-0 rounded-3xl overflow-hidden">
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/toastmasters/registration.webp`}
              alt="RKT Toastmasters Registration"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
