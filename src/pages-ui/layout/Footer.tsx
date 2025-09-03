'use client';

import React from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { SetStateAction, useEffect, useState } from 'react';
import {
  faFacebookF,
  faInstagram,
  faXTwitter,
  faPinterest,
  faLinkedin,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';

import { useUserStore } from '../../zustand/user-store';

export default function Footer() {
  const { accountDetails } = useUserStore();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEmail(accountDetails?.email || '');
  }, [accountDetails]);

  const handleEmailChange = (e: { target: { value: SetStateAction<string> } }) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (!email) {
      setMessage('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setMessage(''); // Clear previous message

    try {
      const response = await fetch(
        `https://api.jkyog.org/api/subscribe-to-newsletter?email=${encodeURIComponent(email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      if (response.ok) {
        setMessage('Thank you for subscribing!');
      } else {
        const errorData = await response.json();
        setMessage(`Error: ${errorData.message || 'Something went wrong!'}`);
      }
    } catch (error) {
      console.log(error);

      setMessage('Network error. Please try again later.');
    }

    setLoading(false);
  };
  return (
    <footer className="bg-[#fdf7eb] py-10 text-center text-gray-700">
      <div className="container mx-auto px-4">
        {/* Logo */}
        <img
          src={(process.env.NEXT_PUBLIC_IMAGE_URL || '') + '/Logo-gold.svg'}
          alt="Radha Krishna Temple of Dallas"
          className="mx-auto mb-6 h-24"
        />

        {/* Social Icons */}
        <div className="mb-6 flex justify-center space-x-8 text-gray-400">
          <a href="https://www.facebook.com/RadhaKrishnaTempleofDallas" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faFacebookF} size="2xl" />
          </a>
          <a href="https://www.instagram.com/rkt_dallas/" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faInstagram} size="2xl" />
          </a>
          <a href="https://x.com/RKT_Dallas" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faXTwitter} size="2xl" />
          </a>
          <a href="https://in.pinterest.com/radhakrishnatempleofdallas/" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faPinterest} size="2xl" />
          </a>
          <a href="https://www.linkedin.com/company/radhakrishnatempleofdallas/" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faLinkedin} size="2xl" />
          </a>
          <a href="https://chat.whatsapp.com/Gfn8XjmvR9XJlhIxqFhRx9" className="hover:text-gray-700">
            <FontAwesomeIcon icon={faWhatsapp} size="2xl" />
          </a>
        </div>

        {/* Subscribe Form */}
        <form onSubmit={handleSubmit} className="my-12">
          <div className="relative mx-auto flex max-w-lg justify-center gap-8">
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              className="w-full rounded border border-primaryDark/40 bg-white p-4 text-sm"
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={handleEmailChange}
              required
            />
            <button
              type="submit"
              className="w-full rounded-md border border-white bg-primary px-8 py-3 text-center font-marcellus text-base uppercase tracking-wider text-primaryLight transition duration-300 hover:bg-primary hover:text-white sm:w-auto sm:px-12 sm:text-lg"
              disabled={loading}
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>
          {message && (
            <div className="mt-4 text-center text-brightGold">
              <p>{message}</p>
            </div>
          )}
        </form>

        {/* Footer Links */}
        <div className="text-primary-dark flex flex-wrap justify-center gap-8 text-lg font-semibold">
          <Link href="https://g.co/kgs/42XtCyN" className="transition-all duration-300 hover:text-primary">
            Review Us
          </Link>
          <Link
            href="https://www.jkyog.org/radha-krishna-bhakti-app"
            className="transition-all duration-300 hover:text-primary"
          >
            Download Free App
          </Link>
          <Link
            href="https://www.radhakrishnatemple.net/volunteer"
            className="transition-all duration-300 hover:text-primary"
          >
            Volunteer
          </Link>
          <Link
            href="https://www.radhakrishnatemple.net/donation"
            className="transition-all duration-300 hover:text-primary"
          >
            Donate
          </Link>
          <Link
            href="https://www.radhakrishnatemple.net/contact-us"
            className="transition-all duration-300 hover:text-primary"
          >
            Contact Us
          </Link>
        </div>

        {/* Address & Copyright */}
        <div className="mt-16">
          <p className="text-md text-gray-600">
            1450 N. Watters Road, Allen, TX 75013 (Dallas–FortWorth Metroplex) - Phone: (469) 795-9130
          </p>
          <p className="text-md mt-1 text-gray-600">
            © Copyright 2025 Radha Krishna Temple of Dallas - All Rights Reserved
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-2 text-sm text-gray-500">
            <a
              href="https://www.radhakrishnatemple.net/terms-and-conditions"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primaryDark transition-colors"
            >
              Terms and Conditions
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="https://www.radhakrishnatemple.net/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primaryDark transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="https://www.radhakrishnatemple.net/code-of-conduct"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primaryDark transition-colors"
            >
              Code of Conduct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
