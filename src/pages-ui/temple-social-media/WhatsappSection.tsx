import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function WhatsappSection() {
  return (
    <section className="py-24 md:py-32 bg-green-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-700 mb-6 shadow-lg">
            <FontAwesomeIcon icon={faWhatsapp} className="text-white text-3xl" />
          </div>
          <h2 className="font-marcellus text-4xl md:text-5xl text-heading mb-6">Stay Connected</h2>
          <p className="font-satoshi-regular text-lg md:text-xl text-primary-text max-w-2xl mx-auto leading-relaxed mb-8">
            Join our WhatsApp community for instant updates and direct communication with fellow devotees
          </p>
          <a
            href="https://chat.whatsapp.com/Gfn8XjmvR9XJlhIxqFhRx9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-satoshi-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
            Join Community
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-white border border-green-100 transition-all hover:shadow-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="font-satoshi-bold text-lg text-heading mb-2">Instant Updates</p>
            <p className="font-satoshi-regular text-sm text-primary-text">
              Real-time darshan timings and announcements
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-white border border-green-100 transition-all hover:shadow-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <p className="font-satoshi-bold text-lg text-heading mb-2">Community</p>
            <p className="font-satoshi-regular text-sm text-primary-text">Connect with thousands of devotees</p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-white border border-green-100 transition-all hover:shadow-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-md">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="font-satoshi-bold text-lg text-heading mb-2">Event Alerts</p>
            <p className="font-satoshi-regular text-sm text-primary-text">Never miss special pujas and festivals</p>
          </div>
        </div>
      </div>
    </section>
  );
}
