export default function ScheduleSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">Timings</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-milky p-8 rounded-xl border border-primary/10">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-marcellus text-heading mb-4">Every Sunday</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-lg font-satoshi-medium text-primary-text">Session 1</p>
                    <p className="text-primary-text font-satoshi-regular">9:00 - 10:45 AM</p>
                  </div>
                  <div>
                    <p className="text-lg font-satoshi-medium text-primary-text">Session 2</p>
                    <p className="text-primary-text font-satoshi-regular">11:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
              <p className="text-primary-text font-satoshi-regular text-center">
                Follow Allen ISD School Calendar for holidays
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
