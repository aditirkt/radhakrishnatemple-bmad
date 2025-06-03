import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const books = [
  {
    title: 'My Best Friend Krishna',
    description: 'A heartwarming story about friendship and devotion',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/My-Best-Friend-Krishna.webp`,
  },
  {
    title: 'Ramayan',
    description: 'The timeless epic teaching values of dharma and devotion',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/Ramayan.webp`,
  },
  {
    title: 'Mahabharat',
    description: 'An engaging retelling of the great Indian epic',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/Mahabharat.jpg`,
  },

  {
    title: 'Inspiring Stories for Children',
    description: 'Set of 4 books with inspiring stories and moral values',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/Inspirational_Stories_Set_of_4_books.webp`,
  },
  {
    title: 'Essence of Hinduism',
    description:
      "Discover the divine knowledge and spiritual wisdom of India's ancient scriptures, offering keys to personal transformation and understanding of Hindu truths.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/Essence_of_Hinduisms.webp`,
  },
];

export default function BooksSection() {
  return (
    <section className="py-32 bg-gradient-to-b from-milky to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gold/5"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Recommended Reading</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">Spiritual Books for Children</h2>
          <p className="text-primary-text font-satoshi-regular max-w-3xl mx-auto text-lg">
            Explore these wonderful books from JK Yog that complement the Bal Mukund program.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {books.map((book, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-3 shadow-lg border border-primary/5 hover:shadow-2xl transition-all duration-500 flex flex-col items-center h-[400px] group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative w-full h-[260px] mb-3 overflow-hidden rounded-2xl flex items-center justify-center">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-auto h-auto max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-lg font-marcellus text-heading mb-1 text-center">{book.title}</h3>
              <p className="text-primary-text font-satoshi-regular text-center text-sm">{book.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
