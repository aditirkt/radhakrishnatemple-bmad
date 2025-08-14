const FancyDressSection = () => {
  return (
    <section className="py-16 bg-white50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-marcellus text-primary mb-4">Fancy Dress Competition</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-amber-800 font-medium mb-2">⚠️ Registration Closed</p>
              <p className="text-amber-700 text-sm">
                Online registration for the Fancy Dress Competition is now closed.
                <br />
                <strong>Walk-in registrations only</strong> - Come to the event venue to participate!
              </p>
            </div>
            <p className="text-primary font-satoshi-regular mb-8 max-w-xl mx-auto lg:mx-0">
              Join the fun at Janmashtami 2025! Showcase your creative costume ideas in our exciting fancy dress
              competition.
              <br />
              <span className="text-sm text-gray-600 mt-2 block">
                • Age groups: 0-3, 4-5, 6-8, 9-17 years
                <br />
                • $10 registration fee (payable at venue)
                <br />• Prizes for winners in each category
              </span>
            </p>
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
};

export default FancyDressSection;
