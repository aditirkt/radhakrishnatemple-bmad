import { Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const testimonials = [
  {
    quote:
      'We are incredibly grateful for the kindness, patience, and dedication you show towards our kids. Your guidance has made a profound impact on Rishita. We truly appreciate all your patience and hard work with her.',
    name: 'Mayan Saraswat (BalMukund Parent 2024-25)',
  },
  {
    quote:
      'Thanks all the teachers for their patience and kindness, who truly exhibit Kripalu values in their words and actions. They act as the role model for the kids. We are blessed to have our kids under the umbrella of Swamiji, Balmukund and JKYog..',
    name: 'Prathap Sethurathnam (BalMukund parent)',
  },
  {
    quote:
      'Thank you so much for all the work and effort put in by teachers and volunteers throughout the year. Its satisfying to see our kids grow in more than one way.',
    name: 'Anamika Singhal',
  },
  {
    quote:
      'As a parent caring own kid without loosing a cool is a challenge at times. But you and all teachers have been patiently and lovingly teaching the Moral and Devotional lessons to all the kids throughout year maintaining the cool and kindness to all the BalMukunds. Hope all BalMukunds inherit the love and kindness you guys have enshrined onto them as they grow. May the Grace of HariGuru and Radha Rani continued to be showered upon you !!',
    name: 'Deependra Shreshtra (2025)',
  },
  {
    quote:
      'Thanks to all teachers for your dedication, guidance, enthusiasm and effort for the whole year We all truly enjoyed being a part of the Bal Mukund family. The performance of the kiddos was just amazing.',
    name: 'Pavitra Bhardwaj (2025)',
  },
  {
    quote:
      "An Exceptional Spiritual Journey for Young Minds. The BalMukund classes at the Radha Krishna Temple of Allen are nothing short of transformative for children. This well-structured program focuses deeply on spirituality and mythology, guiding young minds through a journey that fosters not only spiritual growth but also the development of well-rounded, compassionate individuals. The curriculum is ingeniously designed, beginning with &quot;My Best Friend Krishna&quot; and progressing through the teachings of the Ramayana, Mahabharata, the 24 Avatars, and the Essence of Hinduism. This thoughtful progression ensures that children build a strong foundation in spiritual knowledge, which is seamlessly transitioned into youth seva, teaching them the value of service to others. One of the most impressive aspects of BalMukund is its emphasis on learning shlokas, which connects children with their rich heritage and the childhood stories of their parents. This connection not only strengthens familial bonds but also instills a deep sense of pride in their cultural identity. The program also provides numerous opportunities for children to showcase their knowledge, which boosts their confidence and encourages continuous learning. It's heartwarming to see the values of integrity, peace, inclusion, and much more being taught through such a dynamic, volunteer-run organization. Overall, BalMukund is an incredible platform that nurtures young souls, guiding them to become good citizens with a strong moral compass, all while keeping them rooted in the timeless wisdom of Hinduism.",
    name: 'Vaishali Thakkar (2024)',
  },
  {
    quote:
      'As a parent to see my daughter gain values, knowledge, and friendships through BalMukund is most valuable. She has been able to apply her learnings in her daily life be it doing Yoga daily or leading all the major pujas in our family. BalMukund has helped her develop a strong moral foundation and a deep sense of respect for our traditions. What stood out for me about BalMukund was the dedication of teachers who are volunteers and their passion to impart Vedic wisdom to our next generation. Their approach to nurture and ensuring that each child feels valued and supported in their learning journey inspired me to be part of the group. For the past 7 years have been a part of the BalMukund teachers&apos; group and enjoying learning & teaching. The sense of community fostered by BalMukund is special. I wholeheartedly recommend the program to any parent seeking a meaningful and enriching educational experience for their children.',
    name: 'Anonymous (2024)',
  },
];

export default function TestimonialsSection() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">What Parents Say</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Hear from parents and families about their experiences with the Bal Mukund program.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="bg-primaryLight rounded-[50px] p-8 border border-dashed border-primary/30 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between cursor-pointer h-[180px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelected(idx)}
            >
              <p className="text-primary-text font-satoshi-regular text-base mb-6 line-clamp-4">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-auto flex justify-between items-end">
                <span className="font-satoshi-medium text-primary text-sm">{testimonial.name}</span>
                <span className="text-primary/70 text-xs underline underline-offset-2 ml-2">Read More</span>
              </div>
            </motion.div>
          ))}
        </div>
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="bg-white rounded-[50px] max-w-lg w-full p-6 md:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-4 right-4 p-2 rounded-full bg-primary/10 hover:bg-primary/20 z-10"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-primary" />
                </button>
                <p className="text-primary-text font-satoshi-regular text-base md:text-lg mb-6 pr-8">
                  &quot;{testimonials[selected].quote}&quot;
                </p>
                <div className="text-right">
                  <span className="font-satoshi-medium text-primary text-sm md:text-base">
                    {testimonials[selected].name}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
