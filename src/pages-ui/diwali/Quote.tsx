import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { useRef } from 'react';


const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';


export default function Quote() {
  const containerRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(quoteRef, { once: true, margin: '-50px' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.4, 0.3]);

  // Smooth spring animations
  const springBackgroundY = useSpring(backgroundY, { stiffness: 100, damping: 30 });
  const springBackgroundOpacity = useSpring(backgroundOpacity, { stiffness: 100, damping: 30 });

  // Clean animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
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
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.98 },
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
    <section ref={containerRef} className="relative py-32 lg:py-40 overflow-hidden bg-white50">
      {/* Clean Background */}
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
            backgroundImage: `url('${IMAGE_BASE_PATH}/diwali/diyas.JPG')`,
            filter: 'brightness(0.6) contrast(1.1) saturate(1.0)',
          }}
        />
        {/* Clean gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/15" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div ref={quoteRef} className="max-w-5xl mx-auto">
          <motion.div
            className="relative"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {/* Clean Quote Card */}
            <motion.div
              className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-12 lg:p-16 shadow-2xl border border-white/30"
              variants={scaleIn}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
              }}
              style={{
                boxShadow: `
                  0 32px 64px -12px rgba(0, 0, 0, 0.15),
                  0 0 0 1px rgba(255, 255, 255, 0.1),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `,
              }}
            >
              {/* Minimal Quote Mark */}
              <motion.div className="mb-6" variants={fadeInUp}>
                <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-gold/10 rounded-xl flex items-center justify-center">
                  <span className="text-2xl text-primary font-serif">&ldquo;</span>
                </div>
              </motion.div>

              {/* Clean Quote Text */}
              <motion.blockquote
                className="relative text-xl lg:text-2xl xl:text-3xl font-marcellus text-heading leading-relaxed mb-8"
                variants={fadeInUp}
              >
                <span className="block mb-4 text-heading">
                  Diwali is not just about external lights, but about lighting the lamp of knowledge within our hearts.
                </span>
                <span className="block text-heading/80 text-lg lg:text-xl xl:text-2xl font-satoshi-light">
                  When we light diyas, we should also light the lamp of wisdom, compassion, and devotion in our souls.
                </span>
              </motion.blockquote>

              {/* Clean Author Section */}
              <motion.div className="flex items-center gap-6 pt-8 border-t border-heading/10" variants={fadeInUp}>
                <div className="w-12 h-px bg-gradient-to-r from-primary to-gold" />
                <div>
                  <cite className="font-satoshi-bold text-lg text-heading not-italic">Swami Mukundananda</cite>
                  <p className="text-sm text-heading/60 mt-1 font-satoshi-regular">Spiritual Teacher & Author</p>
                </div>
              </motion.div>

              {/* Subtle accent */}
              <div className="absolute top-8 right-8 w-2 h-2 bg-primary/20 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
