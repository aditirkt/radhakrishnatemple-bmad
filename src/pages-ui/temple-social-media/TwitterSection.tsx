import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter } from '@fortawesome/free-brands-svg-icons';

export default function TwitterSection() {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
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
            className="inline-flex items-center gap-3 bg-black hover:bg-gray-800 text-white font-satoshi-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <FontAwesomeIcon icon={faXTwitter} className="text-xl" />
            Follow @RKT_Dallas
          </a>
        </div>

        <div
          className="bg-gradient-to-br from-white to-primaryLight border border-gold/20 rounded-3xl p-10 shadow-xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="flex items-start space-x-6 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-primary flex items-center justify-center flex-shrink-0 shadow-md">
              <FontAwesomeIcon icon={faXTwitter} className="text-white text-2xl" />
            </div>
            <div className="flex-1">
              <p className="font-satoshi-bold text-2xl text-heading mb-3">@RKT_Dallas</p>
              <p className="font-satoshi-regular text-lg text-primary-text leading-relaxed">
                Daily spiritual wisdom, event updates, and community highlights. Get instant notifications about temple
                timings and special celebrations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-white/50">
              <p className="font-satoshi-bold text-sm text-primary-text mb-1">Quick Updates</p>
              <p className="text-2xl">⚡</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/50">
              <p className="font-satoshi-bold text-sm text-primary-text mb-1">Daily Wisdom</p>
              <p className="text-2xl">📿</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/50">
              <p className="font-satoshi-bold text-sm text-primary-text mb-1">Event Alerts</p>
              <p className="text-2xl">🔔</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
