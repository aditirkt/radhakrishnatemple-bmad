import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-20 bg-white50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">
            About RKT Toastmasters Junior Gavel Club
          </h2>
          <p className="text-primary-text font-satoshi-regular text-lg max-w-3xl mx-auto mb-4">
            The RKT Toastmasters Junior Gavel Club empowers children and teens to become confident speakers, active
            listeners, and inspiring leaders. Our mission is to provide a safe, supportive, and structured environment
            where every student can discover their voice and grow at their own pace.
          </p>
          <p className="text-primary-text font-satoshi-regular text-lg max-w-2xl mx-auto">
            Through proven Toastmasters methodology and age-appropriate activities, we help students build essential
            communication and leadership skills for lifelong success.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
