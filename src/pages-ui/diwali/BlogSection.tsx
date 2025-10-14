import { motion } from 'framer-motion';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const blogs = [
  {
    image: `${IMAGE_BASE_PATH}/diwali/blog-1.webp`,
    title: "The Light Within: Diwali Lessons from Shree Krishna's Journey to Mathura",
    description:
      "Krishna's journey to Mathura reveals the true light of Diwali through inner transformation, divine love and spiritual awakening.",
    url: 'https://www.jkyog.org/blog/diwali-lessons-from-shree-krishna/',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/blog-2.webp`,
    title: 'The Journey Back Home: From the Darkness of Maya to the Light of Bhakti',
    description:
      "Diwali is more than lamps and sweets—it's the soul's return from Maya's darkness to the light of Bhakti. Inspired by Swami Mukundananda, this reflection reveals how devotion transforms life into a celebration of divine love.",
    url: 'https://www.jkyog.org/blog/diwali-2025-journey-back-home-from-darkness/',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/blog-3.webp`,
    title: 'The Story of Shree Ram and Diwali: How the Return to Ayodhya Became a Symbol of Hope',
    description:
      "Diwali celebrates Shree Ram's return to Ayodhya after 14 years of exile and his victory over Ravan. The festival symbolizes the triumph of good over evil, light over darkness, and serves as a reminder of hope, righteousness, and unity.",
    url: 'https://www.jkyog.org/blog/the-story-of-shree-ram-and-diwali-how-the-return-to-ayodhya-became-a-symbol-of-hope/',
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-cream to-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-marcellus text-primary mb-4">
            Diwali Insights & Traditions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-gold to-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl font-satoshi-regular text-primary-text max-w-2xl mx-auto">
            Explore the rich heritage and spiritual significance of Diwali
          </p>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogs.map((blog, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl shadow-xl flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
            >
              {/* Image Container */}
              <div className="h-56 md:h-64 overflow-hidden relative">
                <motion.img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-xl md:text-2xl font-marcellus text-primary mb-3 group-hover:text-gold transition-colors duration-300">
                  {blog.title}
                </h3>
                <p className="text-primary-text font-satoshi-regular mb-6 flex-1 leading-relaxed">{blog.description}</p>

                {/* Read More Link */}
                <motion.a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary font-satoshi-medium group-hover:text-gold transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <span>Read More</span>
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Element */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-4">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-primary"></div>
            <span className="text-2xl">🪔</span>
            <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
