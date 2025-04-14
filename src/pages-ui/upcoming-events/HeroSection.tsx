import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [bgImage, setBgImage] = useState('');

  useEffect(() => {
    const handleResize = () => {
      const newImage =
        window.innerWidth < 640
          ? `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/upcoming-events-banner.jpg`
          : `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/upcoming-events-banner.jpg`;
      console.log('Image URL:', newImage);
      setBgImage(newImage);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      className="relative h-[650px] flex lg:items-center sm:items-end justify-end bg-cover bg-center rounded-b-[50px] px-4 sm:px-12"
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : 'none',
      }}
    >
      <div className="absolute inset-0 bg-black/50 rounded-b-[50px]"></div>
      <div className="text-white max-w-4xl px-6 sm:px-12 bottom-16 lg:bottom-0 absolute left-0 right-0 lg:relative sm:bottom-16 text-center sm:text-left">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight font-marcellus text-brightGold">
          Upcoming Events
        </h1>
        <p className="text-lg sm:text-xl mb-6">
          Join us for weekly satsangs, festival celebrations, and other events specially provided for your mental and
          spiritual growth and well being! Check out our upcoming events for more information and Click on the Calendar
          to get it added to your personal calendar! Don&apos;t forget to check out our &quot;Classes and Workshop&quot;
          calendar as well!
        </p>
      </div>
    </section>
  );
}
