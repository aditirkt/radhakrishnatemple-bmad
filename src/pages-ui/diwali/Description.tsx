import { motion } from 'framer-motion';

export default function Description() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Clean Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 font-marcellus text-5xl leading-tight text-heading md:text-6xl">
              About Diwali Mahotsav
            </h2>
            <div className="mx-auto h-0.5 w-20 bg-primary"></div>
          </motion.div>

          {/* Simple Content */}
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Main Description */}
            <div className="text-center">
              <h3 className="mb-8 font-marcellus text-2xl text-heading">How RKT Celebrates Diwali Uniquely</h3>
              <p className="mx-auto max-w-3xl font-satoshi-regular text-lg leading-relaxed text-primary-text">
                Our Diwali Mahotsav combines traditional spirituality with vibrant cultural celebrations. We offer daily
                poojas, including Lakshmi Pooja, as well as special events such as 11,111 diya lighting, spectacular
                fireworks displays, cultural programs featuring Ram Leela, and a food festival featuring authentic
                Indian delicacies (e.g., Diwali sweets). We also delight you with traditional rangoli decorations to
                elevate the festive spirit! For interested participants, we will provide opportunities for community
                service.

              </p>
              <div className="mx-auto mt-8 max-w-2xl rounded-lg bg-cream p-6">
                <p className="font-satoshi-medium text-primary-text">
                  This year, we&apos;re excited to celebrate{' '}
                  <span className="text-primary font-semibold">Govardhan Pooja</span> during our Diwali festivities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
