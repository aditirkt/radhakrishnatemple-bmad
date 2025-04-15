'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import { HeaderAuth } from '@/components/layout/header/header-auth';

const Navbar = () => {
  const [bgTransparent, setBgTransparent] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setBgTransparent(window.scrollY <= 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Topmost Navbar */}
      <div className="fixed hidden lg:block z-[60] w-full bg-primary px-4 text-sm font-bold text-black">
        <div className="container mx-auto flex items-center justify-between">
          {/* Left Links */}
          <div className="flex space-x-6">
            <a href="https://www.radhakrishnatemple.net/volunteer" className="hover:underline">
              Volunteer
            </a>
            <a href="https://www.radhakrishnatemple.net/blog/" className="hover:underline">
              Blog
            </a>
          </div>

          {/* Right Links */}
          <div className="flex items-center space-x-6">
            <HeaderAuth />
            <a href="https://www.jkyog.org/radha-krishna-bhakti-app" className="hover:underline">
              Get our App
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`lg:fixed left-0 top-0 z-50 py-3 lg:py-0 lg:pt-12 lg:pb-4 w-full transition-all duration-300 ${
          bgTransparent ? 'bg-primary lg:bg-transparent' : 'lg:rounded-b-[50px] bg-primary shadow-md'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between p-4 relative">
          {/* Mobile Menu Button - Moved to the far right */}
          <div className="md:hidden">{/* Empty div to maintain spacing */}</div>

          {/* Left Links */}
          <div className="hidden space-x-6 font-sans font-medium text-white md:flex">
            <a href="https://www.radhakrishnatemple.net/" className="hover:underline">
              Home
            </a>
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#schedule" className="hover:underline">
              Schedule
            </a>
            <a href="#Yoga_Wellness_Highlights" className="hover:underline">
              Offerings
            </a>
          </div>

          {/* Logo in the center - Updated to be absolutely positioned in center */}
          <div className="absolute lg:left-1/2 transform lg:-translate-x-1/2">
            <div className="flex items-center text-lg font-bold text-white">
              <img src={process.env.NEXT_PUBLIC_IMAGE_URL + '/Logo.svg'} alt="Logo" className="h-12 lg:h-16" />
            </div>
          </div>

          {/* Right Links */}
          <div className="hidden space-x-6 font-sans font-medium text-white md:flex">
            <a href="#yoga_schedule" className="hover:underline">
              Book your Class
            </a>
            <a href="#membership_section" className="hover:underline">
              Membership
            </a>

            <a href="#gallery" className="hover:underline">
              Gallery
            </a>
          </div>

          {/* Mobile Menu Button - Now positioned on the right */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(true)} className="text-white">
              <img
                src={process.env.NEXT_PUBLIC_IMAGE_URL + '/icons/b_menu-btn-2.svg'}
                loading="lazy"
                alt="burger menu"
                height={16}
                className="image-burger vertical-mobile"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex justify-start bg-black bg-opacity-50"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="flex h-full w-[96%] flex-col bg-white px-8 py-6 shadow-lg overflow-y-auto"
            >
              {/* Logo inside Mobile Menu */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center text-lg font-bold text-black">
                  <img src={process.env.NEXT_PUBLIC_IMAGE_URL + '/Logo-gold.svg'} alt="Logo" className="mr-2 h-12" />
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-black">
                  <X size={28} />
                </button>
              </div>

              {/* Mobile Menu Links*/}
              <nav className="mt-4 flex flex-col space-y-4 text-black">
                <a
                  href="https://www.radhakrishnatemple.net/"
                  className="text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a href="#about" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  About
                </a>

                {/* Dropdown-style links */}
                <div className="flex items-center justify-between">
                  <a href="#schedule" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Schedule
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <a href="#services" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Offerings
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <a href="#yoga_schedule" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Book your Class
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <a href="#membership_section" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Membership
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <a href="#testimonials" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Testimonials
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <a href="#video_section" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                    Watch our Videos
                  </a>
                </div>

                {/* Regular links - Adding links from topmost navbar to sidebar */}
                <div className="pt-8 grid grid-cols-1 gap-y-3">
                  <a
                    href="https://www.radhakrishnatemple.net/volunteer"
                    className="text-lg text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Volunteer
                  </a>

                  <a
                    href="https://www.radhakrishnatemple.net/blog/"
                    className="text-lg text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Blog
                  </a>

                  <a href="#social" className="text-lg text-primary" onClick={() => setMobileMenuOpen(false)}>
                    Stay Connected
                  </a>

                  <a
                    href="https://www.jkyog.org/radha-krishna-bhakti-app"
                    className="text-lg text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Our App
                  </a>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
