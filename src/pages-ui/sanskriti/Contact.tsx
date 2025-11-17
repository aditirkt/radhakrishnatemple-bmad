'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !contentRef.current) return;

    // Set initial states
    gsap.set([titleRef.current, contentRef.current], {
      opacity: 0,
      y: 30,
    });

    // Create timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate elements
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }).to(
      contentRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4'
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

  return (
    <section ref={sectionRef} id="contact" className="py-24 bg-white50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 ref={titleRef} className="text-4xl md:text-5xl font-marcellus text-heading text-center mb-12">
          Contact Information
        </h1>
        <div ref={contentRef} className="text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
            <a
              href="tel:469-795-9130"
              className="flex items-center gap-3 text-primary-text hover:text-primary transition-colors duration-300 group"
            >
              <div className="w-12 h-12 bg-primaryLight rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="text-lg md:text-xl font-satoshi-medium">469-795-9130</span>
            </a>
            <span className="hidden md:block text-primary-text/30">|</span>
            <a
              href="mailto:SanskritiRKT@jkyog.org"
              className="flex items-center gap-3 text-primary-text hover:text-primary transition-colors duration-300 group"
            >
              <div className="w-12 h-12 bg-primaryLight rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="text-lg md:text-xl font-satoshi-medium">SanskritiRKT@jkyog.org</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

