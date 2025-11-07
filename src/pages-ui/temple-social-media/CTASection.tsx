import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faXTwitter, faYoutube, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-primaryDark relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10" data-aos="fade-up">
        <h2 className="font-marcellus text-4xl md:text-5xl lg:text-6xl text-white mb-6">
          Join Our Spiritual Community
        </h2>
        <p className="font-satoshi-regular text-xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
          Be part of our journey. Follow us on all platforms to stay connected, inspired, and informed
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="https://www.facebook.com/RadhaKrishnaTempleofDallas"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white/95 hover:bg-white text-primary font-satoshi-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-2xl inline-flex items-center gap-3 transform hover:-translate-y-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faFacebookF} className="text-xl group-hover:scale-110 transition-transform" />
            Facebook
          </a>
          <a
            href="https://www.instagram.com/rkt_dallas/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white/95 hover:bg-white text-primary font-satoshi-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-2xl inline-flex items-center gap-3 transform hover:-translate-y-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faInstagram} className="text-xl group-hover:scale-110 transition-transform" />
            Instagram
          </a>
          <a
            href="https://x.com/RKT_Dallas"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white/95 hover:bg-white text-primary font-satoshi-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-2xl inline-flex items-center gap-3 transform hover:-translate-y-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faXTwitter} className="text-xl group-hover:scale-110 transition-transform" />
            Twitter
          </a>
          <a
            href="https://www.youtube.com/@RadhaKrishnaTempleDallasTX"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white/95 hover:bg-white text-primary font-satoshi-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-2xl inline-flex items-center gap-3 transform hover:-translate-y-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faYoutube} className="text-xl group-hover:scale-110 transition-transform" />
            YouTube
          </a>
          <a
            href="https://chat.whatsapp.com/Gfn8XjmvR9XJlhIxqFhRx9"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white/95 hover:bg-white text-primary font-satoshi-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-2xl inline-flex items-center gap-3 transform hover:-translate-y-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="text-xl group-hover:scale-110 transition-transform" />
            WhatsApp
          </a>
        </div>

        <div className="w-20 h-0.5 bg-white/40 mx-auto"></div>
      </div>
    </section>
  );
}
