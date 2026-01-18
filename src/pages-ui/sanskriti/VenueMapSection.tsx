'use client';

const venueMapPdf = encodeURIComponent("Venue map 2026.pdf");

export default function VenueMapSection() {
  return (
    <section id="venue-map" className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 relative max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-heading mb-4 tracking-tight">
            Venue Map
          </h2>
          <div className="w-24 h-0.5 bg-primary/40 mx-auto" />
        </div>

        {/* PDF Container */}
        <div className="w-full max-w-5xl mx-auto">
          <div className="w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-[4/3]">
            <iframe
              src={`/sanskriti/${venueMapPdf}#toolbar=1&navpanes=0&scrollbar=1`}
              className="w-full h-full"
              title="Venue Map 2026"
            />
          </div>
          <a
            href={`/sanskriti/${venueMapPdf}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 md:mt-4 text-primary hover:text-primary/80 underline text-sm md:text-base font-satoshi-medium text-center"
          >
            Open in new tab / Download
          </a>
        </div>
      </div>
    </section>
  );
}
