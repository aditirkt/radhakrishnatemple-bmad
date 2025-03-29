// components/EnhancedSocialMedia.jsx
import React, { useEffect } from 'react';
import Link from 'next/link';
// Removed unused Image import

const EnhancedSocialMedia = () => {
  // Animation for floating effect on load
  useEffect(() => {
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach((icon, index) => {
      setTimeout(() => {
        icon.classList.add('animate-float');
      }, index * 200); // Staggered animation
    });
  }, []);

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/premyogastudio/',
      icon: '/facebook.svg', // Replace with your actual path
      bgColor: 'from-blue-500 to-blue-700',
      hoverColor: 'hover:from-blue-600 hover:to-blue-800',
      delay: 'delay-100',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/premyogastudio/',
      icon: '/instagram.svg', // Replace with your actual path
      bgColor: 'from-pink-500 to-purple-700',
      hoverColor: 'hover:from-pink-600 hover:to-purple-800',
      delay: 'delay-200',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/channel/UCeXDN7HlEPRun1qxnpHNAbw',
      icon: '/youtube.svg', // Replace with your actual path
      bgColor: 'from-red-500 to-red-700',
      hoverColor: 'hover:from-red-600 hover:to-red-800',
      delay: 'delay-300',
    },
  ];

  return (
    <div className="w-full bg-primaryLight px-4 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        {/* Decorative element */}
        <div className="relative mb-6 h-1 w-24 bg-primary">
          <div className="absolute -top-2 left-1/2 h-2 w-2 -translate-x-1/2 transform rounded-full bg-primary"></div>
        </div>

        {/* Section heading */}
        <h2 className="font-[Marcellus] mb-4 text-center text-[32px] leading-tight text-black md:text-[40px] lg:text-[45px]">
          Connect With <span className="italic text-primary">Us</span>
        </h2>
        <p className="mb-16 max-w-2xl text-center text-gray-600">
          Join our growing community and stay aligned with the latest classes, workshops, and mindful inspiration.
          Connect with like-minded souls on our journey.
        </p>

        {/* Social media platforms */}
        <div className="mb-16 grid w-full max-w-4xl grid-cols-1 gap-10 md:grid-cols-3">
          {socialLinks.map((social, index) => (
            <div key={index} className="flex flex-col items-center">
              <Link
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-icon mb-4 flex h-20 w-20 transform items-center justify-center rounded-full bg-gradient-to-br ${social.bgColor} ${social.hoverColor} text-white opacity-0 shadow-lg transition-all duration-500 hover:rotate-6 hover:scale-110`}
                aria-label={`Follow Prem Yoga on ${social.name}`}
              >
                {/* You can replace these SVGs with your own icons or use the included ones */}
                {social.name === 'Facebook' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" className="h-8 w-8 fill-current">
                    <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                  </svg>
                )}
                {social.name === 'Instagram' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-8 w-8 fill-current">
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                )}
                {social.name === 'YouTube' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="h-8 w-8 fill-current">
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                  </svg>
                )}
              </Link>
              <h3 className="font-[Marcellus] mb-2 text-xl text-gray-800">{social.name}</h3>
              <p className="text-center text-sm text-gray-600">
                {social.name === 'Facebook' && 'Join our community events'}
                {social.name === 'Instagram' && 'Follow our visual journey'}
                {social.name === 'YouTube' && 'Watch guided practices'}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial/CTA section */}
        <div className="relative w-full overflow-hidden rounded-xl bg-white p-8 shadow-xl md:p-12">
          {/* Background decorative element */}
          <div className="absolute left-0 top-0 h-full w-full opacity-5">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary"></div>
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-primary"></div>
          </div>
          <div className="relative z-10 text-center">
            <h3 className="font-[Marcellus] mb-6 text-2xl text-primary md:text-3xl">Join Our Online Sanctuary</h3>
            <p className="mx-auto mb-8 max-w-3xl text-gray-700">
              Our social channels are more than just updates—they&apos;re sacred spaces where we gather to inspire one
              another, share transformations, and cultivate mindfulness together.
            </p>
            <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
              <span className="inline-block cursor-pointer rounded-full bg-primary px-8 py-4 font-medium text-white transition-colors duration-300 hover:bg-primary/90">
                #PremYogaJourney
              </span>
              <Link
                href="https://www.instagram.com/premyogastudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border-2 border-primary px-8 py-3 font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
              >
                Share Your Practice
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedSocialMedia;
