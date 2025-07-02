'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DescriptionSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const floatingElementsRef = useRef<HTMLDivElement>(null);
  const parallaxLayer1Ref = useRef<HTMLDivElement>(null);
  const parallaxLayer2Ref = useRef<HTMLDivElement>(null);
  const parallaxLayer3Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax layers with different speeds
      gsap.to(parallaxLayer1Ref.current, {
        y: -200,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(parallaxLayer2Ref.current, {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(parallaxLayer3Ref.current, {
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
      });

      // Content parallax (moves slower than background)
      gsap.to(contentRef.current, {
        y: -30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Animate background gradient with parallax
      gsap.fromTo(
        backgroundRef.current,
        {
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        },
        {
          background: 'linear-gradient(135deg, #fff5e6 0%, #ffe6cc 50%, #ffd699 100%)',
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
        },
      );

      // Animate title with parallax effect
      gsap.fromTo(
        titleRef.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      // Animate subtitle with delay and parallax
      gsap.fromTo(
        subtitleRef.current,
        {
          y: 30,
          opacity: 0,
          rotationX: -90,
        },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      // Animate description text with word-by-word effect
      const words = descriptionRef.current?.textContent?.split(' ') || [];
      if (descriptionRef.current) {
        descriptionRef.current.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(' ');
      }

      gsap.fromTo(
        '.word',
        {
          y: 20,
          opacity: 0,
          rotation: 3,
        },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      // Floating elements with parallax
      gsap.to('.floating-element', {
        y: -15,
        rotation: 3,
        duration: 2.5,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.4,
      });

      // Parallax effect for background elements
      gsap.to('.parallax-bg', {
        y: -60,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Additional parallax elements
      gsap.to('.parallax-slow', {
        y: -30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.parallax-fast', {
        y: -120,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-12 px-6 min-h-[60vh] flex items-center justify-center"
      id="about"
    >
      {/* Animated Background */}
      <div ref={backgroundRef} className="absolute inset-0 transition-all duration-1000" />

      {/* Parallax Layer 1 - Fastest moving background elements */}
      <div ref={parallaxLayer1Ref} className="absolute inset-0 overflow-hidden">
        <div className="parallax-fast absolute top-10 left-5 w-16 h-16 bg-gold/5 rounded-full blur-sm" />
        <div className="parallax-fast absolute top-32 right-8 w-12 h-12 bg-gold/8 rounded-full blur-sm" />
        <div className="parallax-fast absolute bottom-8 left-16 w-20 h-20 bg-gold/6 rounded-full blur-sm" />
        <div className="parallax-fast absolute bottom-32 right-4 w-10 h-10 bg-gold/12 rounded-full blur-sm" />
      </div>

      {/* Parallax Layer 2 - Medium speed elements */}
      <div ref={parallaxLayer2Ref} className="absolute inset-0 overflow-hidden">
        <div className="parallax-slow absolute top-20 left-12 w-14 h-14 bg-gold/10 rounded-full blur-sm" />
        <div className="parallax-slow absolute top-40 right-16 w-18 h-18 bg-gold/15 rounded-full blur-sm" />
        <div className="parallax-slow absolute bottom-16 left-8 w-12 h-12 bg-gold/8 rounded-full blur-sm" />
        <div className="parallax-slow absolute bottom-40 right-12 w-16 h-16 bg-gold/12 rounded-full blur-sm" />
      </div>

      {/* Parallax Layer 3 - Slowest moving elements */}
      <div ref={parallaxLayer3Ref} className="absolute inset-0 overflow-hidden">
        <div className="floating-element parallax-bg absolute top-16 left-8 w-12 h-12 bg-gold/10 rounded-full blur-sm" />
        <div className="floating-element parallax-bg absolute top-24 right-12 w-10 h-10 bg-gold/20 rounded-full blur-sm" />
        <div className="floating-element parallax-bg absolute bottom-12 left-12 w-14 h-14 bg-gold/15 rounded-full blur-sm" />
        <div className="floating-element parallax-bg absolute bottom-24 right-6 w-8 h-8 bg-gold/25 rounded-full blur-sm" />
        <div className="floating-element parallax-bg absolute top-1/2 left-1/4 w-6 h-6 bg-gold/30 rounded-full blur-sm" />
        <div className="floating-element parallax-bg absolute top-1/3 right-1/3 w-10 h-10 bg-gold/10 rounded-full blur-sm" />
      </div>

      {/* Geometric Parallax Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="parallax-fast absolute top-1/4 left-1/6 w-8 h-8 border border-gold/20 rotate-45" />
        <div className="parallax-slow absolute top-3/4 right-1/6 w-6 h-6 border border-gold/15 rotate-45" />
        <div className="parallax-fast absolute bottom-1/4 left-1/3 w-10 h-10 border border-gold/25 rotate-45" />
        <div className="parallax-slow absolute top-1/2 right-1/4 w-4 h-4 border border-gold/30 rotate-45" />
      </div>

      {/* Main Content with Parallax */}
      <div ref={contentRef} className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Decorative Line with Parallax */}
        <div
          className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6 opacity-0 parallax-slow"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.4s forwards' }}
        />

        {/* Subtitle */}
        <h3 ref={subtitleRef} className="text-sm font-semibold uppercase text-gold mb-3 tracking-wider">
          Join Us For
        </h3>

        {/* Main Title */}
        <h2 ref={titleRef} className="text-gray-800 font-marcellus text-3xl md:text-5xl leading-tight mb-6 relative">
          <span className="block">Janmashtami</span>
          <span className="block text-gold text-2xl md:text-3xl mt-1">2025</span>
        </h2>

        {/* Description */}
        <div className="font-marcellus text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
          <p ref={descriptionRef}>
            Celebrate the birth of Lord Krishna with us! Enjoy devotional music, cultural performances, kids activities,
            delicious food, and more. Experience the joy and divinity of Janmashtami in a vibrant community setting.
          </p>
        </div>

        {/* Decorative Elements with Parallax */}
        <div className="mt-8 flex justify-center space-x-6">
          <div
            className="w-1.5 h-1.5 bg-gold rounded-full opacity-0 parallax-slow"
            style={{ animation: 'fadeInScale 0.6s ease-out 1s forwards' }}
          />
          <div
            className="w-2 h-2 bg-gold rounded-full opacity-0 parallax-fast"
            style={{ animation: 'fadeInScale 0.6s ease-out 1.2s forwards' }}
          />
          <div
            className="w-1.5 h-1.5 bg-gold rounded-full opacity-0 parallax-slow"
            style={{ animation: 'fadeInScale 0.6s ease-out 1.4s forwards' }}
          />
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .word {
          display: inline-block;
          margin-right: 0.2em;
        }
      `}</style>
    </section>
  );
};

export default DescriptionSection;
