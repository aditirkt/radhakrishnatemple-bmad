import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Questions?
        </motion.h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <motion.div
              className="bg-primaryLight p-8 rounded-[30px]"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-marcellus text-heading mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-satoshi-medium text-primary-text">Email</p>
                    <a href="mailto:classes@jkyog.org" className="text-primary hover:text-primary/80 transition-colors">
                      classes@jkyog.org
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-satoshi-medium text-primary-text">Phone</p>
                    <a href="tel:469-795-9130" className="text-primary hover:text-primary/80 transition-colors">
                      469-795-9130
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-satoshi-medium text-primary-text">Address</p>
                    <p className="text-primary-text">1450 N.Watters Road, Allen, TX - 75013</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Additional Resources */}
            <motion.div
              className="bg-gold/10 p-8 rounded-[30px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-marcellus text-heading mb-6">Additional Resources</h3>
              <div className="space-y-4">
                <motion.a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf3KvaOa99LlDeZq_D5Cvd_DRw9oCuRcJAiw08eK0DKPt0A_w/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-[20px] hover:shadow-lg transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div>
                    <p className="font-satoshi-medium text-primary-text">Contact Form</p>
                    <p className="text-sm text-primary-text">Submit your questions online</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                </motion.a>

                <motion.a
                  href="https://www.radhakrishnatemple.net/blog/RKT-Youth-Club"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-[20px] hover:shadow-lg transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div>
                    <p className="font-satoshi-medium text-primary-text">Blog Post</p>
                    <p className="text-sm text-primary-text">Learn more about our program</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-primary-text font-satoshi-regular mb-6">
              Ready to join the RKT Youth Club? Register now for the 2025-2026 program!
            </p>
            <motion.a
              href="#register"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-satoshi-medium text-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Register Now
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
