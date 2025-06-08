export default function ContactSection() {
  return (
    <section className="py-16 bg-white50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">Location & Contact</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Location Card */}
          <div className="bg-primaryLight p-8 rounded-[50px] flex flex-col justify-center">
            <div className="text-center">
              <p className="text-xl font-satoshi-medium text-primary-text mb-2">Radha Krishna Temple</p>
              <p className="text-lg text-primary-text font-satoshi-regular mb-4">
                1450 N. Watters Road, Allen, TX, 75013
              </p>
            </div>
          </div>
          {/* Contact Card */}
          <div className="bg-white p-8 rounded-[50px] flex flex-col justify-center">
            <div className="text-center space-y-6">
              <p className="text-lg text-primary-text font-satoshi-regular">
                For any questions about Bal Mukund classes, please contact us:
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xl font-satoshi-medium text-heading mb-2">Phone</p>
                  <p className="text-primary-text font-satoshi-regular">469-795-9130</p>
                </div>
              </div>
              <a
                href="https://www.radhakrishnatemple.net/balmukund-questions"
                className="bg-primary hover:bg-gold text-white px-8 py-4 rounded-full font-satoshi-bold transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
              >
                Submit Your Question
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
