export default function HeroSection() {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <img
        src="https://d11n2py6p6cfxh.cloudfront.net/DSC_08908_d12d19b066.JPG"
        alt="Sacred Temple Atmosphere - Divine Blessings"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primaryDark/90 via-primaryDark/60 to-primaryDark/40"></div>
      <div className="absolute inset-0 flex items-end justify-center pb-20">
        <div className="text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-marcellus leading-tight">
            Sacred Puja Services
          </h1>
          <p className="text-xl md:text-2xl text-primaryLight/90 max-w-3xl mx-auto leading-relaxed mb-8">
            Experience the divine connection through our sacred rituals and spiritual ceremonies. Book your spiritual
            journey today and receive blessings from the divine.
          </p>
        </div>
      </div>
    </section>
  );
}
