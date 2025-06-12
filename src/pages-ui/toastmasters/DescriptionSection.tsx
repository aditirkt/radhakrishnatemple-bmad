import { Sparkles, Lightbulb, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DescriptionSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Program Details</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6 drop-shadow">Why Choose Our Program?</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Our comprehensive program combines traditional Toastmasters methodology with age-appropriate activities and
            modern teaching techniques.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Card 1 */}
          <motion.div
            className="relative bg-primaryLight rounded-[50px] shadow-xl flex flex-col justify-between group hover:shadow-2xl transition-all duration-300 p-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full h-[340px] rounded-t-[50px] overflow-hidden">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/toastmasters/confidence.webp`}
                alt="Students building confidence"
                className="object-cover object-center w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full px-6 pb-4 flex items-center gap-3 z-10">
                <Lightbulb className="w-7 h-7 text-primary drop-shadow" />
                <h3 className="text-2xl font-marcellus text-white drop-shadow font-bold bg-black/30 rounded-xl px-3 py-1 inline-block">
                  Why Public Speaking Matters
                </h3>
              </div>
            </div>
            <div className="p-8 pt-6 flex flex-col flex-1">
              <p className="text-primary-text font-satoshi-regular mb-4">
                Public speaking is more than just talking in front of an audience—it&apos;s the ability to express ideas
                clearly, confidently, and with impact. Whether your child is giving a class presentation, leading a
                group project, or speaking in an interview, effective communication sets them apart.
              </p>
              <div className="space-y-4">
                <h4 className="font-satoshi-medium text-primary">Learning to speak in public builds:</h4>
                <ul className="space-y-3">
                  {[
                    'Confidence to share thoughts without fear',
                    'Clarity in expressing ideas',
                    'Poise under pressure',
                    'Persuasion to influence and inspire',
                    'Leadership in group settings',
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      className="flex items-center gap-3 text-primary-text font-satoshi-regular group/item hover:text-primary transition-colors duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary group-hover/item:scale-150 transition-transform duration-300" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="relative bg-primaryLight rounded-[50px] shadow-xl flex flex-col justify-between group hover:shadow-2xl transition-all duration-300 p-0"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full h-[340px] rounded-t-[50px] overflow-hidden">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/toastmasters/skills.webp`}
                alt="Students learning communication skills"
                className="object-cover object-center w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full px-6 pb-4 flex items-center gap-3 z-10">
                <Users className="w-7 h-7 text-primary drop-shadow" />
                <h3 className="text-2xl font-marcellus text-white drop-shadow font-bold bg-black/30 rounded-xl px-3 py-1 inline-block">
                  Key Elements of Public Speaking
                </h3>
              </div>
            </div>
            <div className="p-8 pt-6 flex flex-col flex-1">
              <p className="text-primary-text font-satoshi-regular mb-4">
                At our RKT-TM Club, we coach students to be effective speakers based on proven techniques and
                personalized feedback.
              </p>
              <ul className="space-y-3 mb-4">
                {[
                  'Content – Structuring messages with purpose, logic, and storytelling',
                  'Delivery – Using voice, facial expressions, and body language for impact',
                  'Impromptu Speaking – Thinking on your feet in any situation',
                  'Audience Awareness – Tailoring speech to connect with listeners',
                  'Preparation & Practice – Building strong habits for clear and confident presentations',
                  'Evaluation – Giving and receiving constructive feedback to grow as speakers',
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3 text-primary-text font-satoshi-regular group/item hover:text-primary transition-colors duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary group-hover/item:scale-150 transition-transform duration-300" />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <p className="text-primary-text font-satoshi-regular">
                These elements are introduced progressively, in level-appropriate ways, so every student grows at their
                own pace.
              </p>
            </div>
          </motion.div>
        </div>

        <p className="text-lg text-primaryLight font-satoshi-regular mb-8">
          Our program is designed to help students develop essential communication and leadership skills in a supportive
          environment. Through structured activities and peer feedback, students learn to express themselves confidently
          and effectively.
        </p>
        <p className="text-lg text-primaryLight font-satoshi-regular">
          The RKT Toastmasters Junior Gavel Club is a safe space where students can practice public speaking, learn to
          think on their feet, and develop the confidence to share their ideas with others. It&apos;s not just about
          speaking – it&apos;s about becoming a better communicator and leader.
        </p>
      </div>
    </section>
  );
}
