'use client';

import Link from 'next/link';
import Image from 'next/image';

export const YogaWellnessHighlights = () => {
  // Array of community offering events
  const communityEvents = [
    {
      id: 1,
      title: 'Experience Yoga with our Expert Guidance – Online & In-Person Classes',
      description:
        'Discover the joy of yoga with our certified instructors, whether online or in person. From beginners to advanced practitioners, our classes are thoughtfully designed for all age groups. Join us to enhance your well-being and inner peace!',
      link: 'https://www.radhakrishnatemple.net/kirtan-at-home',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/offerings-1.webp`,
    },
    {
      id: 2,
      title: 'Become a Certified Yoga Teacher – Yoga Alliance Approved YTT Program',
      description:
        'Start your journey as a yoga teacher with our 200-hour Yoga Teacher Training (YTT). Whether you’re new to yoga or an experienced practitioner, this internationally recognized program will empower you with knowledge, confidence, and certification.',
      link: 'https://www.radhakrishnatemple.net/kirtan-at-home',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/offerings-2.webp`,
    },
    {
      id: 3,
      title: 'Deep Relaxation & Healing – Yin Yoga, Yoga Nidra, and Sound Bath on Every Purnima',
      description:
        'Experience the gentle, meditative practice of Yin Yoga, combined with the deep relaxation of Yoga Nidra and the soothing vibrations of a Sound Bath. Held every Purnima, these sessions help release tension, restore balance, and nurture inner peace. Join us for a deeply rejuvenating experience.',

      link: 'https://www.radhakrishnatemple.net/kirtan-at-home',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/offerings-3.webp`,
    },
  ];

  return (
    <>
      <section id="Yoga_Wellness_Highlights" className="bg-white50 py-12 md:py-14 lg:py-16 relative text-black">
        <h2
          data-aos="fade-up"
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-10"
        >
          Wellness & Yoga <span className="text-primary md:text-primary underline italic">Offerings</span>
        </h2>

        <div className="max-w-7xl mx-auto px-4">
          {communityEvents.map((event, index) => (
            <div
              key={event.id}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-gold"
            >
              {/* Event Image with consistent height and hover effect */}
              <div className="w-full md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-lg shadow-md">
                <div className="relative w-full h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              </div>
              <div className="md:w-1/2 pl-8">
                {/* Enhanced Event Title with decorative elements */}
                <h3 className="text-3xl font-bold text-primaryDark mb-5 relative pl-4 border-l-4 border-primary">
                  <span className="block transform transition-all duration-300 hover:translate-x-1">{event.title}</span>
                </h3>

                {/* Enhanced Event Description */}
                <div className="mb-6">
                  <div className="flex items-start mb-2">
                    <div>
                      <p className="font-medium">{event.description}</p>
                    </div>
                  </div>
                </div>

                {/* Registration Button - Only show if event has a link */}
                <Link
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-white py-2 px-6 rounded-md hover:bg-primaryDark transition-colors duration-300 font-medium"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
