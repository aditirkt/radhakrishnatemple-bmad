'use client';

import Image from 'next/image';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Holistic images representing all contests (chess, painting, rangoli, singing, dance, etc.)
const images = [
  { src: `${IMAGE_BASE_PATH}/sanskriti/chess2.jpg`, alt: 'Chess Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/painting.jpg`, alt: 'Painting Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/rangoli6.jpg`, alt: 'Rangoli Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/chalkart.jpg`, alt: 'Chalk Art Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/singing2.jpg`, alt: 'Singing Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/2.JPG`, alt: 'Dance Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/fancydress.jpg`, alt: 'Fancy Dress Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/speech4.jpg`, alt: 'Shloka Recitation Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`, alt: 'Speech Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/poster10.jpg`, alt: 'Poster Making Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/coloring3.jpg`, alt: 'Coloring Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/yoga.JPG`, alt: 'Yoga Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/carrom.jpg`, alt: 'Carrom Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/quiz.jpg`, alt: 'Quiz Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/violin.jpg`, alt: 'Instrument Playing Contest' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/1.JPG`, alt: 'Sanskriti Event' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/4.JPG`, alt: 'Sanskriti Event' },
  { src: `${IMAGE_BASE_PATH}/sanskriti/5.JPG`, alt: 'Sanskriti Event' },
];

export default function PhotoGallery() {
  // Duplicate images for seamless marquee loop
  const marqueeImages = [...images, ...images];

  return (
    <section id="photo-gallery" className="py-12 px-4 md:px-8 bg-primaryLight relative overflow-hidden">
      <div className="relative z-[1] mb-12 md:mb-16">
        <div className="text-center">
          <h2 className="font-marcellus text-[32px] md:text-[40px] lg:text-[45px] text-heading leading-tight mb-4">
            Photo Gallery
          </h2>
        </div>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-3 md:gap-4 animate-marquee whitespace-nowrap w-max items-center">
          {marqueeImages.map((img, idx) => (
            <div key={`${img.src}-${idx}`} className="relative flex-shrink-0 px-2 gallery-image-container">
              <div className="relative rounded-3xl overflow-hidden bg-white50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={600}
                  className="object-cover object-center h-48 sm:h-56 md:h-64 lg:h-96 w-auto rounded-3xl"
                  loading="lazy"
                  unoptimized={true}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
          -webkit-animation: marquee 60s linear infinite;
          animation-play-state: running !important;
          will-change: transform;
        }
        .animate-marquee:hover {
          animation-play-state: running !important;
        }
        @media (max-width: 768px) {
          .animate-marquee {
            animation: marquee 40s linear infinite;
            -webkit-animation: marquee 40s linear infinite;
            animation-play-state: running !important;
          }
        }
        .gallery-image-container {
          min-width: 200px;
          pointer-events: none;
        }
        .gallery-image-container > div {
          pointer-events: auto;
        }
        @media (min-width: 640px) {
          .gallery-image-container {
            min-width: 250px;
          }
        }
        @media (min-width: 768px) {
          .gallery-image-container {
            min-width: 300px;
          }
        }
        @media (min-width: 1024px) {
          .gallery-image-container {
            min-width: 350px;
          }
        }
      `}</style>
    </section>
  );
}
