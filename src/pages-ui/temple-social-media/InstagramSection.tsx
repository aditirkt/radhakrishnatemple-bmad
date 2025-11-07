import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function InstagramSection() {
  return (
    <section className="py-24 md:py-32 bg-pink-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 mb-6 shadow-lg">
            <FontAwesomeIcon icon={faInstagram} className="text-white text-3xl" />
          </div>
          <h2 className="font-marcellus text-4xl md:text-5xl text-heading mb-6">Follow Our Journey</h2>
          <p className="font-satoshi-regular text-lg md:text-xl text-primary-text max-w-2xl mx-auto leading-relaxed mb-8">
            Experience daily inspiration, beautiful moments from temple life, and community stories on Instagram
          </p>
          <a
            href="https://www.instagram.com/rkt_dallas/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-satoshi-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
          >
            <FontAwesomeIcon icon={faInstagram} className="text-xl" />
            Follow @rkt_dallas
          </a>
        </div>

        <div className="flex justify-center items-center gap-8 mb-12" data-aos="fade-up" data-aos-delay="100">
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">7.7K</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Followers</span>
          </div>
          <div className="w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">300+</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Posts</span>
          </div>
          <div className="w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <span className="font-marcellus text-2xl text-gold">Daily</span>
            <span className="font-satoshi-regular text-sm text-primary-text">Stories</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="group" data-aos="fade-up" data-aos-delay="100">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-8 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <h3 className="font-satoshi-bold text-xl text-heading mb-2">Daily Darshan</h3>
              <p className="font-satoshi-regular text-sm text-primary-text">
                Beautiful moments from morning and evening aartis
              </p>
            </div>
          </div>

          <div className="group" data-aos="fade-up" data-aos-delay="200">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-8 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                  />
                </svg>
              </div>
              <h3 className="font-satoshi-bold text-xl text-heading mb-2">Festival Celebrations</h3>
              <p className="font-satoshi-regular text-sm text-primary-text">
                Highlights from Diwali, Janmashtami, and more
              </p>
            </div>
          </div>

          <div className="group" data-aos="fade-up" data-aos-delay="300">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-8 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="font-satoshi-bold text-xl text-heading mb-2">Community Stories</h3>
              <p className="font-satoshi-regular text-sm text-primary-text">Share your experiences with #RKTDallas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
