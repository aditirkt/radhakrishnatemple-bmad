// src/pages-ui/prem-yoga/SocialSection.tsx
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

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

  const [showChallengeModal, setShowChallengeModal] = useState(false);

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/premyogastudio/',
      icon: '/facebook.svg',
      bgColor: 'from-blue-500 to-blue-700',
      hoverColor: 'hover:from-blue-600 hover:to-blue-800',
      delay: 'delay-100',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/premyogastudio/',
      icon: '/instagram.svg',
      bgColor: 'from-pink-500 to-purple-700',
      hoverColor: 'hover:from-pink-600 hover:to-purple-800',
      delay: 'delay-200',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/channel/UCeXDN7HlEPRun1qxnpHNAbw',
      icon: '/youtube.svg',
      bgColor: 'from-red-500 to-red-700',
      hoverColor: 'hover:from-red-600 hover:to-red-800',
      delay: 'delay-300',
    },
    {
      name: 'WhatsApp',
      url: 'https://chat.whatsapp.com/DbvrUsMPf91AcUuHlSVTi1',
      icon: '/whatsapp.svg',
      bgColor: 'from-green-500 to-green-700',
      hoverColor: 'hover:from-green-600 hover:to-green-800',
      delay: 'delay-400',
    },
  ];

  return (
    <div className="w-full bg-primaryLight px-4 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        {/* Decorative element */}
        <div className="relative mb-6 h-1 w-24 bg-primary">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 size-2 rounded-full bg-primary"></div>
        </div>

        {/* Section heading */}
        <h2 className="font-[Marcellus] mb-4 text-center text-[32px] text-black leading-tight md:text-[40px] lg:text-[45px]">
          Connect With <span className="italic text-primary">Us</span>
        </h2>
        <p className="mb-16 max-w-2xl text-center text-gray-600">
          Join our growing community and stay aligned with the latest classes, workshops, and mindful inspiration.
          Connect with like-minded souls on our journey.
        </p>

        {/* Social media platforms */}
        <div className="mb-16 grid w-full max-w-4xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((social, index) => (
            <div key={index} className="flex flex-col items-center">
              <Link
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-icon mb-4 flex size-20 items-center justify-center rounded-full bg-gradient-to-br ${social.bgColor} ${social.hoverColor} text-white opacity-0 shadow-lg transition-all duration-500 hover:rotate-6 hover:scale-110`}
                aria-label={`Follow Prem Yoga on ${social.name}`}
              >
                {/* You can replace these SVGs with your own icons or use the included ones */}
                {social.name === 'Facebook' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" className="size-8 fill-current">
                    <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                  </svg>
                )}
                {social.name === 'Instagram' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-8 fill-current">
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                )}
                {social.name === 'YouTube' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="size-8 fill-current">
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                  </svg>
                )}
                {social.name === 'WhatsApp' && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="size-8 fill-current">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                )}
              </Link>
              <h3 className="font-[Marcellus] mb-2 text-xl text-gray-800">{social.name}</h3>
              <p className="text-center text-sm text-gray-600">
                {social.name === 'Facebook' && 'Join our community events'}
                {social.name === 'Instagram' && 'Follow our visual journey'}
                {social.name === 'YouTube' && 'Watch guided practices'}
                {social.name === 'WhatsApp' && 'Direct messaging support'}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial/CTA section */}
        <div className="relative w-full overflow-hidden rounded-xl bg-white p-8 shadow-xl md:p-12">
          {/* Background decorative element */}
          <div className="absolute left-0 top-0 size-full opacity-5">
            <div className="absolute -left-20 -top-20 size-64 rounded-full bg-primary"></div>
            <div className="absolute -bottom-20 -right-20 size-64 rounded-full bg-primary"></div>
          </div>
          <div className="relative z-10 text-center">
            <h3 className="mb-6 font-[Marcellus] text-2xl text-primary md:text-3xl">Join Our Online Sanctuary</h3>
            <p className="mx-auto mb-8 max-w-3xl text-gray-700">
              Our social channels are more than just updates—they&apos;re sacred spaces where we gather to inspire one
              another, share transformations, and cultivate mindfulness together.
            </p>
            <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
              <button
                onClick={() => setShowChallengeModal(true)}
                className="group inline-block cursor-pointer rounded-full bg-primary px-8 py-4 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-primary/90"
              >
                <span className="flex items-center">
                  <span className="mr-2">#PremYogaJourney</span>
                  <span className="transition-transform duration-300 group-hover:rotate-45">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </span>
                </span>
              </button>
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

      {/* Challenge Modal */}
      {showChallengeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowChallengeModal(false)}></div>
          <div className="relative z-10 max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <button
              onClick={() => setShowChallengeModal(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="mb-4 font-[Marcellus] text-2xl text-primary">Show Your Progress</h3>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-800">Share Your Yoga Journey</h4>
              <p className="text-gray-600">
                Document your practice, capture your growth moments, and inspire our community with your progress.
              </p>
            </div>

            <div className="mb-6 rounded-lg bg-primaryLight p-4">
              <p className="font-semibold">How to participate:</p>
              <ol className="ml-4 mt-2 list-decimal text-gray-700">
                <li>Practice your yoga with intention and mindfulness</li>
                <li>Capture moments that reflect your progress</li>
                <li>
                  Share on Instagram with <span className="font-bold">#PremYogaJourney</span>
                </li>
                <li>
                  Tag <span className="font-bold">@premyogastudio</span> in your post
                </li>
              </ol>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => {
                  try {
                    void navigator.clipboard.writeText('#PremYogaJourney @premyogastudio');
                    setShowChallengeModal(false);
                  } catch (error) {
                    console.error('Failed to copy text:', error);
                  }
                }}
                className="rounded-full border-2 border-primary px-6 py-2 font-medium text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Copy Hashtag
              </button>
              <Link
                href="https://www.instagram.com/premyogastudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary px-6 py-2 font-medium text-white transition-colors hover:bg-primary/90"
                onClick={() => setShowChallengeModal(false)}
              >
                Go to Instagram
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedSocialMedia;
