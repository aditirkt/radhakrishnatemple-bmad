'use client';

import { useEffect, useState } from 'react';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShadButton } from '@/components/ui/shad-button';
import { cn } from '@/utils/tailwind';

const ticketDetails = [
  {
    id: 1,
    title: 'Onstage Solo Contest',
    price: '$25',
    description: 'Participation fee per contest.',
  },
  {
    id: 2,
    title: 'Group Contest (Dance & Singing)',
    price: '$20',
    description: 'Fee per participant in the group.',
  },
  {
    id: 3,
    title: 'All Other Contests',
    price: '$15',
    description: 'Participation fee per contest.',
  },
  {
    id: 4,
    title: 'Entry Fee for Guests',
    price: '$5',
    description: 'For each accompanying guest (children above 5 years, youth, and adults) for the Onstage contest.',
  },
];

const bundlePackages = [
  {
    id: 1,
    title: 'BUNDLE PACKAGE 1',
    discount: '10%',
    detail: 'Register for any 3 contests for the same participant',
  },
  {
    id: 2,
    title: 'BUNDLE PACKAGE 2',
    discount: '15%',
    detail: 'Register for any 5 contests for the same participant',
  },
  {
    id: 3,
    title: 'BUNDLE PACKAGE 3',
    discount: '25%',
    detail: 'Register for any 7 contests for the same participant',
  },
];

