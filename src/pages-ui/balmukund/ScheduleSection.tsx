export default function ScheduleSection() {
  return (
    <section className="py-16 bg-primaryLight">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">Timings & Schedule</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-milky p-8 rounded-[50px]">
            <div className="space-y-10">
              {/* Session Timings */}
              <div className="grid md:grid-cols-2 gap-8 text-center">
                <div>
                  <h3 className="text-2xl font-marcellus text-heading mb-4">Saturday Session</h3>
                  <p className="text-lg font-satoshi-medium text-primary-text">10:00 AM – 12:00 Noon</p>
                </div>
                <div>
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
              </div>
              {/* Holiday Note */}
              <p className="text-primary-text font-satoshi-regular text-center">
                <strong>Holiday Note:</strong> Follow Allen ISD School Calendar for holidays.
              </p>
              {/* Important Dates */}
              <div className="bg-white rounded-[30px] p-6 ">
                <h4 className="text-xl font-marcellus text-heading mb-4 text-center">Important Dates</h4>
                <ul className="text-primary-text font-satoshi-regular space-y-2 text-center">
                  <li>
                    <strong>First Day (Orientation):</strong> August 17th (Saturday) & August 18th (Sunday), 2024
                  </li>
                  <li>
                    <strong>Last Day (Annual Day & Picnic):</strong> May 10th (Saturday) & May 11th (Sunday), 2025
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
