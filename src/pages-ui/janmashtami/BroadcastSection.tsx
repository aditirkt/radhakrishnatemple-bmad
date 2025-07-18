const BroadcastSection = () => (
  <section className="py-20 bg-primaryLight relative overflow-hidden">
    {/* Background decorative elements */}
    <div className="absolute inset-0">
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-primary/3 rounded-full blur-2xl"></div>
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-primary font-satoshi-medium text-sm">Live Broadcast</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-primary mb-6 leading-tight">
          Join the Celebration
          <span className="block text-2xl md:text-3xl lg:text-4xl font-satoshi-regular text-primary/70 mt-2">
            Live from Radha Krishna Temple
          </span>
        </h2>

        <p className="text-primary/80 font-satoshi-regular text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience the divine energy of Janmashtami 2025 from anywhere in the world. Watch our live broadcast and be
          part of this sacred celebration.
        </p>
      </div>

      {/* Broadcast Container */}
      <div className="max-w-4xl mx-auto">
        <div className="relative group">
          {/* Main broadcast frame */}
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-200/20">
            {/* YouTube iframe */}
            <div className="aspect-video w-full relative">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/7cjKnvPkbtE?si=jQ1KVA3VxGOjWTTY&autoplay=1&mute=1"
                title="Janmashtami 2025 Live Broadcast"
                className="w-full h-full rounded-t-3xl"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            {/* Broadcast info overlay */}
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-2xl px-4 py-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-white font-satoshi-medium text-sm">LIVE On Aug 16th (Saturday)</span>
            </div>
          </div>

          {/* Decorative elements around the frame */}
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-full opacity-60"></div>
          <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-gradient-to-br from-primary/70 to-primary rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  </section>
);

export default BroadcastSection;
