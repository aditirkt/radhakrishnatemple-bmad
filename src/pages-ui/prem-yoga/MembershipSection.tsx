'use client';

import { useEffect, useRef } from 'react';
import type {} from 'react'; // Remove RefObject import as it's unused

import Link from 'next/link';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const MembershipSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Reset cardRefs array
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    cardRefs.current[index] = el;
  };

  // Membership options data
  const memberships = [
    {
      id: 1,
      title: 'Free Yoga Sunday',
      highlight: '',
      description: 'Join our community class every Sunday to refresh your mind and body.',
      details: ['Available:', 'Yoga for All (In-Person)', 'Yoga for All (Online)'],
      price: 'Free',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/free-yoga-sunday.webp`,
      link: 'https://www.wellnessliving.com/rs/event/premyoga?k_class=788497',
      buttonText: 'Join Us',
      featured: false,
    },
    {
      id: 2,
      title: 'Online Yoga Membership',
      highlight: 'Exclusive Online Offer: 1-Week Unlimited Free Trial',
      description: 'Enjoy unlimited online yoga classes from the comfort of your home.',
      details: ['$35/month', '$199/year'],
      price: 'Free Trial',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/online-yoga.webp`,
      link: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
      buttonText: 'Start Free Trial',
      featured: true,
    },
    {
      id: 3,
      title: 'In-Person Yoga Membership',
      highlight: 'Intro Offer: $30 for 30 Days of Unlimited Yoga',
      description: 'Join us in-person and experience guided yoga sessions in a serene space.',
      details: ['$45/month', '$299/year', 'Available:', 'Yoga for All (In-Person)', 'Yoga for All (Online)'],
      price: '$30',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/in-person-yoga.webp`,
      link: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1700835',
      buttonText: 'Get Started',
      featured: true,
    },
  ];

  useEffect(() => {
    // Skip animations during SSR
    if (typeof window === 'undefined') return;

    // Main title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
      },
    );

    // Staggered animation for membership cards
    gsap.fromTo(
      cardRefs.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      },
    );

    return () => {
      // Clean up ScrollTrigger instances
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Function to render details with proper formatting
  const renderDetails = (details: string[]) => {
    // Group details by category
    const groupedDetails: Record<string, string[]> = {};
    let currentCategory = 'Default' as string;

    details.forEach((detail) => {
      if (detail.endsWith(':')) {
        // This is a category
        currentCategory = detail;
        groupedDetails[currentCategory] = [];
      } else {
        // This is an item under a category
        if (!groupedDetails[currentCategory]) {
          groupedDetails[currentCategory] = [];
        }
        groupedDetails[currentCategory].push(detail);
      }
    });

    return (
      <div className="space-y-4 mb-6">
        {Object.entries(groupedDetails).map(([category, items], index) => (
          <div key={index}>
            {category !== 'Default' && <h4 className="font-medium text-gray-800">{category}</h4>}
            <ul className="space-y-1 mt-1">
              {items.map((item, i) => (
                <li key={i} className="text-gray-700 flex items-start">
                  <span className="mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="membership_section" className="bg-primaryLight py-16 md:py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          ref={titleRef}
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-4 text-black"
        >
          Membership <span className="text-primary underline italic">Options</span>
        </h2>

        <p className="text-center text-gray-700 max-w-2xl mx-auto mb-16">
          Join our yoga community with flexible membership options for every level of practice
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {memberships.map((membership, index) => (
            <div
              key={membership.id}
              ref={(el) => setCardRef(el, index)}
              className={`flex flex-col rounded-[30px] overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                membership.featured ? 'border-2 border-primary' : 'border border-gray-200'
              }`}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={membership.image}
                  alt={membership.title}
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-6 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{membership.title}</h3>

                {membership.highlight && (
                  <div className="bg-primary/10 text-primary font-semibold p-3 rounded-md mb-4">
                    {membership.highlight}
                  </div>
                )}

                {membership.description && <p className="text-gray-700 mb-3">{membership.description}</p>}

                {Array.isArray(membership.details) && membership.details.length > 0
                  ? renderDetails(membership.details)
                  : membership.details && <p className="text-gray-700 mb-6">{membership.details}</p>}

                {membership.link ? (
                  <Link
                    href={membership.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-block bg-primary text-white text-center py-3 px-6 rounded-md hover:bg-primaryDark transition-colors duration-300 font-medium"
                  >
                    {membership.buttonText}
                  </Link>
                ) : (
                  <button className="mt-auto inline-block bg-gray-600 text-white text-center py-3 px-6 rounded-md hover:bg-gray-700 transition-colors duration-300 font-medium">
                    {membership.buttonText}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
