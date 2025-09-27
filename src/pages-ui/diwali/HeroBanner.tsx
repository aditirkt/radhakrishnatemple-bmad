import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HeroBanner() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden rounded-b-[50px] bg-gradient-to-br from-heading via-primaryDark to-heading">
      {/* Background Image */}
      <div className="absolute inset-0 size-full">
        <img
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/banner.webp`}
          alt="Diwali Celebration"
          className="absolute inset-0 size-full object-cover rounded-b-[50px]"
        />
      </div>

      {/* Simple Overlay */}
      <div className="absolute inset-0 z-10 rounded-b-[50px] bg-black/40" />

      {/* Content Container */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center text-white sm:px-12">
        {/* Main Title */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="mb-6 font-marcellus text-4xl font-bold leading-tight sm:text-6xl md:text-7xl lg:text-8xl text-primary">
            Diwali Mahotsav 2025
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="mb-6 font-satoshi-medium text-xl font-semibold sm:text-3xl lg:text-4xl text-white">
            A Celebration of Lights, Devotion & Festivities
          </p>
        </motion.div>

        {/* Event Details */}
        <motion.div
          className="mx-auto mb-12 max-w-4xl font-satoshi-regular text-base sm:text-lg lg:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="mb-3 text-2xl font-bold text-primary">October 17-21, 2025</p>
          <p className="mb-3 text-lg text-white">
            Special Events: 24-Hour Akhand Ramayan Paath (Oct 11) & Govardhan Pooja (Oct 26)
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="mt-16 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            href="#register"
            className="rounded-2xl bg-gradient-to-r from-primary to-gold px-10 py-4 font-marcellus text-lg font-bold uppercase tracking-wider text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            Register Now
          </Link>

          <Link
            href="#schedule"
            className="rounded-2xl border-2 border-white/30 bg-white/10 px-10 py-4 font-marcellus text-lg font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:border-primary hover:bg-primary/10 transition-all duration-300"
          >
            View Schedule
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