export default function Register() {
  const showBundlePackages = false; // Hidden for now
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const countToDate = new Date('2026-01-10T00:00:00-06:00');

    const updateCounter = () => {
      const currentDate = new Date();
      const timeBetweenDates = Math.max(0, Math.floor((countToDate.getTime() - currentDate.getTime()) / 1000));

      const seconds = timeBetweenDates % 60;
      const minutes = Math.floor(timeBetweenDates / 60) % 60;
      const hours = Math.floor(timeBetweenDates / 3600) % 24;
      const days = Math.floor(timeBetweenDates / (3600 * 24));

      setCountdown({ days, hours, minutes, seconds });
    };

    updateCounter();
    const intervalId = setInterval(updateCounter, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const handleRegisterClick = () => {
    window.location.href = 'https://www.tickettailor.com/events/sanskritirkt2026/1919919';
  };

  const formatTime = (value: number) => String(value).padStart(2, '0');

  return (
    <section id="register" className="py-12 md:py-16 bg-gradient-to-b from-white50 to-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-marcellus text-heading mb-3 tracking-tight">
            Registration Closing In
          </h2>
          <div className="w-20 h-0.5 bg-primary/20 mx-auto mt-3" />
        </div>

        {/* Countdown Timer Section */}
        <div className="flex justify-center gap-3 md:gap-6 mb-10 md:mb-12">
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Minutes', value: countdown.minutes },
            { label: 'Seconds', value: countdown.seconds },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="flex gap-0.5 mb-2">
                <div className="timer-card">
                  <div className="timer-number">{formatTime(item.value)[0]}</div>
                </div>
                <div className="timer-card">
                  <div className="timer-number">{formatTime(item.value)[1]}</div>
                </div>
              </div>
              <div className="text-xs font-satoshi-medium text-primary-text/50 uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Ticket Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-10 md:mb-12">
          {ticketDetails.map((ticket) => (
            <Card
              key={ticket.id}
              className="group flex flex-col h-full border-dark-beige/30 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="text-center pb-2 px-4 pt-4">
                <CardTitle className="text-base md:text-lg font-marcellus text-heading leading-tight mb-1">
                  {ticket.title}
                </CardTitle>
                <div className="text-2xl md:text-3xl font-marcellus text-primary mt-2 mb-1">{ticket.price}</div>
              </CardHeader>
              <CardContent className="flex-grow pb-2 px-4">
                <CardDescription className="text-xs md:text-sm text-primary-text/60 font-satoshi-regular leading-relaxed text-center">
                  {ticket.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-0 px-4 pb-4">
                <ShadButton
                  onClick={handleRegisterClick}
                  variant="default"
                  className="w-full rounded-lg bg-heading hover:bg-heading/90 text-white font-satoshi-bold py-3 text-sm transition-all duration-200"
                >
                  Register Now
                </ShadButton>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Early Bird Discount Section */}
        <Card className="mb-10 md:mb-12 border-primary/20 bg-gradient-to-br from-primary/5 to-white">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="inline-block px-3 py-1.5 bg-primary/10 rounded-full mb-4">
              <span className="text-xs font-satoshi-bold text-primary uppercase tracking-wider">Limited Time</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-2">Early Bird Discount</h2>
            <p className="text-base md:text-lg text-primary-text font-satoshi-regular">
              20% Off (until December 20th, 2025)
            </p>
          </CardContent>
        </Card>

        {/* Bundle Packages Section - Hidden for now */}
        {showBundlePackages && (
          <div className="mb-10 md:mb-12">
            <div className="text-center mb-8 md:mb-10">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-marcellus text-heading mb-2 tracking-tight">
                Discounted Bundle Packages
              </h2>
              <p className="text-sm md:text-base text-primary-text/60 font-satoshi-regular max-w-2xl mx-auto">
                Register under the specific Bundle package to get the discount.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto">
              {bundlePackages.map((bundle, index) => (
                <Card
                  key={bundle.id}
                  className={cn(
                    'group relative overflow-hidden border-dark-beige/30 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1',
                    index === 1 && 'md:scale-105 md:z-10 border-primary/30',
                  )}
                >
                  {index === 1 && (
                    <div className="absolute top-0 right-0 bg-primary text-white px-3 py-0.5 text-xs font-satoshi-bold uppercase tracking-wider">
                      Popular
                    </div>
                  )}
                  <CardHeader className="text-center pb-2 px-4 pt-4">
                    <CardTitle className="text-base md:text-lg font-marcellus text-heading mb-2">
                      {bundle.title}
                    </CardTitle>
                    <div className="text-3xl md:text-4xl font-marcellus text-primary mb-1">{bundle.discount}</div>
                    <div className="text-xs uppercase tracking-wider text-primary-text/50 font-satoshi-medium mb-2">
                      Discount
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2 px-4">
                    <CardDescription className="text-xs md:text-sm text-primary-text/60 font-satoshi-regular text-center leading-relaxed">
                      {bundle.detail}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0 px-4 pb-4">
                    <ShadButton
                      onClick={handleRegisterClick}
                      variant="default"
                      className={cn(
                        'w-full rounded-lg font-satoshi-bold py-3 text-sm transition-all duration-200',
                        index === 1
                          ? 'bg-primary hover:bg-primary/90 text-white'
                          : 'bg-heading hover:bg-heading/90 text-white',
                      )}
                    >
                      Register Now
                    </ShadButton>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Deadlines Section */}
        <Card className="border-dark-beige/30 bg-white/50">
          <CardContent className="pt-8 pb-8 text-center">
            <h3 className="text-xl md:text-2xl font-marcellus text-heading mb-6">Deadlines to Register</h3>
            <div className="space-y-3 max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-2 p-3 bg-white50/50 rounded-lg">
                <p className="text-sm md:text-base text-primary-text font-satoshi-regular">
                  Scheduled On-Stage & Off-Stage Contests:
                </p>
                <span className="text-base md:text-lg text-heading font-satoshi-bold">January 10th, 2026</span>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-2 p-3 bg-white50/50 rounded-lg">
                <p className="text-sm md:text-base text-primary-text font-satoshi-regular">
                  Walk-In/Off-Stage Contests:
                </p>
                <span className="text-base md:text-lg text-heading font-satoshi-bold">January 25th, 2026</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx>{`
        .timer-card {
          position: relative;
          width: 44px;
          height: 56px;
          background: white;
          border: 1px solid rgba(41, 25, 0, 0.08);
          border-radius: 6px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        @media (min-width: 768px) {
          .timer-card {
            width: 52px;
            height: 64px;
          }
        }

        .timer-number {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.5rem;
          font-weight: 700;
          color: #291900;
          font-family: 'Satoshi-Bold', sans-serif;
        }

        @media (min-width: 768px) {
          .timer-number {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
}
