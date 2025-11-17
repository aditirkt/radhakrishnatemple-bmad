'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, Award, AlertCircle } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const noticeRef = useRef<HTMLDivElement>(null);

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
          {/* Deadline to Register Card */}
          <Card
            ref={(el) => {
              cardsRef.current[0] = el;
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

          {/* Date Card */}
          <Card
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="group border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.4)] transition-all duration-500 cursor-pointer"
          >
            <CardHeader className="pb-4 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(201,155,36,0.15)] group-hover:bg-primary/30 transition-colors duration-300">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-marcellus text-white tracking-tight">Date</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <span className="text-white font-satoshi-bold text-base">23rd – 25th Jan, 2026</span>
            </CardContent>
          </Card>

          {/* Competition Days Card */}
          <Card
            ref={(el) => {
              cardsRef.current[2] = el;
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
            <CardContent className="px-6 pb-6 space-y-2.5">
              <div className="text-white/60 font-satoshi-regular text-sm">
                23rd Jan: <span className="text-white font-satoshi-bold">5 pm - 9 pm</span>
              </div>
              <div className="text-white/60 font-satoshi-regular text-sm">
                24th Jan: <span className="text-white font-satoshi-bold">9 am - 9 pm</span>
              </div>
              <div className="text-white/60 font-satoshi-regular text-sm">
                25th Jan: <span className="text-white font-satoshi-bold">10 am - 7 pm</span>
              </div>
            </CardContent>
          </Card>

          {/* Award Ceremony Card */}
          <Card
            ref={(el) => {
              cardsRef.current[3] = el;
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
              <CardDescription className="text-white/60 text-sm leading-relaxed">(evening)</CardDescription>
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
                <strong className="font-satoshi-bold text-white">Schedule:</strong> The final Schedule will be posted on
                Third week of January, 2026.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
