'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export const YogaScheduleWidget = () => {
  // This effect will run after the component mounts
  useEffect(() => {
    // WellnessLiving might need to reinitialize if their script loads after our component
    // This is only needed if you experience issues with the widget not displaying
    // Use type assertion to access the dynamically added property
    const wellnessWindow = window as any;
    if (wellnessWindow.wlInitSkin) {
      wellnessWindow.wlInitSkin();
    }
  }, []);

  return (
    <section id="yoga_schedule" className="bg-white py-12 md:py-16 lg:py-20 relative text-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Decorative element */}
        <div className="relative w-24 h-1 bg-primary mb-6 mx-auto">
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-primary"></div>
        </div>
        <h2
          data-aos="fade-up"
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-4"
        >
          Online Booking
        </h2>
        <p data-aos="fade-up" className="text-center text-gray-700 max-w-2xl mx-auto text-lg">
          Reserve your spot instantly for any of our yoga sessions and wellness programs
        </p>
        <div data-aos="fade-up" className="relative mb-12">
          {/* WellnessLiving Widget Container */}
          <div className="w-full">
            {/* BEGIN WELLNESSLIVING WIDGET */}
            <div
              className="wl-widget rounded-[30px] overflow-hidden"
              {...{ data: 'k_skin=178461&amp;k_business=351406' }}
            ></div>

            {/* WellnessLiving Attribution - maintaining their required branding */}
            <div className="flex justify-end mt-4">
              <a href="https://www.wellnessliving.com/fitness/" rel="nofollow" className="inline-block">
                <img
                  src="https://d1v4s90m0bk5bo.cloudfront.net/E/S.png"
                  alt="Fitness management software"
                  height="39"
                  width="267"
                  className="h-10 w-auto"
                />
              </a>
            </div>
            {/* END WELLNESSLIVING WIDGET */}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-lg mb-6">Book your yoga session today and begin your wellness journey with us.</p>
            <a
              href="https://www.wellnessliving.com/rs/schedule/premyoga?k_business=351406&uid=55617842"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white py-3 px-8 rounded-md hover:bg-primaryDark transition-colors duration-300 font-medium"
            >
              View Full Schedule
            </a>
          </div>
        </div>
      </div>

      {/* WellnessLiving Script - Using Next.js Script component for proper loading */}
      <Script
        src="https://www.wellnessliving.com/rs/skin-widget-static.js"
        strategy="lazyOnload"
        onLoad={() => {
          // Script has loaded successfully
          console.log('WellnessLiving widget script loaded');
        }}
      />
    </section>
  );
};
