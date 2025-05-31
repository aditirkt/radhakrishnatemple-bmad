export default function ContactSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">Contact Us</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-milky p-8 rounded-xl shadow-sm border border-primary/10">
            <div className="text-center space-y-6">
              <p className="text-lg text-primary-text font-satoshi-regular">
                For any questions about Bal Mukund classes, please contact us:
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xl font-satoshi-medium text-heading mb-2">Phone</p>
                  <p className="text-primary-text font-satoshi-regular">469-795-9130</p>
                </div>
                <div>
                  <p className="text-xl font-satoshi-medium text-heading mb-2">Email</p>
                  <p className="text-primary-text font-satoshi-regular">info@radhakrishnatemple.org</p>
                </div>
              </div>
              <button className="bg-primary hover:bg-gold text-white px-8 py-4 rounded-xl font-satoshi-bold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Submit Your Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
