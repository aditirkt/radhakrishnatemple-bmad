"use client";

import Image from "next/image";

import { DonationForm } from "@/pages-ui/make-donation/donation-form";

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
            <Image
              src="/images/flood-placeholder.jpg" // Replace with actual image if available
              alt="Flood Relief Hero"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Event Description */}
          <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d5a] mb-2">Waves of Hope: Texas Flood Aid</h2>
          <p className="text-gray-700 mb-4">
            In the wake of the catastrophic flash flooding that has devastated the Texas Hill Country on July 4, 2025, claiming over 50 lives and leaving many more missing, including numerous children. The floods, which struck on July 4th, caused the Guadalupe River to surge dramatically, resulting in widespread destruction of homes and infrastructure. The scale of the devastation is immense, with search and rescue operations continuing around the clock.
          </p>
          <p className="text-gray-700">
            Your support can help provide urgent supplies, clean water, health support, and dignity to flood survivors. Join us in making a difference.
          </p>
        </div>

        {/* Right/Sidebar Column */}
        <div className="w-full md:w-[400px] flex-shrink-0">
          <div className="sticky top-24">
            <DonationForm />
          </div>
        </div>
      </div>
    </div>
  );
} 
