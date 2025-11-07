import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';

export default function YoutubeSection() {
  return (
    <section className="py-24 md:py-32 bg-red-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 mb-6 shadow-lg">
            <FontAwesomeIcon icon={faYoutube} className="text-white text-3xl" />
          </div>
          <h2 className="font-marcellus text-4xl md:text-5xl text-heading mb-6">Experience Divine Moments</h2>
          <p className="font-satoshi-regular text-lg md:text-xl text-primary-text max-w-2xl mx-auto leading-relaxed mb-8">
            Subscribe to our YouTube channel for live darshan, spiritual discourses, and festival celebrations
          </p>
          <a
            href="https://www.youtube.com/@RadhaKrishnaTempleDallasTX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-satoshi-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
          >
            <FontAwesomeIcon icon={faYoutube} className="text-xl" />
            Subscribe Now
          </a>
        </div>

        <div className="flex justify-center items-center gap-8 mb-12" data-aos="fade-up" data-aos-delay="100">
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">14.4K</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Subscribers</span>
          </div>
          <div className="w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">100+</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Videos</span>
          </div>
          <div className="w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">Live</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Darshan</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/B1k5OEYPQm8?si=O-wBUIr1m0jpUf9h"
                title="Bhakti Kirtan Retreat 2025"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <p className="font-satoshi-bold text-lg text-center mt-6 text-heading">Bhakti Kirtan Retreat 2025</p>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/8aL57rEl6LU?si=GyHyrEAeK6QEiHap"
                title="Temple Shorts"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <p className="font-satoshi-bold text-lg text-center mt-6 text-heading">Temple Moments</p>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/3UPTTsuiR8U?si=CazqJzCvYO_4Rum_"
                title="Sunday Satsang"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <p className="font-satoshi-bold text-lg text-center mt-6 text-heading">Sunday Satsang</p>
          </div>
        </div>
      </div>
    </section>
  );
}
