const BlogSection = () => (
  <section className="py-16 bg-primaryLight">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-marcellus text-primary text-center mb-10">Event Blog & Updates</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Blog cards with images */}
        <div className="bg-white rounded-3xl shadow-xl flex flex-col overflow-hidden">
          <div className="h-48 overflow-hidden">
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/swamiji-lecture.jpg`}
              alt="Spiritual Lecture"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex-1">
            <h3 className="text-xl font-marcellus text-primary mb-2">The Significance of Janmashtami</h3>
            <p className="text-primary font-satoshi-regular mb-4">
              Discover the spiritual meaning and traditions behind this auspicious festival.
            </p>
            <a href="#" className="text-primary underline font-satoshi-medium">
              Read More
            </a>
          </div>
        </div>
        <div className="bg-white rounded-3xl shadow-xl flex flex-col overflow-hidden">
          <div className="h-48 overflow-hidden">
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/ladies-dancing.jpg`}
              alt="Cultural Dance"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex-1">
            <h3 className="text-xl font-marcellus text-primary mb-2">How to Prepare for the Festivities</h3>
            <p className="text-primary font-satoshi-regular mb-4">
              Tips and ideas to make the most of your Janmashtami celebration at home or at the temple.
            </p>
            <a href="#" className="text-primary underline font-satoshi-medium">
              Read More
            </a>
          </div>
        </div>
        <div className="bg-white rounded-3xl shadow-xl flex flex-col overflow-hidden">
          <div className="h-48 overflow-hidden">
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/kirtan.jpg`}
              alt="Devotional Kirtan"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex-1">
            <h3 className="text-xl font-marcellus text-primary mb-2">Highlights from Past Years</h3>
            <p className="text-primary font-satoshi-regular mb-4">
              A look back at the most memorable moments from previous Janmashtami events.
            </p>
            <a href="#" className="text-primary underline font-satoshi-medium">
              Read More
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default BlogSection;
