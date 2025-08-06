export default function DescriptionSection() {
  return (
    <section className="py-16 bg-white50" id="learn-more">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Enhanced Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-heading text-white text-sm font-satoshi-medium rounded-full mb-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Empowering Future Leaders
          </div>

          {/* Main Heading with enhanced styling */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-heading mb-6 tracking-tight">
            RKT Youth Club
          </h2>

          {/* Tagline with improved typography */}
          <p className="text-2xl md:text-3xl font-satoshi-bold leading-tight mb-4 text-heading">
            Holistic Youth Development Program
          </p>

          {/* Subtitle with modern styling */}
          <div className="inline-block mb-10">
            <p className="text-lg md:text-xl text-heading font-satoshi-medium leading-relaxed px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-heading/10 shadow-sm">
              Unparalleled Youth Program
            </p>
          </div>

          {/* Description cards with modern design */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group relative p-6 bg-white/90 backdrop-blur-sm rounded-3xl border border-heading/10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-heading/5 to-heading/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-heading rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-satoshi-bold text-heading mb-3">Leadership Development</h3>
                <p className="text-heading/80 leading-relaxed text-sm">
                  Empowering young minds through comprehensive leadership training and skill-building opportunities.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative p-6 bg-white/90 backdrop-blur-sm rounded-3xl border border-heading/10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-heading/5 to-heading/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-heading rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-satoshi-bold text-heading mb-3">Holistic Well-being</h3>
                <p className="text-heading/80 leading-relaxed text-sm">
                  Nurturing physical, mental, and spiritual well-being while building confidence and essential life
                  skills.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative p-6 bg-white/90 backdrop-blur-sm rounded-3xl border border-heading/10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-heading/5 to-heading/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-10 h-10 bg-heading rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-satoshi-bold text-heading mb-3">Cultural Awareness</h3>
                <p className="text-heading/80 leading-relaxed text-sm">
                  Creating confident, compassionate, and culturally aware leaders of tomorrow through community service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
