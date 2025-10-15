import { Heart, Users, Clock, MapPin, ExternalLink, Car, Utensils, Brush, ClipboardCheck, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const sevaOpportunities = [
  {
    id: 'parking',
    title: 'Parking & Traffic Management',
    description: 'Help manage parking and direct traffic flow during the festival',
    timeCommitment: '2-4 hours per shift',
    skills: 'Friendly, organized, good communication',
    icon: Car,
  },
  {
    id: 'food-stalls',
    title: 'Food Stalls & Distribution',
    description: 'Assist with food preparation, serving, and distribution',
    timeCommitment: '3-5 hours per shift',
    skills: 'Food safety awareness, customer service',
    icon: Utensils,
  },
  {
    id: 'cleanup',
    title: 'Cleanup & Maintenance',
    description: 'Help maintain cleanliness and organization throughout the event',
    timeCommitment: '2-3 hours per shift',
    skills: 'Physical ability, attention to detail',
    icon: Brush,
  },
  {
    id: 'decoration',
    title: 'Decoration & Setup',
    description: 'Help with temple and venue decoration, setup, and teardown',
    timeCommitment: '3-4 hours per shift',
    skills: 'Creative, physical ability, teamwork',
    icon: Brush,
  },
  {
    id: 'registration',
    title: 'Registration & Welcome',
    description: 'Welcome guests and assist with registration and information',
    timeCommitment: '2-3 hours per shift',
    skills: 'Friendly, organized, good communication',
    icon: ClipboardCheck,
  },
  {
    id: 'security',
    title: 'Security & Safety',
    description: 'Help ensure safety and security of all attendees',
    timeCommitment: '4-6 hours per shift',
    skills: 'Alert, responsible, good judgment',
    icon: Shield,
  },
];

export default function Volunteer() {
  return (
    <section id="seva" className="py-16 bg-primaryLight scroll-mt-12 md:scroll-mt-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-marcellus text-heading mb-4">
            Volunteer for <span className="text-primary">Seva</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mb-4"></div>
          <p className="text-lg text-primary-text max-w-2xl mx-auto">
            Join us in serving the community during Diwali Mahotsav. Your seva helps make this celebration possible for
            everyone.
          </p>
        </motion.div>

        {/* Seva Opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sevaOpportunities.map((seva, index) => (
              <motion.div
                key={seva.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-white rounded-lg p-6 shadow-sm border border-cream hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-gold/10 rounded-lg flex items-center justify-center group-hover:from-primary/20 group-hover:to-gold/20 transition-all duration-300 flex-shrink-0">
                      <seva.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-satoshi-medium text-heading mb-2 group-hover:text-primary transition-colors duration-300">
                        {seva.title}
                      </h4>
                      <p className="text-primary-text text-sm mb-3 leading-relaxed">{seva.description}</p>
                      <div className="space-y-1 text-xs text-primary-text">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-2 text-primary" />
                          <span>{seva.timeCommitment}</span>
                        </div>
                        <div className="flex items-start">
                          <Users className="w-3 h-3 mr-2 mt-0.5 text-gold" />
                          <span>{seva.skills}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Volunteer Sign-up Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white rounded-lg shadow-sm border border-cream p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary/10 to-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-primary" />
            </div>

            <h3 className="text-2xl font-marcellus text-heading mb-4">
              Join Our <span className="text-primary">Seva Team</span>
            </h3>

            <p className="text-primary-text mb-6 max-w-xl mx-auto">
              Help make Diwali Mahotsav 2025 a memorable celebration for our community.
            </p>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mb-6">
              <a
                href="https://www.radhakrishnatemple.net/volunteer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-primary to-gold text-white px-8 py-3 rounded-lg font-satoshi-medium hover:shadow-lg transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Sign Up to Volunteer
              </a>
            </motion.div>

            <div className="text-sm text-primary-text">
              <p className="mb-1 font-satoshi-medium">Questions about volunteering?</p>
              <p>
                Contact us at{' '}
                <a
                  href="mailto:info@radhakrishnatemple.net"
                  className="text-primary hover:text-gold transition-colors duration-300"
                >
                  info@radhakrishnatemple.net
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-marcellus text-heading mb-8">Benefits of Volunteering</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Heart,
                title: 'Serve the Community',
                description:
                  'Make a meaningful contribution to your community and help create a memorable Diwali celebration.',
              },
              {
                icon: Users,
                title: 'Meet New People',
                description:
                  'Connect with like-minded individuals and build lasting friendships within the temple community.',
              },
              {
                icon: MapPin,
                title: 'Behind the Scenes',
                description: 'Experience the festival from a unique perspective and learn about event organization.',
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.05 }}
                className="group"
              >
                <div className="bg-white rounded-lg p-6 shadow-sm border border-cream hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-gold/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:from-primary/20 group-hover:to-gold/20 transition-all duration-300">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h4 className="font-satoshi-medium text-heading mb-3 group-hover:text-primary transition-colors duration-300">
                    {benefit.title}
                  </h4>

                  <p className="text-primary-text text-sm leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
