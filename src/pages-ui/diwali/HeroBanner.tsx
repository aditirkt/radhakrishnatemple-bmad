import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function HeroBanner() {
  const [bgVideo, setBgVideo] = useState(`${process.env.NEXT_PUBLIC_IMAGE_URL}/videos/diwali/diwali-hero-mobile.mp4`);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setBgVideo(`${process.env.NEXT_PUBLIC_IMAGE_URL}/videos/diwali/diwali-hero-mobile.mp4`);
      } else {
        setBgVideo(`${process.env.NEXT_PUBLIC_IMAGE_URL}/videos/diwali/diwali-hero-desktop.mp4`);
      }
    };

    if (typeof window !== 'undefined') {
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // Mobile performance optimization
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        // Reduce animation complexity on mobile
        document.documentElement.style.setProperty('--animation-duration', '0.5s');
      } else {
        document.documentElement.style.setProperty('--animation-duration', '1s');
      }
    }
  }, []);

  // Global cursor effect
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => {
      if (cursorRef.current && cursorRingRef.current) {
        cursorRef.current.style.opacity = '1';
        cursorRingRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current && cursorRingRef.current) {
        cursorRef.current.style.opacity = '0';
        cursorRingRef.current.style.opacity = '0';
      }
    };

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Add global mouse move listener
    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      // Restore default cursor on cleanup
      document.body.style.cursor = 'auto';
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Hero section mouse tracking for overlay effect
  useEffect(() => {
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
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 bg-primary rounded-full pointer-events-none z-[9999] shadow-2xl"
        style={{
          x: cursorPosition.x - 12,
          y: cursorPosition.y - 12,
          opacity: 0,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Cursor Ring */}
      <motion.div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-12 h-12 border-2 border-primary/50 rounded-full pointer-events-none z-[9998]"
        style={{
          x: cursorPosition.x - 24,
          y: cursorPosition.y - 24,
          opacity: 0,
        }}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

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
        className="relative h-screen flex items-center justify-center overflow-hidden rounded-b-[50px] bg-gradient-to-br from-heading via-primaryDark to-heading"
      >
        {/* Animated Background Video with Parallax */}
        <motion.div
          className="absolute inset-0 size-full"
          style={{
            y: springY,
            scale: springScale,
            opacity: springOpacity,
          }}
        >
          <video className="absolute inset-0 size-full object-cover rounded-b-[50px]" autoPlay loop muted playsInline>
            <source src={bgVideo} type="video/mp4" />
            <source
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/videos/diwali/diwali-hero-mobile-compressed.webm`}
              type="video/webm"
            />
            Your browser does not support the video tag.
          </video>
          {/* Fallback image if video doesn't load */}
          <img
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/banner.webp`}
            alt="Diwali Celebration"
            className="absolute inset-0 size-full object-cover rounded-b-[50px]"
          />
        </motion.div>

        {/* Dynamic Gradient Overlay with Mouse Parallax */}
        <motion.div
          className="absolute inset-0 z-10 rounded-b-[50px]"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            rgba(0,0,0,0.2) 0%, 
            rgba(0,0,0,0.4) 30%, 
            rgba(0,0,0,0.6) 70%, 
            rgba(0,0,0,0.8) 100%)`,
          }}
        />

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

        {/* Content Container with Enhanced Animations */}
        <div className="relative z-20 mx-auto max-w-5xl px-6 text-center text-white sm:px-12">
          {/* Main Title with Scroll-Triggered Animation */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.h1
              className="mb-6 font-marcellus text-4xl font-bold leading-tight sm:text-6xl md:text-7xl lg:text-8xl"
              style={{
                background: 'linear-gradient(135deg, #c99b24, #bc9226, #d1ac3e, #EF6F1F)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px rgba(201, 155, 36, 0.5)',
              }}
              animate={{
                textShadow: [
                  '0 0 30px rgba(201, 155, 36, 0.5)',
                  '0 0 50px rgba(201, 155, 36, 0.8)',
                  '0 0 30px rgba(201, 155, 36, 0.5)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Diwali Mahotsav 2025
            </motion.h1>
          </motion.div>

          {/* Subtitle with Typewriter Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p
              className="mb-6 font-satoshi-medium text-xl font-semibold sm:text-3xl lg:text-4xl"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f3f4f6, #e5e7eb)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              A Celebration of Lights, Devotion & Festivities
            </motion.p>
          </motion.div>

          {/* Event Details */}
          <motion.div
            className="mx-auto mb-12 max-w-4xl font-satoshi-regular text-base sm:text-lg lg:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="mb-3 text-2xl font-bold text-primary">October 17-21, 2025</p>
            <p className="mb-3 text-lg">
              Special Events: 24-Hour Akhand Ramayan Paath (Oct 11) & Govardhan Pooja (Oct 26)
            </p>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            className="mt-16 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Link
                href="#register"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-button px-10 py-4 font-marcellus text-lg font-bold uppercase tracking-wider text-white shadow-2xl transition-all duration-300 hover:shadow-primary/25"
              >
                <span className="relative z-10">Register Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold to-brightGold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Link
                href="#schedule"
                className="group relative overflow-hidden rounded-2xl border-2 border-white/30 bg-white/10 px-10 py-4 font-marcellus text-lg font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-primary hover:bg-primary/10"
              >
                <span className="relative z-10">View Schedule</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
