import { motion } from 'framer-motion';

export default function Description() {
  return (
    <section className="py-16 bg-white50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-marcellus text-heading mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            About Diwali Mahotsav
          </motion.h2>

          <motion.div
            className="space-y-6 text-lg text-primary-text font-satoshi-regular leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Diwali, the Festival of Lights, is one of the most significant and joyous celebrations in Hindu culture,
              symbolizing the victory of light over darkness, knowledge over ignorance, and good over evil. At Radha
              Krishna Temple, we celebrate Diwali uniquely by combining spirituality, culture, and community in our
              grand Diwali Mahotsav.
            </p>

            <p>
              <strong>Significance of Diwali:</strong> Diwali commemorates Lord Rama&apos;s return to Ayodhya after 14
              years of exile and his victory over the demon king Ravana. It also celebrates the victory of Lord Krishna
              over the demon Narakasura. The festival is dedicated to Goddess Lakshmi, the goddess of wealth and
              prosperity, and marks the beginning of the Hindu New Year.
            </p>

            <p>
              <strong>How RKT Celebrates Diwali Uniquely:</strong> Our Diwali Mahotsav combines traditional spirituality
              with vibrant cultural celebrations. We offer daily poojas including Lakshmi Pooja, special events like
              11,111 diya lighting, spectacular fireworks displays, cultural programs featuring Ram Leela, food
              festivals with authentic Indian delicacies, and community service opportunities. This year, we&apos;re
              excited to introduce Govardhan Pooja during Diwali for the first time, along with our traditional Annakut
              celebration.
            </p>

            <p>
              <strong>Message from Swami Mukundananda:</strong> &ldquo;Diwali is not just about external lights, but
              about lighting the lamp of knowledge within our hearts. When we light diyas, we should also light the lamp
              of wisdom, compassion, and devotion in our souls.&rdquo; - Swami Mukundananda
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
