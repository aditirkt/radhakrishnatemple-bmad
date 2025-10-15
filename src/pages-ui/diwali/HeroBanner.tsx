import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function HeroBanner() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax transforms
  const y = useTransform(scrollY, [0, 1000], [0, -300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.3]);

  // Progress bar animation
  const progressWidth = useTransform(scrollY, [0, 1000], ['0%', '100%']);
  const progressOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  // Smooth spring animations
  const springY = useSpring(y, { stiffness: 100, damping: 30 });
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });
  const springOpacity = useSpring(opacity, { stiffness: 100, damping: 30 });
  const springProgress = useSpring(progressWidth, { stiffness: 200, damping: 30 });

  // Client-side initialization
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Mobile performance optimization
  useEffect(() => {
    if (!isClient) return;

    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      // Reduce animation complexity on mobile
      document.documentElement.style.setProperty('--animation-duration', '0.5s');

      // Ensure proper mobile viewport handling
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
      }
    } else {
      document.documentElement.style.setProperty('--animation-duration', '1s');
    }
  }, [isClient]);

  // Hero section mouse tracking for overlay effect
  useEffect(() => {
    if (!isClient) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x: x * 100, y: y * 100 });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [isClient]);

  return (
    <>
      {/* Progress Bar - Fixed at top */}
      <motion.div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-primary via-gold to-brightGold"
        style={{
          width: springProgress,
          opacity: progressOpacity,
        }}
      />

      <section
        ref={containerRef}
        className="relative h-screen min-h-screen w-full flex items-center justify-center overflow-hidden rounded-b-[50px] bg-gradient-to-br from-heading via-primaryDark to-heading"
        style={{
          minHeight: '100dvh', // Dynamic viewport height for mobile
        }}
      >
        {/* Background Image with Parallax */}
        <motion.div
          className="absolute inset-0 size-full"
          style={{
            y: springY,
            scale: springScale,
            opacity: springOpacity,
          }}
        >
          <img
            src={`${IMAGE_BASE_PATH}/diwali/banner.webp`}
            alt="Diwali Celebration"
            className="absolute inset-0 size-full object-cover object-center rounded-b-[50px]"
          />
        </motion.div>

        {/* Enhanced Gradient Overlay for Better Text Contrast */}
        <motion.div
          className="absolute inset-0 z-10 rounded-b-[50px]"
          style={{
            background: isClient
              ? `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
                rgba(0,0,0,0.3) 0%, 
                rgba(0,0,0,0.5) 30%, 
                rgba(0,0,0,0.7) 70%, 
                rgba(0,0,0,0.85) 100%)`
              : `radial-gradient(circle at 50% 50%, 
                rgba(0,0,0,0.3) 0%, 
                rgba(0,0,0,0.5) 30%, 
                rgba(0,0,0,0.7) 70%, 
                rgba(0,0,0,0.85) 100%)`,
          }}
        />

        {/* Additional Text Readability Overlay */}
        <div className="absolute inset-0 z-15 bg-black/20 rounded-b-[50px]" />

        {/* Floating Diya Elements - Optimized for Mobile */}
        <div className="absolute inset-0 z-[15] pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute size-3 bg-primary rounded-full opacity-60 sm:size-4"
              style={{
                left: `${15 + i * 15}%`,
                top: `${25 + (i % 2) * 30}%`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2.5 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Content Container with Enhanced Typography */}
        <div className="relative z-20 mx-auto max-w-6xl px-4 text-center text-white sm:px-6 md:px-12 lg:px-16 py-8 sm:py-12">
          {/* Main Title with Elegant Typography */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mb-6 sm:mb-8"
          >
            <motion.h1
              className="mb-3 sm:mb-4 font-marcellus text-3xl font-bold leading-[1.1] tracking-wide sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #fff8dc, #ffd700, #ffb347, #ff8c00, #ff6347)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
              }}
            >
              Dallas Diwali Mahotsav 2025
            </motion.h1>

            {/* Temple Name Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="font-marcellus text-lg font-bold italic tracking-wider sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
                at Radha Krishna Temple
              </h2>
            </motion.div>
          </motion.div>

          {/* Elegant Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mb-8 sm:mb-12"
          >
            <motion.p
              className="mx-auto max-w-4xl font-satoshi-medium text-base font-semibold leading-relaxed sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-primary drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] px-2"
              style={{
                letterSpacing: '0.01em',
              }}
            >
              A Celebration of Lights, Devotion & Divine Festivities
            </motion.p>
          </motion.div>

          {/* Event Details with Better Typography */}
          <motion.div
            className="mx-auto mb-12 sm:mb-16 max-w-5xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="mb-4 sm:mb-6">
              <p className="font-marcellus text-xl font-bold text-white mb-2 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl tracking-wide drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
                October 17th - 21st, 2025
              </p>
            </div>
          </motion.div>

          {/* Elegant CTA Buttons */}
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 md:space-x-8 sm:space-y-0 px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <Link
              href="#register"
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary via-gold to-primary px-6 py-3 sm:px-8 sm:py-4 md:px-12 md:py-5 font-marcellus text-base sm:text-lg md:text-xl font-medium uppercase tracking-[0.1em] text-white shadow-2xl transition-all duration-500 hover:shadow-3xl hover:scale-105 w-full sm:w-auto"
            >
              <span className="relative z-10">Sign Up</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold via-primary to-gold opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            </Link>

            <Link
              href="#seva"
              className="group rounded-2xl sm:rounded-3xl border-2 border-white/40 bg-white/5 px-6 py-3 sm:px-8 sm:py-4 md:px-12 md:py-5 font-marcellus text-base sm:text-lg md:text-xl font-medium uppercase tracking-[0.1em] text-white backdrop-blur-md transition-all duration-500 hover:border-primary hover:bg-primary/20 hover:scale-105 hover:shadow-2xl w-full sm:w-auto"
            >
              <span className="relative z-10">Sponsor Diyas</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
