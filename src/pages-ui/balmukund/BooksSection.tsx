import { Book, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const books = [
  {
    title: 'Mahabharat',
    description: 'An engaging retelling of the great Indian epic, perfect for young readers',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/mahabharat.jpg`,
    link: 'https://www.jkyog.org/giftshop/product-details/7602380963885',
  },
  {
    title: 'My Best Friend Krishna',
    description: 'A heartwarming story about friendship and devotion to Lord Krishna',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/my-best-friend-krishna.jpg`,
    link: 'https://www.jkyog.org/giftshop/product-details/7602380931117',
  },
  {
    title: 'Wisdom Book',
    description: 'A collection of spiritual wisdom and teachings for children',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/wisdom-book.jpg`,
    link: 'https://www.jkyog.org/giftshop/product-details/7602381389869',
  },
  {
    title: 'My Wisdom Book',
    description: 'Personal wisdom journal for children to record their spiritual journey',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/books/my-wisdom-book.jpg`,
    link: 'https://www.jkyog.org/giftshop/product-details/7602381520941',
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
            Explore these wonderful books from JK Yog that complement the Bal Mukund program and nurture spiritual
            growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book, index) => (
            <motion.a
              key={index}
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-72 w-full">
                <Image
                  src={book.image}
                  alt={book.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-white/90 p-2 rounded-full">
                      <Book className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-white font-satoshi-bold text-xl">{book.title}</h3>
                  </div>
                  <p className="text-white/90 font-satoshi-regular text-sm line-clamp-2">{book.description}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary font-satoshi-medium">
                    <span>View on JK Yog</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                  <motion.div
                    className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </motion.div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="https://www.jkyog.org/giftshop/search?category=For%20Kids&filter=All&searchInput=none"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span className="font-satoshi-medium text-lg">View All Kids Books</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
