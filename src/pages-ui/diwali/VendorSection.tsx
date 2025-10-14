import { Store, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VendorSection() {
  return (
    <section id="vendor" className="py-16 bg-primaryDark scroll-mt-12 md:scroll-mt-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="rounded-lg shadow-xl p-8 text-center" style={{ backgroundColor: '#2A1F18' }}>
            <div className="w-16 h-16 bg-gradient-to-r from-primary/10 to-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Store className="w-8 h-8 text-primary" />
            </div>

            <h2 className="text-3xl md:text-4xl font-marcellus text-white mb-4">
              Become a <span className="text-primary">Vendor</span>
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mb-6"></div>

            <p className="text-lg text-cream mb-8 max-w-xl mx-auto leading-relaxed">
              Showcase your products at Diwali Mahotsav 2025! We welcome vendors offering clothing, jewelry, festive
              décor, gifts, and more. Limited spaces available.
            </p>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mb-6">
              <a
                href="https://docs.google.com/forms/d/1dWlaNXLbnU8gMVCLLa1hfzdxKZZD56eBGudYXs3Re9c/edit?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-primary to-gold text-white px-8 py-3 rounded-lg font-satoshi-medium hover:shadow-lg transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Apply for Vendor Stall
              </a>
            </motion.div>

            <div className="text-sm text-cream">
              <p>
                Questions? Contact us at{' '}
                <a
                  href="mailto:info@radhakrishnatemple.net"
                  className="text-primary hover:text-gold transition-colors duration-300 font-satoshi-medium"
                >
                  info@radhakrishnatemple.net
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
