'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const foodImg = `${IMAGE_BASE_PATH}/sanskriti/food.png`;
const supportImg = `${IMAGE_BASE_PATH}/sanskriti/support.png`;
const certificateImg = `${IMAGE_BASE_PATH}/sanskriti/certificate.png`;
const trophyImg = `${IMAGE_BASE_PATH}/sanskriti/trophy.png`;
const contestImg = `${IMAGE_BASE_PATH}/sanskriti/contest.png`;

const cardData = [
  {
    img: trophyImg,
    title: 'Trophy & Medals',
    text: 'Special trophy & medals for winners in each category.',
  },
  {
    img: certificateImg,
    title: 'Certificates',
    text: 'Certificates will be given for participation.',
  },
  {
    img: contestImg,
    title: 'Contests',
    text: 'Kids can participate in more than one contest.',
  },
  {
    img: foodImg,
    title: 'Tasty Food',
    text: 'Tasty Food available for purchase at Yugal Kunj all three days.',
  },
  {
    img: supportImg,
    title: 'Support Activities',
    text: 'All proceeds support the charitable activities of JKYog & Radha Krishna Temple.',
  },
];

export default function HighlightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    // Set initial states
    gsap.set(titleRef.current, { opacity: 0, y: 30 });
    gsap.set(cards, { opacity: 0, y: 30 });

    // Create timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate title
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Animate cards with stagger
    tl.to(
      cards,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      },
      '-=0.4',
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  // Hover animations for cards
  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    const images = imageRefs.current.filter(Boolean) as HTMLImageElement[];

    const cleanupFunctions: (() => void)[] = [];

    cards.forEach((card, index) => {
      const image = images[index];
      if (!card || !image) return;

      const handleMouseEnter = () => {
        gsap.to(card, {
          y: -8,
          scale: 1.02,
          duration: 0.4,
          ease: 'power2.out',
        });
        gsap.to(image, {
          scale: 1.1,
          rotation: 5,
          duration: 0.4,
          ease: 'power2.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
        gsap.to(image, {
          scale: 1,
          rotation: 0,
          duration: 0.4,
          ease: 'power2.out',
        });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      cleanupFunctions.push(() => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      });
    });

    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-marcellus text-heading mb-3 tracking-tight"
          >
            Program Highlights
          </h2>
          <div className="w-20 h-0.5 bg-primary/20 mx-auto mt-3" />
        </div>

        {/* Custom grid layout: 3 cards top row, 2 cards bottom row (centered) */}
        <div className="max-w-6xl mx-auto">
          {/* Top Row - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-5 md:mb-6">
            {cardData.slice(0, 3).map((card, index) => {
              return (
                <Card
                  key={index}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  className="border-0 shadow-none bg-transparent cursor-pointer overflow-hidden"
                >
                  <CardContent className="p-6 md:p-8 flex flex-col items-center text-center">
                    <div className="mb-4 flex justify-center items-center">
                      <div className="relative">
                        <img
                          ref={(el) => {
                            imageRefs.current[index] = el;
                          }}
                          src={card.img}
                          alt={card.title}
                          className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-lg"
                          style={{
                            filter:
                              'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.05))',
                          }}
                        />
                      </div>
                    </div>
                    <CardTitle className="text-heading font-satoshi-bold text-base md:text-lg mb-2">
                      {card.title}
                    </CardTitle>
                    <CardDescription className="text-primary-text font-satoshi-regular text-xs md:text-sm leading-relaxed">
                      {card.text}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom Row - 2 cards (centered) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
            {cardData.slice(3, 5).map((card, index) => {
              return (
                <Card
                  key={index + 3}
                  ref={(el) => {
                    cardsRef.current[index + 3] = el;
                  }}
                  className="border-0 shadow-none bg-transparent cursor-pointer overflow-hidden"
                >
                  <CardContent className="p-6 md:p-8 flex flex-col items-center text-center">
                    <div className="mb-4 flex justify-center items-center">
                      <div className="relative">
                        <img
                          ref={(el) => {
                            imageRefs.current[index + 3] = el;
                          }}
                          src={card.img}
                          alt={card.title}
                          className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-lg"
                          style={{
                            filter:
                              'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.05))',
                          }}
                        />
                      </div>
                    </div>
                    <CardTitle className="text-heading font-satoshi-bold text-base md:text-lg mb-2">
                      {card.title}
                    </CardTitle>
                    <CardDescription className="text-primary-text font-satoshi-regular text-xs md:text-sm leading-relaxed">
                      {card.text}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
