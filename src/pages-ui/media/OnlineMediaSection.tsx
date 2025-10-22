'use client';

import React from 'react';

// Sample online media data - this would typically come from a CMS or API
const onlineMediaData = [
  {
    id: 1,
    title: 'HAPPINESS AND DISTRESS ARE DICTATED BY OUR THOUGHTS',
    source: 'The Daily Guardian',
    excerpt:
      'When people are unhappy, they blame the external world for it. But if they simply changed their viewpoint, their experience of misery would also change. Our experience of happiness and distress is not dependent on circumstances but on the way we look at them. Though the outer world is objective, it enters our consciousness in the form of impressions, which we perceive through the lens of our mi...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/happiness-and-distress-are-dictated-by-our-thoughts',
  },
  {
    id: 2,
    title: 'Thoughts Can Heal',
    source: 'The Times Group',
    excerpt:
      'We all take utmost care not to ingest poison in any form. Yet, at times, we do so unknowingly. It may be through the canned food we eat or the bottled water we drink. However, we remain oblivious of the large amounts of poison that pour in our blood and organs due to negative thoughts. Fear, hostility, envy and resentment — all these adversely affect the body. Thought poisons are subtle, but their...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/thoughts-can-heal',
  },
  {
    id: 3,
    title: 'Destiny is not something that descends from the heavens, nor is it in horoscopes',
    source: 'Business World',
    excerpt:
      "Swami Mukundananda answers the questions on Destiny Q #1: What is the Law of Karma? A: We get what we deserve, is God's Law of Karma. Humans have the freedom to perform actions but results are not in our hands. The results are bestowed by the God, based on numerous factors—our efforts, destiny, the will of God, the efforts of others, the cumulative karmas of the people involved, the place, sit...",
    readMoreUrl: 'https://www.radhakrishnatemple.net/destiny-is-not-that-descends-from-heavens',
  },
  {
    id: 4,
    title: 'Choose Your Better Half For a Better Life',
    source: 'Online Anyflip',
    excerpt:
      'H H Swami Mukundananda elaborates on how to choose a life partner wisely. The decision with couple up with someone and be in a committed relationship is one of the most important ones in your life. Relationships have many variables such as appearance, qualities and character. If you pay attention to things that really matter and are meaningful, you can easily find the right partner for yourself...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/choose-your-better-half-wisely',
  },
  {
    id: 5,
    title: 'A million reasons to be happy',
    source: 'DailyPioneer',
    excerpt:
      'H H Swami Mukundananda elaborates on the art of being positive every day by harnessing the power of the mind Most of us can vouch for feeling liberated and happy as soon as Friday rolls around.  It brings with it the promise of an exciting and relaxing weekend that entices the mind.  Conversely, enthusiasm soon dwindles as Monday approaches with its weeklong pledge of dreary chor...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/million-reasons-be-happy',
  },
  {
    id: 6,
    title: 'Harness The Power Of Good Habits',
    source: 'The Wellbeing World',
    excerpt:
      "A habit is a person's routine way of thinking or behaving. Requiring no self-analysis, habitual behavior is natural and instinctive. Have you ever wondered how successful people achieve excellence? How do they have immense self-control and discipline? The secret to their success lies in their developing beneficial physical and mental habits. Forming, executing, and mastering productive habits i...",
    readMoreUrl: 'https://www.radhakrishnatemple.net/harness-the-power-of-good-habits',
  },
  {
    id: 7,
    title: 'Recipe for success',
    source: 'The New Indian Express',
    excerpt:
      'Here are some amazing mind management techniques that have the power to transform your life and enrich the overall experience. Desiring success is our integral nature. Nobody desires to fail, and hence, success is the universal intention in humankind. But what is success? Often people chase it in fame, wealth, or status. But after attaining all these, they still find themselves unhappy and unfu...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/recipe-for-success',
  },
  {
    id: 8,
    title: 'United, we are stronger & healthier',
    source: 'DailyPioneer',
    excerpt:
      'On the occasion of International Yoga Day, Swami Mukundananda says these uncertain times are a reminder that our well-being is connected to those around us and vice versa Mother nature is a constant reminder of living in harmony. A forest, for instance, “has an amazing ability to communicate and behave like a single organism,” says Dr. Suzanne Simard, professor of Forest and Conservation Scienc...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/united-we-are-stronger-healthier',
  },
  {
    id: 9,
    title: 'Swami Mukundananda Addresses South Asian Community - International Festival of Yoga - JKYog',
    source: 'ITV Gold',
    excerpt:
      'High Highness, Swami Mukundananda, world-renowned teacher of spirituality, yoga, and meditation and the founder of Jagadguru Kripaluji Yog, well known as JKYog addresses the South Asian Community during the 2020 JKYog International Festival of Yoga. CLICK to see video. ',
    readMoreUrl:
      'https://www.radhakrishnatemple.net/swami-mukundananda-addresses-south-asian-community-international-festival-of-yoga-jkyog-2020',
  },
  {
    id: 10,
    title: 'Masterful Artisans Commence Work on Magnificent Temple Base',
    source: 'Radha Krishna Temple',
    excerpt:
      'Temple artisans commenced the installation of the elaborately designed adhisthana or temple base on the east side of the building.   Temple architects  to the base or adhisthana, in technical architectural terms is also called a plinth. According to the Shilpa Shastras, the adhistana upholds the divine abode in all its glory as if on a raised pedestal.  It also serves to enhance ...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/masterful-artisans-commence-work-magnificent-temple-base',
  },
  {
    id: 11,
    title: 'Temple Shikharas Installed – Celebrating An Auspicious Milestone',
    source: 'Radha Krishna Temple',
    excerpt:
      'Yesterday, the shikhars were installed on the rooftop of the Radha Krishna Temple. Against the backdrop of the whitish cloudy sky, the white shikhars with their golden adornments appeared as if they arrived from the divine realm. The purity of the white decorated with gold decor gives you the sense that the deities have already descended to consecrate the temple. In fact, the moment the large s...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/temple-shikharas-installed-celebrating-auspicious-milestone',
  },
];

export default function OnlineMediaSection() {
  return (
    <section className="bg-gradient-to-b from-white via-gray-50/30 to-white py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-marcellus text-4xl md:text-5xl text-gray-900 mb-6" data-aos="fade-up">
            Online Media
          </h2>

          <p
            className="font-satoshi-regular text-lg text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Digital articles and online publications featuring spiritual wisdom and temple activities
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {onlineMediaData.map((article, index) => (
            <article
              key={article.id}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-gray-200 hover:-translate-y-1 cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              {/* Accent Indicator */}
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                <span className="font-satoshi-medium text-xs text-gray-500 uppercase tracking-wider">Article</span>
              </div>

              {/* Source */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-gray-50 text-gray-700 rounded-full text-xs font-satoshi-medium">
                  {article.source}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-marcellus text-xl text-gray-900 mb-4 leading-tight group-hover:text-blue-700 transition-colors duration-300 min-h-[3.5rem]">
                <a href={article.readMoreUrl} className="no-underline" target="_blank" rel="noopener noreferrer">
                  {article.title}
                </a>
              </h3>

              {/* Excerpt */}
              <p className="font-satoshi-regular text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {article.excerpt}
              </p>

              {/* Read More Link */}
              <a
                href={article.readMoreUrl}
                className="inline-flex items-center gap-2 font-satoshi-medium text-sm text-blue-700 hover:text-blue-800 transition-colors duration-300 group/link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read Full Article
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
