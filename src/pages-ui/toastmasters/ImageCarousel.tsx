const images = Array.from({ length: 15 }, (_, i) => ({
  src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/toastmasters/Gallery-${i + 1}.webp`,
  alt: `Toastmasters Gallery Image ${i + 1}`,
}));

export default function ImageCarousel() {
  // Duplicate images for seamless loop
  const marqueeImages = [...images, ...images];

  return (
    <section className="py-12 md:py-20 bg-white50 relative overflow-hidden">
      <div className="container mx-auto px-4 w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-center gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark mb-8">
          <div className="max-w-3xl text-center lg:text-right">
            <h2 className="font-marcellus text-[28px] md:text-[40px] lg:text-[45px] leading-tight">
              Speaking with Confidence:
              <br />
              <span className="text-primary md:text-primary underline italic"> Moments</span> to Remember
            </h2>
          </div>
          <div className="max-w-4xl text-center lg:text-left">
            <p className="max-w-[533px] mt-0 mb-8 md:mb-[54px] text-[16px] md:text-[18px] font-medium leading-[160%]">
              Experience the empowering journey at <strong>RKT Toastmasters Junior Gavel Club</strong> through our
              public speaking events, leadership workshops, and club celebrations. From the first{' '}
              <strong>icebreaker speech</strong> to inspiring <strong>leadership moments</strong>, every photo captures
              growth, confidence, and community. Relive these highlights and be inspired!
            </p>
          </div>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-4 md:gap-6 animate-marquee whitespace-nowrap w-max items-center">
            {marqueeImages.map((img, idx) => (
              <div
                key={img.src + idx}
                className="relative rounded-[30px] md:rounded-[50px] overflow-hidden bg-primaryLight flex items-center justify-center gallery-image-container min-w-[200px] h-auto max-h-[160px]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="rounded-[30px] md:rounded-[50px] h-auto w-auto object-contain bg-primaryLight gallery-image block max-h-[160px]"
                />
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
          }
          @media (max-width: 768px) {
            .animate-marquee {
              animation: marquee 40s linear infinite;
              -webkit-animation: marquee 40s linear infinite;
            }
          }
          @media (min-width: 768px) {
            .gallery-image-container {
              height: 280px !important;
              max-height: none !important;
            }
            .gallery-image {
              height: 280px !important;
              max-height: none !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
