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
      <div className="fixed z-[60] w-full bg-primary px-4 py-2 text-sm text-black">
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
        className={`fixed left-0 top-0 z-50 mt-8 w-full transition-all duration-300 ${
          bgTransparent ? 'bg-transparent' : 'rounded-b-[50px] bg-primary shadow-md'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between p-4">
          {/* Left Links */}
          <div className="hidden space-x-6 font-bold text-white md:flex">
            <a href="https://www.radhakrishnatemple.net/" className="hover:underline">
              Home
            </a>
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#highlights" className="hover:underline">
              Highlights
            </a>
            <a href="#schedule" className="hover:underline">
              Schedule
            </a>
          </div>

          {/* Logo in the center */}
          <div className="flex grow justify-start md:justify-center">
            <div className="flex items-center text-lg font-bold text-white">
              {/* <img src={process.env.NEXT_PUBLIC_IMAGE_URL + '/Logo.svg'} alt="Logo" className="mr-2 h-16" /> */}
              <img src="/Logo.svg" alt="Logo" className="mr-2 h-16" />
            </div>
          </div>

          {/* Right Links */}
          <div className="hidden space-x-6 font-bold text-white md:flex">
            <a href="#seva" className="hover:underline">
              Sponsorship
            </a>
            <a href="#register" className="hover:underline">
              Registration
            </a>
            <a href="#gallery" className="hover:underline">
              Gallery
            </a>
            <a href="#faq" className="hover:underline">
              FAQ
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(true)} className="text-white md:hidden">
            <img
              src="/images/b_menu-btn-2.svg"
              loading="lazy"
              alt="burger menu"
              height={16}
              className="image-burger vertical-mobile"
            />
          </button>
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
              className="flex h-full w-[96%] flex-col bg-white px-8 py-2 shadow-lg"
            >
              {/* Logo inside Mobile Menu */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center text-lg font-bold text-black">
                  <img src="/Logo-gold.svg" alt="Logo" className="mr-2 h-16" />
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-black">
                  <X size={28} />
                </button>
              </div>

              {/* Mobile Menu Links */}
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
                <a href="#highlights" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  Highlights
                </a>
                <a href="#schedule" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  Schedule
                </a>
                <a href="#seva" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  Sponsorship
                </a>
                <a href="#register" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  Registration
                </a>
                <a href="#gallery" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  Gallery
                </a>
                <a href="#faq" className="text-lg" onClick={() => setMobileMenuOpen(false)}>
                  FAQ
                </a>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
