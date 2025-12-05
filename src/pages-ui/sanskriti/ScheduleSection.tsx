'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, Award, AlertCircle, X } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const noticeRef = useRef<HTMLDivElement>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    // Set initial states
    gsap.set(titleRef.current, { opacity: 0, y: 30 });
    gsap.set(cards, { opacity: 0, y: 30 });
    if (noticeRef.current) {
      gsap.set(noticeRef.current, { opacity: 0, y: 30 });
    }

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

    // Animate notice
    if (noticeRef.current) {
      tl.to(
        noticeRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
        },
        '-=0.3',
      );
    }

    // Hover animations for cards
    const cleanupFunctions: (() => void)[] = [];

    cards.forEach((card) => {
      if (!card) return;

      const handleMouseEnter = () => {
        gsap.to(card, {
          y: -4,
          scale: 1.01,
          duration: 0.3,
          ease: 'power2.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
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
      tl.kill();
      cleanupFunctions.forEach((cleanup) => cleanup());
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-primaryDark relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-white mb-4 tracking-tight">
            When
          </h2>
          <div className="w-24 h-0.5 bg-primary/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto mb-8">
          {/* Competition Days Card */}
          <Card
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="group border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.4)] transition-all duration-500 cursor-pointer"
          >
            <CardHeader className="pb-4 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(201,155,36,0.15)] group-hover:bg-primary/30 transition-colors duration-300">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-marcellus text-white tracking-tight">Competition Days</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="space-y-2">
                <div className="text-white font-satoshi-bold text-base">Friday, Jan 23</div>
                <div className="text-white font-satoshi-bold text-base">Saturday, Jan 24</div>
                <div className="text-white font-satoshi-bold text-base">Sunday, Jan 25</div>
              </div>
            </CardContent>
          </Card>

          {/* Award Ceremony Card */}
          <Card
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="group border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.4)] transition-all duration-500 cursor-pointer"
          >
            <CardHeader className="pb-4 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(201,155,36,0.15)] group-hover:bg-primary/30 transition-colors duration-300">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-marcellus text-white tracking-tight">Award Ceremony</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-6 pb-6 flex flex-col gap-1">
              <span className="text-white font-satoshi-bold text-base">31st Jan, 2026</span>
            </CardContent>
          </Card>

          {/* Deadline to Register Card */}
          <Card
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="group border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.4)] transition-all duration-500 cursor-pointer"
          >
            <CardHeader className="pb-4 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(201,155,36,0.15)] group-hover:bg-primary/30 transition-colors duration-300">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-marcellus text-white tracking-tight">Deadline to Register</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-4">
              <div className="flex flex-col gap-1">
                <span className="text-white font-satoshi-bold text-base">10th Jan 2026</span>
                <CardDescription className="text-white/60 text-sm leading-relaxed">
                  Scheduled On-Stage & Off-Stage Contests
                </CardDescription>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white font-satoshi-bold text-base">25th Jan 2026</span>
                <CardDescription className="text-white/60 text-sm leading-relaxed">
                  Walk-In/ Off-Stage Contests
                </CardDescription>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card
          ref={noticeRef}
          className="max-w-4xl mx-auto border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-[0_4px_12px_rgba(201,155,36,0.15)]">
                <AlertCircle className="w-3.5 h-3.5 text-primary" />
              </div>
              <p className="text-white/70 font-satoshi-regular text-sm leading-relaxed">
                <strong className="font-satoshi-bold text-white">Schedule:</strong> View the{' '}
                <button
                  onClick={() => setIsScheduleModalOpen(true)}
                  className="text-primary hover:text-primary/80 underline font-satoshi-medium cursor-pointer"
                >
                  schedule
                </button>
                . The final Schedule will be posted on Third week of January, 2026.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Schedule Modal */}
      {isScheduleModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setIsScheduleModalOpen(false)}
        >
          <div
            className="relative bg-white max-w-5xl w-full max-h-[95vh] overflow-hidden rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-white/95 text-heading hover:bg-white shadow-lg rounded-full transition-all duration-200 border border-dark-beige/20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-5 sm:h-5" />
            </button>

            {/* Image Container */}
            <div className="w-full max-h-[95vh] overflow-auto">
              <img
                src={`${IMAGE_BASE_PATH}/sanskriti/Sanskriti2026-schedule.jpg`}
                alt="Sanskriti 2026 Schedule"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
