'use client';

import React from 'react';

import { motion } from 'framer-motion';

const VendorsLinksSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: 'beforeChildren',
        staggerChildren: 0.15,
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  };

  return (
    <section id="vendors-links" className="bg-primaryLight relative py-16 md:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url(${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/mandala-bg.png)`,
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="relative w-24 h-1 bg-primary mb-6 mx-auto">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-primary"></div>
          </div>
          <motion.h2
            className="font-[Marcellus] text-4xl md:text-5xl lg:text-6xl mb-6 text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Join Our Festival
          </motion.h2>
          <motion.p
            className="text-base md:text-lg max-w-3xl mx-auto text-gray-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Participate in our vibrant community events and marketplace at Dallas Yoga Fest 2025. Connect with
            like-minded individuals and experience the joy of conscious living.
          </motion.p>
        </div>

        {/* Sign-up cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Healthy Cooking Contest */}
          <motion.div
            className="bg-white/50 rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="p-6 h-full flex flex-col">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-primary/10 rounded-full mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Healthy Cooking Contest</h3>
              <p className="text-gray-700 text-sm mb-6 text-center flex-grow">
                Showcase your culinary skills with healthy, conscious cooking. Join our competition and share your
                nutritious recipes with the community.
              </p>
              <div className="mt-auto text-center">
                <a
                  href="https://rktdallas.live/cooking-contest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </motion.div>

          {/* Vendors - Health Expo */}
          <motion.div
            className="bg-white/50 rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="p-6 h-full flex flex-col">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-primary/10 rounded-full mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Vendors - Health Expo</h3>
              <p className="text-gray-700 text-sm mb-6 text-center flex-grow">
                Showcase your health-focused products and services at our vibrant marketplace. Connect with yoga
                enthusiasts and wellness seekers. Healthy food available for purchase.
              </p>
              <div className="mt-auto text-center">
                <button
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gray-200 text-gray-600 cursor-not-allowed"
                  disabled
                >
                  <span>Stay tuned for signup link</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Volunteers */}
          <motion.div
            className="bg-white/50 rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="p-6 h-full flex flex-col">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-primary/10 rounded-full mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Volunteers Signup</h3>
              <p className="text-gray-700 text-sm mb-6 text-center flex-grow">
                Be part of our dedicated team helping to create a transformative experience for all festival attendees.
                Join us and make a difference.
              </p>
              <div className="mt-auto text-center">
                <a
                  href="https://www.radhakrishnatemple.net/volunteer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Call to action bottom section */}
        <div className="mt-16 text-center">
          <motion.div
            className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-[Marcellus] text-primary mb-4">Contact Us</h3>
            <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
              For more information about participation opportunities at Dallas Yoga Fest 2025, please reach out to our
              team. We&apos;re here to help make your experience memorable.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="mailto:info@radhakrishnatemple.net"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Email Us
              </a>
              <a
                href="tel:+14697959130"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-primary border border-primary hover:bg-primary/5 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VendorsLinksSection;
