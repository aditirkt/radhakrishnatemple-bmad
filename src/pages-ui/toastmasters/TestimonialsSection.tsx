import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Parent of RKT Gavel Club Student',
    text: "We have seen a remarkable transformation in our child's confidence and communication skills. The supportive environment and structured program made all the difference!",
  },
  {
    name: 'Parent of Middle Schooler',
    text: 'The Toastmasters Junior Gavel Club at RKT has helped my daughter overcome her fear of public speaking. She now looks forward to every session!',
  },
  {
    name: 'Parent of High Schooler',
    text: 'The leadership and critical thinking skills my son has developed are invaluable. Thank you for this wonderful program!',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-primaryLight relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">What Parents Are Saying</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Hear from families who have experienced the RKT Toastmasters Junior Gavel Club difference.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center border-2 border-dashed border-primary/40 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.04 }}
            >
              <blockquote className="text-lg italic text-primaryDark font-satoshi-regular mb-4 relative z-10">
                <span className="text-3xl text-primary font-marcellus leading-none mr-2">“</span>
                {t.text}
                <span className="text-3xl text-primary font-marcellus leading-none ml-2">”</span>
              </blockquote>
              <div className="font-satoshi-bold text-primary mt-2 text-base">{t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
