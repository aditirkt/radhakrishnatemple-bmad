'use client';

import React from 'react';

import { useEffect, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import { X, ChevronDown, ChevronRight } from 'lucide-react';

import { HeaderAuth } from '../../components/layout/header/header-auth';

// Define types for our navigation items
interface NavSubItem {
  title: string;
  href: string;
}

interface NavItem {
  title: string;
  href: string;
  dropdown: boolean;
  items?: NavSubItem[];
}

interface MobileAccordionState {
  [key: number]: boolean;
}

const Navbar = () => {
  const [bgTransparent, setBgTransparent] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<number | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<MobileAccordionState>({});

  // Navigation items with dropdowns
  const navItems: NavItem[] = [
    {
      title: 'Home',
      href: 'https://www.radhakrishnatemple.net/',
      dropdown: false,
    },
    {
      title: 'Our Story',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Swami Mukundananda',
          href: 'https://www.radhakrishnatemple.net/swami-mukundananda',
        },
        {
          title: 'New Visitors Info',
          href: 'https://www.radhakrishnatemple.net/first-time-visitors',
        },
      ],
    },
    {
      title: 'Events',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Upcoming Events',
          href: 'https://www.radhakrishnatemple.net/upcoming-events',
        },
        {
          title: 'RKT Calendar',
          href: 'https://www.radhakrishnatemple.net/sites/default/files/Documents/RKT-Calendar-2025.pdf',
        },
        {
          title: 'Janmashtami 2025',
          href: 'https://www.radhakrishnatemple.net/janmashtami',
        },
        {
          title: 'Ganesh Chaturthi',
          href: 'https://www.radhakrishnatemple.net/ganesh-chaturthi',
        },
        {
          title: 'Spiritual Retreat',
          href: 'https://www.jkyog.org/dallas-spiritual-retreat-with-swami-mukundanandaa',
        },
      ],
    },
    {
      title: 'Services',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Puja Services',
          href: 'https://www.radhakrishnatemple.net/pooja-services',
        },
        {
          title: 'Hall Rentals',
          href: 'https://www.radhakrishnatemple.net/event-venue',
        },
        {
          title: 'Yugal Kunj / Cafeteria',
          href: 'https://www.radhakrishnatemple.net/tiffin',
        },
        {
          title: 'Kirtans at Home',
          href: 'https://www.radhakrishnatemple.net/kirtan-at-home',
        },
      ],
    },
  ];

  // Right-side navigation items with dropdowns
  const rightNavItems: NavItem[] = [
    {
      title: 'Offerings',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Sunday Satsang',
          href: 'https://www.radhakrishnatemple.net/sunday-satsang',
        },
        {
          title: 'Weekly Offerings',
          href: 'https://www.radhakrishnatemple.net/#This-Week-At-Radha-Krishna-Temple',
        },
        { title: 'Prem Yoga', href: 'https://www.radhakrishnatemple.net/prem-yoga' },
        {
          title: 'Seniors Club',
          href: 'https://www.radhakrishnatemple.net/senior-citizens-club',
        },
        {
          title: 'Bhagavad Gita / Krishna Bhakti App',
          href: 'https://www.jkyog.org/radha-krishna-bhakti-app',
        },
        {
          title: 'Monthly Newsletter',
          href: 'https://www.radhakrishnatemple.net/e-newsletter',
        },
      ],
    },
    {
      title: 'Classes',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Online Classes',
          href: 'https://www.jkyog.org/online-classes',
        },
        {
          title: 'Art Classes',
          href: 'https://www.radhakrishnatemple.net/art-classes',
        },
        {
          title: 'Kids Bhajans Class',
          href: 'https://www.radhakrishnatemple.net/Kids-Bhajan',
        },
        {
          title: 'Bal-Mukund',
          href: 'https://www.radhakrishnatemple.net/balmukund',
        },
        {
          title: 'RKT Youth Club',
          href: 'https://www.radhakrishnatemple.net/youthclub',
        },
        {
          title: 'Toastmasters',
          href: 'https://www.radhakrishnatemple.net/toastmasters-youth',
        },
        {
          title: 'Carnatic Music Classes',
          href: 'https://www.radhakrishnatemple.net/carnatic-music',
        },
        {
          title: 'Hindi Classes',
          href: 'https://www.radhakrishnatemple.net/balmukund#hindi-class',
        },
        {
          title: 'Gujarati Classes',
          href: 'https://www.radhakrishnatemple.net/gujarati-classes-in-dallas',
        },
      ],
    },
    {
      title: 'Seva',
      href: '#',
      dropdown: true,
      items: [
        {
          title: 'Temple Membership',
          href: 'https://www.radhakrishnatemple.net/membership',
        },
        {
          title: 'Donate',
          href: 'https://www.radhakrishnatemple.net/donation',
        },
        {
          title: 'Temple Needs',
          href: 'https://www.radhakrishnatemple.net/temple-needs',
        },
        {
          title: 'Give Back Fundraisers/Camp',
          href: 'https://www.jkyog.org/walkforeducationandhealthcare',
        },
        {
          title: 'Volunteer',
          href: 'https://www.radhakrishnatemple.net/volunteer',
        },
      ],
    },
  ];

  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setBgTransparent(window.scrollY <= 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mobile accordion toggle
  const toggleMobileAccordion = (index: number) => {
    setMobileAccordion((prev) => {
      const newState = {
        ...prev,
        [index]: !prev[index],
      };

      // If we're opening this accordion, set it as active
      // If we're closing it, set active to null
      setActiveAccordion(newState[index] ? index : null);

      return newState;
    });
  };

  // Toggle dropdown visibility with a delay for smoother hover
  const handleDropdownEnter = (index: number) => {
    setHoveredDropdown(index);
  };

  const handleDropdownLeave = () => {
    setHoveredDropdown(null);
  };

  return (
    <>
      {/* Topmost Navbar */}
      <div className="fixed hidden lg:block z-[60] w-full bg-primary px-4 text-sm font-semibold text-black">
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
            <a href="https://www.jkyog.org/radha-krishna-bhakti-app" className="hover:underline">
              Get our App
            </a>
            <HeaderAuth />
          </div>
        </div>
      </div>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed left-0 top-0 z-50 lg:py-0 lg:pt-12 lg:pb-4 w-full transition-all duration-300 ${
          bgTransparent ? 'bg-primary lg:bg-transparent' : 'lg:rounded-b-[50px] bg-primary shadow-md'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 py-12 lg:py-4">
          {/* Left Links */}
          <div className="hidden md:flex space-x-6 text-white font-medium font-sans">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.dropdown && handleDropdownEnter(index)}
                onMouseLeave={handleDropdownLeave}
              >
                {item.dropdown ? (
                  <div className="flex items-center hover:text-gray-400 cursor-pointer pr-5 pl-0 py-5">
                    {item.title} <ChevronDown size={16} className="ml-1" />
                  </div>
                ) : (
                  <a href={item.href} className="flex items-center hover:text-gray-400 pr-5 pl-0 py-5">
                    {item.title}
                  </a>
                )}

                {/* Desktop Dropdown */}
                {item.dropdown && item.items && (
                  <div
                    className={`absolute top-full left-0 bg-white text-black shadow-md rounded-md w-56 py-4 z-50 ${
                      hoveredDropdown === index ? 'block' : 'hidden'
                    }`}
                    style={{ marginTop: '-2px' }}
                  >
                    {/* Invisible connector to prevent hover gap */}
                    <div className="absolute h-4 w-full top-[-16px] left-0"></div>

                    {item.items.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="block px-4 py-2 hover:text-[#c99b24] transition-colors duration-200 relative group"
                      >
                        <div className="flex items-center group gap-2">
                          <span className="horizontal-line bg-[#c99b24] w-0 h-0.5 transition-all duration-200 group-hover:w-4"></span>
                          <span className="title-class whitespace-nowrap">{subItem.title}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Logo in the center */}
          <div className="absolute lg:left-1/2 transform lg:-translate-x-1/2">
            <div className="flex items-center text-lg font-bold text-white">
              <img src={(process.env.NEXT_PUBLIC_IMAGE_URL || '') + '/Logo.svg'} alt="Logo" className="h-12 lg:h-16" />
            </div>
          </div>

          {/* Right Links with Dropdowns */}
          <div className="hidden md:flex space-x-6 text-white font-medium font-sans ml-auto">
            {rightNavItems.map((item, index) => (
              <div
                key={index + navItems.length}
                className="relative"
                onMouseEnter={() => item.dropdown && handleDropdownEnter(index + navItems.length)}
                onMouseLeave={handleDropdownLeave}
              >
                {item.dropdown ? (
                  <div className="flex items-center hover:text-gray-400 cursor-pointer pr-5 pl-0 py-5">
                    {item.title} <ChevronDown size={16} className="ml-1" />
                  </div>
                ) : (
                  <a href={item.href} className="flex items-center hover:text-gray-400 pr-5 pl-0 py-5">
                    {item.title}
                  </a>
                )}

                {/* Desktop Dropdown for Right Side */}
                {item.dropdown && item.items && (
                  <div
                    className={`absolute top-full right-0 bg-white text-black shadow-md rounded-md w-56 py-4 z-50 ${
                      hoveredDropdown === index + navItems.length ? 'block' : 'hidden'
                    }`}
                    style={{ marginTop: '-2px' }}
                  >
                    {/* Invisible connector to prevent hover gap */}
                    <div className="absolute h-4 w-full top-[-16px] left-0"></div>

                    {item.items.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="block px-4 py-2 hover:text-[#c99b24] transition-colors duration-200"
                      >
                        <div className="flex items-center group gap-2">
                          <span className="bg-[#c99b24] w-0 h-0.5 transition-all duration-200 group-hover:w-4"></span>
                          <span className="pl-3">{subItem.title}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 md:hidden">
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-white">
              <img
                src={(process.env.NEXT_PUBLIC_IMAGE_URL || '') + '/icons/b_menu-btn-2.svg'}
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
            className="fixed inset-0 flex justify-start z-50 bg-black/50"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="w-[96%] bg-white h-full shadow-lg py-2 px-8 flex flex-col overflow-y-auto"
            >
              {/* Logo inside Mobile Menu */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center text-lg font-bold text-black">
                  <img
                    src={(process.env.NEXT_PUBLIC_IMAGE_URL || '') + '/Logo-gold.svg'}
                    alt="Logo"
                    className="mr-2 h-12"
                  />
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-black">
                  <X size={28} />
                </button>
              </div>

              {/* Mobile Menu Links with Accordion - Combining Both Left and Right */}
              <nav className="flex flex-col mt-4 space-y-4 text-black">
                {[...navItems, ...rightNavItems].map((item, index) => (
                  <div key={index} className="pb-2">
                    {item.dropdown ? (
                      <>
                        <button
                          onClick={() => toggleMobileAccordion(index)}
                          className={`w-full flex justify-between items-center text-base font-sans ${
                            activeAccordion === index ? 'text-[#c99b24]' : ''
                          }`}
                        >
                          {item.title}
                          {mobileAccordion[index] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                        </button>

                        {/* Mobile Accordion Content */}
                        <AnimatePresence>
                          {mobileAccordion[index] && item.items && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden pl-4"
                            >
                              <div className="flex flex-col space-y-4 py-2">
                                {item.items.map((subItem, subIndex) => (
                                  <a
                                    key={subIndex}
                                    href={subItem.href}
                                    className="text-base hover:text-primary transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {subItem.title}
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <a
                        href={item.href}
                        className="text-base block pt-2 font-sans"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.title}
                      </a>
                    )}
                  </div>
                ))}
              </nav>

              {/* Topmost navbar links - Now outside the accordion content */}
              <div className="mt-8 pt-4 grid grid-cols-1 gap-y-4">
                <a
                  href="https://www.radhakrishnatemple.net/volunteer"
                  className="text-base text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Volunteer
                </a>
                <a
                  href="https://www.radhakrishnatemple.net/blog/"
                  className="text-base text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </a>
                <a
                  href="#social"
                  className="text-base text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Stay Connected
                </a>

                <a
                  href="https://www.jkyog.org/radha-krishna-bhakti-app"
                  className="text-base text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Our App
                </a>
                <HeaderAuth />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
