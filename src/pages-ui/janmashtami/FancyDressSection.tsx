const FancyDressSection = () => (
  <section className="py-16 bg-white50">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-marcellus text-primary mb-4">Fancy Dress Applications</h2>
          <p className="text-primary font-satoshi-regular mb-8 max-w-xl mx-auto lg:mx-0">
            Join the fun at Janmashtami 2025! Register now for our fancy dress competition and showcase your creative
            costume ideas.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf0GL3zMA9mPHm31ydReDD-EfLh3M2SjLAnemJCPuCYabTf-w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-white font-marcellus px-8 py-4 rounded-md text-lg shadow-lg transition hover:bg-gold/80"
          >
            Sign up now
          </a>
        </div>
        <div className="lg:w-1/2">
          <img
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/fancy-dress.jpg`}
            alt="Fancy Dress Competition"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

export default FancyDressSection;
