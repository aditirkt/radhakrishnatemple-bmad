'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGsapAnimation = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !sectionRef.current) return;

    const section = sectionRef.current;
    const elements = section.querySelectorAll('[data-animate]');

    // Set initial state to prevent hydration mismatch
    elements.forEach((element) => {
      const animationType = element.getAttribute('data-animate');
      switch (animationType) {
        case 'fadeInUp':
          gsap.set(element, { y: 50, opacity: 0 });
          break;
        case 'fadeInLeft':
          gsap.set(element, { x: -50, opacity: 0 });
          break;
        case 'fadeInRight':
          gsap.set(element, { x: 50, opacity: 0 });
          break;
        case 'scaleIn':
          gsap.set(element, { scale: 0.8, opacity: 0 });
          break;
        case 'slideInUp':
          gsap.set(element, { y: 100, opacity: 0 });
          break;
        default:
          gsap.set(element, { opacity: 0 });
      }
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });

    elements.forEach((element) => {
      const animationType = element.getAttribute('data-animate');
      const delay = element.getAttribute('data-delay') || '0';
      const duration = element.getAttribute('data-duration') || '0.8';

      switch (animationType) {
        case 'fadeInUp':
          tl.to(element, { y: 0, opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
          break;
        case 'fadeInLeft':
          tl.to(element, { x: 0, opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
          break;
        case 'fadeInRight':
          tl.to(element, { x: 0, opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
          break;
        case 'scaleIn':
          tl.to(element, { scale: 1, opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
          break;
        case 'slideInUp':
          tl.to(element, { y: 0, opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
          break;
        default:
          tl.to(element, { opacity: 1, duration: parseFloat(duration), delay: parseFloat(delay) }, '-=0.3');
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isClient]);

  return sectionRef;
};
