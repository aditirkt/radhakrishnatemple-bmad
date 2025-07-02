const BroadcastSection = () => (
  <section className="py-16 bg-white50">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-marcellus text-primary mb-8">Online Broadcast</h2>
      <p className="text-primary font-satoshi-regular mb-6 max-w-xl mx-auto">
        Join the celebrations from anywhere! Watch the live broadcast of Janmashtami 2025 below.
      </p>
      <div className="w-full max-w-2xl mx-auto aspect-video bg-primaryLight rounded-3xl shadow-lg flex items-center justify-center relative overflow-hidden">
        <img
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/live-broadcast.jpg`}
          alt="Live Broadcast Setup"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <span className="text-primary font-marcellus text-xl relative z-10">Livestream coming soon...</span>
      </div>
    </div>
  </section>
);

export default BroadcastSection;
