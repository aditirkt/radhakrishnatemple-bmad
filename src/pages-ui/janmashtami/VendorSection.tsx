const VendorSection = () => (
  <section className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-marcellus text-primary mb-4">Vendor Applications</h2>
          <p className="text-primary font-satoshi-regular mb-8 max-w-xl mx-auto lg:mx-0">
            Showcase your products or services at Janmashtami 2025! Apply now to become a vendor and reach a vibrant
            community.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf0GL3zMA9mPHm31ydReDD-EfLh3M2SjLAnemJCPuCYabTf-w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-white font-marcellus px-8 py-4 rounded-md text-lg shadow-lg transition hover:bg-gold/80"
          >
            Vendor Application
          </a>
        </div>
        <div className="lg:w-1/2">
          <img
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/vendor-application.jpg`}
            alt="Event Registration"
            className="rounded-2xl shadow-lg w-full h-80 object-cover object-top"
          />
        </div>
      </div>
    </div>
  </section>
);

export default VendorSection;
