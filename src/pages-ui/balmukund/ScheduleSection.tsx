export default function ScheduleSection() {
  return (
    <section className="py-16 bg-primaryLight">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">Timings & Schedule</h2>
        <div className="max-w-6xl mx-auto">
          <div className="bg-milky p-8 rounded-[50px]">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Session Timings */}
              <div className="flex items-center justify-center">
                <div className="space-y-10">
                  <div className="text-center">
                    <h3 className="text-2xl font-marcellus text-heading mb-4">Saturday Session</h3>
                    <p className="text-lg font-satoshi-medium text-primary-text">10:00 AM – 12:00 Noon</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-marcellus text-heading mb-4">Sunday Sessions</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="block text-lg font-satoshi-medium text-primary-text">Session 1</span>
                        <span className="text-primary-text font-satoshi-regular">9:00 – 10:45 AM</span>
                      </div>
                      <div>
                        <span className="block text-lg font-satoshi-medium text-primary-text">Session 2</span>
                        <span className="text-primary-text font-satoshi-regular">11:00 AM – 1:00 PM</span>
                      </div>
                    </div>
                  </div>
                  {/* Holiday Note */}
                  <p className="text-primary-text font-satoshi-regular text-center">
                    <strong>Holiday Note:</strong> Follow Allen ISD School Calendar for holidays.
                  </p>
                </div>
              </div>

              {/* Important Dates */}
              <div className="rounded-[30px]">
                <h4 className="text-2xl font-marcellus text-heading mb-6 text-center">Important Dates</h4>
                <div className="space-y-6">
                  <div className="bg-primaryLight rounded-[25px] p-6">
                    <h5 className="text-xl font-marcellus text-primary mb-4 text-center">First Day of Bal Mukund</h5>
                    <div className="space-y-3">
                      <div className="rounded-[20px] p-4">
                        <p className="text-primary-text font-satoshi-medium">Saturday, Aug 9, 2025</p>
                        <p className="text-primary font-satoshi-medium mt-1">Meet & Greet</p>
                      </div>
                      <div className="rounded-[20px] p-4">
                        <p className="text-primary-text font-satoshi-medium">Sunday, Aug 10, 2025</p>
                        <p className="text-primary font-satoshi-medium mt-1">Saraswati Pooja</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primaryLight rounded-[25px] p-6">
                    <h5 className="text-xl font-marcellus text-primary mb-4 text-center">Last Day of Bal Mukund</h5>
                    <div className="space-y-3">
                      <div className="rounded-[20px] p-4">
                        <p className="text-primary-text font-satoshi-medium">Sunday, May 17, 2026</p>
                        <p className="text-primary font-satoshi-medium mt-1">Varshik Utsav (Annual Day Program)</p>
                      </div>
                      <div className="rounded-[20px] p-4">
                        <p className="text-primary-text font-satoshi-medium">Sunday, May 24, 2026</p>
                        <p className="text-primary font-satoshi-medium mt-1">Picnic (Tentative)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
