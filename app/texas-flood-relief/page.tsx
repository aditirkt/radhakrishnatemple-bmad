'use client';

//import Image from 'next/image';

// import { DonationForm } from "@/pages-ui/make-donation/donation-form";
// import { DonationForm } from '@/pages-ui/make-donation/donation-form';

export default function TexasFloodReliefPage() {
  return (
    <div className="bg-[#faf9f6] min-h-screen pb-12">
      {/* Hero Banner */}
      <div className="w-full h-64 md:h-80 bg-gradient-to-r from-blue-200 to-orange-100 flex items-center justify-center">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-[#2d2d5a]">
          Texas Hill Country <span className="text-orange-500">Flood Relief 2025</span>
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto mt-[-60px] flex flex-col md:flex-row gap-8 px-4">
        {/* Left/Main Column */}
        <div className="flex-1 bg-white rounded-2xl shadow-md p-6 md:p-10">
          {/* Event Image Placeholder */}
          <div className="w-full h-56 md:h-72 relative rounded-xl overflow-hidden mb-6">
            <img
              src="https://d11n2py6p6cfxh.cloudfront.net/Texas_floods_30885be770.png"
              alt="Flood Relief Hero"
              className="object-cover w-full h-full"
            />
          </div>
          {/* Event Description */}
          <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d5a] mb-2">Waves of Hope: Texas Flood Aid</h2>
          <p className="text-gray-700 mb-4">
            In the wake of the devastating flash flooding that has struck the Texas Hill Country on July 4, 2025,
            causing immense loss with over 130 precious lives lost and many others, including children, still unaccounted
            for. The floods, which occurred on July 4th, caused the Guadalupe River to rise dramatically, leading to
            extensive damage to homes and vital infrastructure. The magnitude of destruction is overwhelming, as rescue
            teams work tirelessly day and night.
          </p>
          <p className="text-gray-700 mb-4">
            To complement the ongoing relief efforts, Radha Krishna Temple of Dallas has initiated an urgent fundraising
            drive to provide immediate financial assistance to affected families during this challenging period. Your
            donations will directly support <span className="font-semibold">Emergency Supplies</span> including:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-4 pl-4">
            <li>Pure drinking water & water purification systems</li>
            <li>Ready-to-eat meals & shelf-stable food items</li>
            <li>Personal care kits (soap, toothpaste, sanitary items, diapers)</li>
            <li>Medical supplies & essential medications</li>
            <li>Fresh clothing, socks, undergarments</li>
            <li>Sanitation supplies (bleach, disinfectants, gloves, mops)</li>
            <li>Materials for mold removal</li>
            <li>Mobile medical clinic services</li>
            <li>Counseling support for trauma healing</li>
          </ul>
          <p className="text-gray-700 mb-4">
            The journey to rebuild will take time, and these families need ongoing support. Every donation, regardless
            of size, creates impact. Let&apos;s unite in service to help those affected and demonstrate our
            community&apos;s compassion.
          </p>
          <h3 className="text-xl font-bold text-[#2d2d5a] mb-2 text-center">How You Can Help:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-4 pl-4">
            <li>Make a donation of any amount</li>
            <li>Spread awareness about this campaign</li>
            <li>Create local fundraising initiatives</li>
          </ul>
          <div className="flex justify-center">
            <a
              href="https://www.radhakrishnatemple.net/donation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#bfa14a] hover:bg-[#a88d36] text-white font-semibold px-8 py-3 rounded-md text-lg transition-colors mt-2"
            >
              Donate Now
            </a>
          </div>
        </div>

        {/* Right/Sidebar Column */}
        {/* <div className="w-full md:w-[400px] flex-shrink-0 hidden md:block">
          <div className="sticky top-24">
            <iframe
              src="https://www.radhakrishnatemple.net/donation"
              title="Donate to Radha Krishna Temple"
              className="w-full h-[700px] rounded-2xl border border-gray-200 shadow-md"
              frameBorder="0"
              scrolling="yes"
            ></iframe>
          </div>
        </div> */}
      </div>

      {/* Volunteer Section */}
      <section className="bg-[#faf9f6] py-16 flex justify-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-center gap-8 px-4">
          {/* Left Images */}
          <div className="hidden md:flex flex-col gap-4 flex-1 max-w-xs">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-1.jpg`}
                alt="Volunteers serving food"
                className="object-cover w-full h-36 md:h-40"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-2.jpg`}
                alt="Volunteers group"
                className="object-cover w-full h-36 md:h-40"
              />
            </div>
          </div>
          {/* Center Content */}
          <div className="flex-1 text-center md:px-8 order-2 md:order-none">
            <div className="text-lg text-[#bfa14a] font-semibold mb-2">SERVE, GROW, INSPIRE!</div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#2d2d5a] mb-4">
              Volunteer For
              <br />
              Texas Hill Country Flood Relief 2025
            </h2>
            <p className="text-gray-700 mb-6 max-w-xl mx-auto">
              Join us as a volunteer! Serve selflessly, grow spiritually, and help create a life-changing experience for
              yourself and others.
            </p>
            <a
              href="https://jkyog.volunteerlocal.com/volunteer/?id=102289"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#bfa14a] hover:bg-[#a88d36] text-white font-semibold px-8 py-3 rounded-md text-lg transition-colors"
            >
              Sign up today!
            </a>
          </div>
          {/* Right Images */}
          <div className="hidden md:flex flex-col gap-4 flex-1 max-w-xs">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-3.jpg`}
                alt="Earth is sacred"
                className="object-cover w-full h-36 md:h-40"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-4.jpg`}
                alt="Volunteer Now"
                className="object-cover w-full h-36 md:h-40"
              />
            </div>
          </div>

          {/* Mobile Images */}
          <div className="flex md:hidden flex-row flex-wrap justify-center gap-4 mb-8 order-1">
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-1.jpg`}
              alt="Volunteers serving food"
              className="rounded-2xl shadow-md object-cover w-36 h-24"
            />
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-2.jpg`}
              alt="Volunteers group"
              className="rounded-2xl shadow-md object-cover w-36 h-24"
            />
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-3.jpg`}
              alt="Earth is sacred"
              className="rounded-2xl shadow-md object-cover w-36 h-24"
            />
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/fundraier-Volunteer-4.jpg`}
              alt="Volunteer Now"
              className="rounded-2xl shadow-md object-cover w-36 h-24"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
