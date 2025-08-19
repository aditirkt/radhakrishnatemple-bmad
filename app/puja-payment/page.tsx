'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Sponsorship from '@/pages-ui/puja-payment/sponsorship';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
//import Registration from '@/pages-ui/puja-payment/registration';
import HeroSection from '@/pages-ui/puja-payment/HeroSection';

function PujaPaymentContent() {
  const searchParams = useSearchParams();
  const pujaType = searchParams.get('puja-type');

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      {/* <Registration /> */}
      <section className="bg-primaryLight py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center" data-aos="fade-up">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primaryDark/30 to-primary/30 rounded-full border border-primaryDaark/40 mb-8">
              <span className="text-black text-sm font-medium">Essential Information</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 text-marcellus">Pooja Items</h2>
            <p className="text-xl text-black max-w-3xl mx-auto leading-relaxed mb-8">
              Click on the specific pooja to see the list of items you should bring for conducting the pooja.
            </p>
            <a
              href="https://www.radhakrishnatemple.net/pooja-items"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-primary to-gold text-white font-bold rounded-2xl hover:from-gold hover:to-primary transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View Pooja Items List
            </a>
          </div>
        </div>
      </section>
      <Sponsorship pujaType={pujaType} />
      <Footer />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PujaPaymentContent />
    </Suspense>
  );
}
