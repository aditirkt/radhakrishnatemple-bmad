'use client';

import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter } from '@fortawesome/free-brands-svg-icons';

export default function TwitterSection() {
  useEffect(() => {
    // Load Twitter widget script
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-black mb-6 shadow-lg">
            <FontAwesomeIcon icon={faXTwitter} className="text-white text-3xl" />
          </div>
          <h2 className="font-marcellus text-4xl md:text-5xl text-heading mb-6">Real-Time Updates</h2>
          <p className="font-satoshi-regular text-lg md:text-xl text-primary-text max-w-2xl mx-auto leading-relaxed mb-8">
            Follow us on X for quick updates, inspirational wisdom, and event reminders
          </p>
          <a
            href="https://x.com/RKT_Dallas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-black hover:bg-gray-800 text-white font-satoshi-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
          >
            <FontAwesomeIcon icon={faXTwitter} className="text-xl" />
            Follow @RKT_Dallas
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="fade-up" data-aos-delay="100">
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-black flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <p className="font-marcellus text-4xl text-gold mb-2">2.5K</p>
            <p className="font-satoshi-medium text-primary-text">Followers</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-black flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <p className="font-marcellus text-4xl text-gold mb-2">200+</p>
            <p className="font-satoshi-medium text-primary-text">Posts</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-black flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="font-marcellus text-4xl text-gold mb-2">Instant</p>
            <p className="font-satoshi-medium text-primary-text">Updates</p>
          </div>
        </div>
      </div>
    </section>
  );
}
