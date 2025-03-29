'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Define TypeScript interface for instructor data
interface Instructor {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  link: string;
}

export const InstructorsSection = () => {
  // Instructors data
  const instructors: Instructor[] = [
    {
      id: 1,
      name: 'Sophie Moore',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'Sophie specializes in Hatha and Vinyasa yoga with over 8 years of teaching experience. Her classes focus on proper alignment and mindful movement.',
      link: '/instructors/sophie-moore',
    },
    {
      id: 2,
      name: 'Emily Woods',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'Emily brings a calming presence to her Yin and Restorative yoga classes. She guides students through gentle practices that promote deep relaxation and healing.',
      link: '/instructors/emily-woods',
    },
    {
      id: 3,
      name: 'Danna Smith',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'Danna is passionate about making yoga accessible to everyone. Her energetic teaching style combines traditional practices with modern approaches.',
      link: '/instructors/danna-smith',
    },
    {
      id: 4,
      name: 'Michael Jones',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'Michael specializes in power yoga and meditation. His classes combine physical challenge with mindfulness techniques for a holistic practice.',
      link: '/instructors/michael-jones',
    },
    {
      id: 5,
      name: 'Jennifer Lee',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'Jennifer brings 10+ years of experience teaching yoga around the world. Her approach emphasizes the connection between breath and movement.',
      link: '/instructors/jennifer-lee',
    },
    {
      id: 6,
      name: 'David Kumar',
      role: 'YOGA INSTRUCTOR',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/center-image.webp`,
      bio: 'David combines traditional yoga philosophy with modern teaching methods. His classes are known for their perfect balance of challenge and accessibility.',
      link: '/instructors/david-kumar',
    },
  ];

  return (
    <section id="instructors_section" className="py-16 md:py-20 lg:py-24 bg-white50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* Decorative element */}
          <div className="relative w-24 h-1 bg-primary mb-6 mx-auto">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-primary"></div>
          </div>
          <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-4 text-black">
            Our instructors
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Experienced and passionate yoga teachers dedicated to guiding you on your wellness journey through authentic
            practices and personalized instruction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {instructors.map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Instructor card component with plus button functionality
const InstructorCard = ({ instructor }: { instructor: Instructor }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Instructor Image */}
      <div className="relative overflow-hidden aspect-[3/4] mb-4">
        <Image
          src={instructor.image}
          alt={instructor.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Plus button */}
        <Link href={instructor.link}>
          <div
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary shadow-md flex items-center justify-center z-10 cursor-pointer transition-transform duration-300 hover:scale-110"
            aria-label={`Learn more about ${instructor.name}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
        </Link>

        {/* Hover overlay (optional) */}
        <div
          className={`absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        ></div>
      </div>

      {/* Instructor Name and Role */}
      <h3 className="text-2xl font-[Marcellus] text-primary">{instructor.name}</h3>
      <p className="text-sm font-medium tracking-wider text-gray-600">{instructor.role}</p>
    </div>
  );
};

export default InstructorsSection;
