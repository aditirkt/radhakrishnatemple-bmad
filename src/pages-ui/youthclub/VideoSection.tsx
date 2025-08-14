export default function VideoSection() {
  return (
    <section className="pt-24 bg-gradient-to-br from-white50 to-white/30" id="learn-more-video">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-heading/8 text-heading text-sm font-satoshi-medium rounded-full border border-heading/15 mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              Watch & Learn
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-heading mb-8 tracking-tight leading-tight">
              Learn More About Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-heading to-heading/70">
                Youth Club
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-heading/70 font-satoshi-medium leading-relaxed max-w-4xl mx-auto">
              Watch this video to discover how our youth club program transforms young lives and builds future leaders.
              Experience the energy and passion that drives our community forward.
            </p>
          </div>

          {/* Video Container */}
          <div className="relative w-full max-w-5xl mx-auto mb-20">
            {/* Main Video Container */}
            <div className="relative group">
              {/* Video Background Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-heading/20 to-heading/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              {/* Video Container */}
              <div className="relative pb-[56.25%] h-0 rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 backdrop-blur-sm transform group-hover:scale-[1.02] transition-all duration-700 ease-out">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/VKtp-WaVfXc?autoplay=1&mute=1&rel=0&modestbranding=1"
                  title="RKT Youth Club - Learn More"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>

                {/* Video Overlay Elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <svg className="w-8 h-8 text-heading ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Alternative Link for Mobile/Embedding Issues */}
            <div className="mt-8 text-center">
              <a
                href="https://www.youtube.com/watch?v=VKtp-WaVfXc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-heading text-white font-satoshi-medium rounded-full hover:bg-heading/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border border-heading/20"
              >
                <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Watch Full Video on YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
