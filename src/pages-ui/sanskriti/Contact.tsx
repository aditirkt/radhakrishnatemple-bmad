'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MessageSquare } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    gsap.set([titleRef.current, ...cardsRef.current], {
      opacity: 0,
      y: 30,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }).to(
      cardsRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.15,
      },
      '-=0.5',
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

  const contactItems = [
    {
      icon: Phone,
      label: 'Phone',
      value: '469-795-9130',
      href: 'tel:469-795-9130',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'SanskritiRKT@jkyog.org',
      href: 'mailto:SanskritiRKT@jkyog.org',
    },
    {
      icon: MessageSquare,
      label: 'Contact Form',
      value: 'Get in touch',
      href: 'https://www.radhakrishnatemple.net/balmukund-questions',
      external: true,
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-12 md:py-16 bg-primaryLight">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 ref={titleRef} className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-8">
          Get in Touch
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group bg-white border border-dark-beige/20 rounded-lg p-5 md:p-6 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-primaryLight flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                    <Icon className="w-4 h-4 text-primary-text group-hover:text-primary transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-xs uppercase tracking-wider text-primary-text/60 font-satoshi-medium mb-1">
                  {item.label}
                </h3>
                <p className="text-base font-satoshi-medium text-heading group-hover:text-primary transition-colors duration-300">
                  {item.value}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
