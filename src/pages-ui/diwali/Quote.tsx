import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Quote() {
  const containerRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  const isInView = useInView(quoteRef, { once: true, margin: '-50px' });

  // Ensure client-side rendering to prevent hydration issues
  useEffect(() => {
    setIsClient(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.6, 0.4]);

  // Smooth spring animations
  const springBackgroundY = useSpring(backgroundY, { stiffness: 100, damping: 30 });
  const springBackgroundOpacity = useSpring(backgroundOpacity, { stiffness: 100, damping: 30 });

  // Refined animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-heading via-primaryDark to-heading"
    >
      {/* Sophisticated Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          y: springBackgroundY,
          opacity: springBackgroundOpacity,
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/fireworks.webp')`,
            filter: 'brightness(0.4) contrast(1.1)',
          }}
        />
      </motion.div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201, 155, 36, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div ref={quoteRef} className="max-w-4xl mx-auto">
          {isClient ? (
            <motion.div
              className="relative"
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {/* Quote Card */}
              <motion.div
                className="relative bg-heading/80 backdrop-blur-xl rounded-2xl border border-primary/20 p-12 lg:p-16 shadow-2xl"
                variants={scaleIn}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                style={{
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.4),
                    0 0 0 1px rgba(201, 155, 36, 0.1),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `,
                }}
              >
                {/* Elegant Quote Mark */}
                <motion.div
                  className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-primary/20 to-gold/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-primary/20"
                  variants={fadeInUp}
                >
                  <span className="text-2xl text-primary font-serif">&ldquo;</span>
                </motion.div>

                {/* Quote Text */}
                <motion.blockquote
                  className="relative text-2xl lg:text-3xl font-satoshi-medium text-white/95 leading-relaxed mb-8 pl-8"
                  variants={fadeInUp}
                >
                  <span className="block mb-4 text-white/95">
                    Diwali is not just about external lights, but about lighting the lamp of knowledge within our
                    hearts.
                  </span>
                  <span className="block text-white/80">
                    When we light diyas, we should also light the lamp of wisdom, compassion, and devotion in our souls.
                  </span>
                </motion.blockquote>

                {/* Author Section */}
                <motion.div
                  className="flex items-center justify-between pt-6 border-t border-primary/20"
                  variants={fadeInUp}
                >
                  <div>
                    <cite className="font-satoshi-bold text-lg text-gold not-italic">Swami Mukundananda</cite>
                    <p className="text-sm text-white/70 mt-1">Spiritual Teacher & Author</p>
                  </div>

                  {/* Decorative Element */}
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                </motion.div>

                {/* Subtle Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-transparent to-gold/10 pointer-events-none" />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-primary/10 to-gold/10 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <motion.div
                className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-gold/10 to-primary/10 rounded-full blur-xl"
                animate={{
                  scale: [1.1, 1, 1.1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              />
            </motion.div>
          ) : (
            <div className="relative">
              {/* Static fallback */}
              <div className="relative bg-heading/80 backdrop-blur-xl rounded-2xl border border-primary/20 p-12 lg:p-16 shadow-2xl">
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-primary/20 to-gold/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-primary/20">
                  <span className="text-2xl text-primary font-serif">&ldquo;</span>
                </div>

                <blockquote className="relative text-2xl lg:text-3xl font-satoshi-medium text-white/95 leading-relaxed mb-8 pl-8">
                  <span className="block mb-4 text-white/95">
                    Diwali is not just about external lights, but about lighting the lamp of knowledge within our
                    hearts.
                  </span>
                  <span className="block text-white/80">
                    When we light diyas, we should also light the lamp of wisdom, compassion, and devotion in our souls.
                  </span>
                </blockquote>

                <div className="flex items-center justify-between pt-6 border-t border-primary/20">
                  <div>
                    <cite className="font-satoshi-bold text-lg text-gold not-italic">Swami Mukundananda</cite>
                    <p className="text-sm text-white/70 mt-1">Spiritual Teacher & Author</p>
                  </div>
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
