/* eslint-disable @typescript-eslint/no-explicit-any */
// ProgramHighlights.tsx
import React, { useEffect, useRef } from 'react';

type HighlightItem = {
  id: number;
  image: string;
  title: string;
  content: string[];
};

export default function ProgramHighlights() {
  // Properly typed ref for the section
  const sectionRef = useRef<HTMLElement>(null);

  // Create a properly typed ref for the cards array
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Initialize AOS if using that library
    if (typeof window !== 'undefined' && window.Aos) {
      window.Aos.init({
        duration: 1000,
        once: true,
        easing: 'ease-out',
      });
    }

    // Alternative: GSAP animation setup
    // Uncomment this section if you prefer using GSAP instead of AOS
    /*
    if (typeof window !== 'undefined' && window.gsap) {
      const gsap = window.gsap;
      
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });
    }
    */
  }, []);

  const highlights: HighlightItem[] = [
    {
      id: 1,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-1.webp`,
      title: 'Morning Walk & Q&A with Swamiji',
      content: [
        '🌿 Walk & Talk: one-on-one interaction with Swamiji in a serene outdoor setting',
        'Opportunities for Q&A with Swamiji: Get your spiritual questions answered firsthand',
        '🎶 Soulful Kirtans: Start your day with divine vibrations',
        '🥗 Healthy Breakfast: Share a nourishing meal with Swamiji',
      ],
    },
    {
      id: 2,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-2.JPG`,
      title: 'Yoga & Pranayam',
      content: [
        '🧘 Yoga for Mind & Body: Gentle yet powerful asanas for flexibility, strength, and inner balance',
        'Pranayam for Vital Energy: Learn ancient breathing techniques to enhance focus, reduce stress, and boost vitality',
        "🕉 Guided Practice: Align your body, mind, and soul under Prem Yoga trainer's expert guidance",
      ],
    },
    {
      id: 3,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-3.webp`,
      title: 'Meet & Greet with Swamiji',
      content: [
        "📖 Book Signing: Get your copy of Swamiji's bestselling books signed",
        '🤝 One-on-One Interaction: A rare opportunity to meet Swamiji up close',
        '🌟 Inspiration & Guidance: Gain valuable insights to enrich your spiritual journey',
      ],
    },
    {
      id: 4,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/swamiji-kirtan.jpg`,
      title: 'Soul Stirring Kirtans',
      content: [
        'Heartfelt Devotion: Immerse yourself in melodious kirtans that uplift the soul and deepen your connection with the Divine.',
        'Satsang with Swamiji – Sing along in the divine presence of Swami Mukundananda, feeling the bliss of collective devotion.',
      ],
    },
    {
      id: 5,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-5.webp`,
      title: 'Life Changing Discourses on 7 Divine Laws to Awaken your Bestself',
      content: [
        '🧠 Harness the Power of Positive Thinking',
        '✨ Overcome Negativity & Self-Doubt',
        '💡 Learn Mind Management Techniques',
        '🔥 Unlock Your True Potential',
      ],
    },
    {
      id: 6,
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-6.webp`,
      title: 'Connect with Like Minded People',
      content: [
        'Meaningful Conversations – Engage with spiritually inclined individuals who share your interests.',
        'Inspiring Community – Build lasting connections with devotees on the path of self-growth.',
      ],
    },
  ];

  // Determine animation delay based on index
  const getAnimationDelay = (index: number) => {
    return `${index * 100}`;
  };

  // Function to set refs correctly
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = el;
  };

  return (
    <section id="LTP_Highlights" className="bg-gray-100 py-16" ref={sectionRef}>
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4">
        <div className="mb-16 max-w-2xl text-center" data-aos="fade-up" data-aos-duration="800">
          <h2 className="text-center mb-6 text-4xl md:text-5xl font-marcellus text-primary aos-init aos-animate">
            Program Highlights
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
          {highlights.map((highlight, index) => (
            <div
              key={highlight.id}
              className="grid grid-cols-1 overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl md:grid-cols-2 md:h-80"
              data-aos="fade-up"
              data-aos-delay={getAnimationDelay(index)}
              data-aos-duration="800"
              ref={(el) => setCardRef(el, index)}
            >
              <div className="relative h-64 w-full md:h-full">
                <img
                  src={highlight.image}
                  alt={highlight.title}
                  className={`w-full h-full object-cover rounded-lg ${highlight.id === 4 ? 'object-top' : 'object-center'}`}
                />
              </div>
              <div className="flex flex-col items-start rounded-lg bg-white p-5 text-left md:h-full md:justify-start">
                <h4 className="mt-5 text-xl font-semibold font-marcellus text-primary md:mt-0">{highlight.title}</h4>
                <div className="mb-5 mt-0 text-sm text-gray-600 md:mb-0 md:flex-1">
                  {highlight.content.map((item, itemIndex) => (
                    <p key={itemIndex} className="mb-2">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Add this to fix the window.Aos TypeScript error
declare global {
  interface Window {
    Aos: {
      init: (config: any) => void;
    };
    gsap?: any;
  }
}
