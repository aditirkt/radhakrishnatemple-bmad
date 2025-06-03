import { Book, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const books = [
  {
    title: 'Mahabharat',
    description: 'An engaging retelling of the great Indian epic, perfect for young readers',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/Mahabharat.jpg`,
  },
  {
    title: 'My Best Friend Krishna',
    description: 'A heartwarming story about friendship and devotion to Lord Krishna',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/My-Best-Friend-Krishna.webp`,
  },
  {
    title: 'Wisdom Book',
    description: 'A collection of spiritual wisdom and teachings for children',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/wisdombook_cover.webp`,
  },
  {
    title: 'My Wisdom Book',
    description: 'Personal wisdom journal for children to record their spiritual journey',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/My_Wisdom_Book.webp`,
  },
];

export default function BooksSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-milky to-white relative overflow-hidden">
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
          className="text-center mb-16"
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
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Explore these wonderful books from JK Yog that complement the Bal Mukund program.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-primary/10 hover:shadow-2xl transition-all duration-500 flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <img src={book.image} alt={book.title} className="w-32 h-44 object-cover rounded-xl mb-6" />
              <h3 className="text-xl font-marcellus text-heading mb-2 text-center">{book.title}</h3>
              <p className="text-primary-text font-satoshi-regular text-center text-base">{book.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
