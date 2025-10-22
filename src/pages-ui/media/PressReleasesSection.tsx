'use client';

import React from 'react';

// Press releases data
const pressReleasesData = [
  {
    id: 1,
    title: 'Consular Camp with RKT',
    date: '04 Nov',
    year: '2022',
    source: 'Consulate General of India Houston',
    excerpt:
      'References: https://twitter.com/cgihou/status/1587107864035921922?ref_src=twsrc%5Etfw%7Ctwcamp%5Etweetembed%7Ctwterm%5E158710786403592...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/consular-camp-rkt',
  },
  {
    id: 2,
    title: 'Ingredients of a successful life cost nothing at all',
    date: '03 Aug',
    year: '2022',
    source: 'Hans News Service',
    excerpt:
      "Here's a guide to mastering ones thoughts for self-discovery and for fulfilling the purpose of life, a true 'marg darshan' for this generation and t...",
    readMoreUrl: 'https://www.radhakrishnatemple.net/ingredients-successful-life-cost-nothing-all',
  },
  {
    id: 3,
    title: 'IMPROVE YOUR THOUGHTS TO ENRICH YOUR LIFE',
    date: '25 Jul',
    year: '2022',
    source: 'The Daily Guardian',
    excerpt:
      'Every action we perform is preceded by a thought. Whether we brush our teeth, eat a meal, or chit-chat with friends, there is always a thought that ge...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/improve-your-thoughts-enrich-your-life',
  },
  {
    id: 4,
    title: 'Power of thoughts: Heal or poison your body with thoughts',
    date: '10 Jul',
    year: '2022',
    source: 'The New Indian Express',
    excerpt:
      'Thoughts influence our immunity, heart health, and even our life span. As a result, we can become healthy or unwell by the thoughts we harbour. Our...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/heal-or-poison-your-body-with-thoughts',
  },
  {
    id: 5,
    title: 'Renowned Speakers attending JKYog International Yoga Festival',
    date: '10 Jun',
    year: '2022',
    source: 'ANI/NewsVoir',
    excerpt:
      "Renowned Speakers from all over world to attend JKYog Bhagavad Gita Summit Mumbai (Maharashtra) [India], June 7 (ANI/NewsVoir): JKYog's week-long I...",
    readMoreUrl: 'https://www.radhakrishnatemple.net/renowned-speakers-attending-jkyog-international-yoga-festival',
  },
  {
    id: 6,
    title: 'Renowned Speakers attending JKYog Bhagavad Gita Summit',
    date: '11 Dec',
    year: '2021',
    source: 'Zee5 Articles',
    excerpt:
      'Renowned speakers from all over world to attend JKYog Bhagavad Gita Summit Mumbai (Maharashtra) [India], December 10 (ANI/NewsVoir): JKYog Bhagavad...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/renowned-speakers-jkyog-bhagavad-gita-summit',
  },
  {
    id: 7,
    title: "JKYog Women's Day Awards Conclave: World-renowned speakers, panel on gender equality",
    date: '05 Mar',
    year: '2021',
    source: 'Business Standard',
    excerpt:
      "March 25, 2021 18:00 IST | ANI Press Release Mumbai (Maharashtra) [India], March 25 (ANI/NewsVoir): The JKYog Global International Women's Day...",
    readMoreUrl:
      'https://www.radhakrishnatemple.net/jkyog-womens-day-awards-conclave-world-renowned-speakers-panel-gender-equality',
  },
  {
    id: 8,
    title: 'Yog guru, Swami Mukundananda shares the introductory video about JKYog Diwali Gala!',
    date: '10 Dec',
    year: '2020',
    source: 'www.santabanta.com',
    excerpt:
      'Swami Mukundananda, who spread the true knowledge of Yoga for the physical, mental, and spiritual upliftment of humanity. Especially he has inspired n...',
    readMoreUrl:
      'https://www.radhakrishnatemple.net/yog-guru-swami-mukundananda-shares-introductory-video-about-jkyog-diwali-gala',
  },
  {
    id: 9,
    title: 'Millions turn to JKYog for wellness and inspiration during COVID-19',
    date: '28 May',
    year: '2020',
    source: 'Yahoo News',
    excerpt:
      'When disaster strikes the world, people respond in various ways. Most people want to stay positive and productive amid grim realities. Some want to kn...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/millions-turn-jkyog-wellness-and-inspiration-during-covid-19',
  },
  {
    id: 10,
    title: 'Letter from Senator John Cornyn',
    date: '08 Jul',
    year: '2017',
    source: 'United States Senate',
    excerpt: 'Letter from Senator John Cornyn',
    readMoreUrl: 'https://www.radhakrishnatemple.net/letter-from-senator-john-cornyn',
  },
  {
    id: 11,
    title: 'Special Recognition by the Plano City Council',
    date: '09 Jul',
    year: '2017',
    source: 'indiasnews.net',
    excerpt: 'The City of Plano congratulates Radha Krishna Temple on its Grand Opening!',
    readMoreUrl: 'https://www.radhakrishnatemple.net/special-recognition-plano-city-council',
  },
  {
    id: 12,
    title:
      'Indo-American News: Radha Krishna Temple of Dallas opens its Doors: An 8 Day celebration of Joy and Devotion',
    date: '07 Jul',
    year: '2017',
    source: 'Indo-American News',
    excerpt:
      'ALLEN:The Radha Krishna Temple on 1450 N. Watters Road, Allen, TX 75013 opened its doors on 4 July 2017, at 7 AM, followed by grand, 8-day festival of...',
    readMoreUrl:
      'https://www.radhakrishnatemple.net/indo-american-news-radha-krishna-temple-dallas-opens-its-doors-8-day-celebration-joy-and-devotion',
  },
  {
    id: 13,
    title: 'India Herald: Radha Krishna Temple Opens In Dallas',
    date: '05 Jul',
    year: '2017',
    source: 'India Herald',
    excerpt:
      'The Radha Krishna Temple on 1450 N. Watters Road, Allen, TX 75013 opened its doors on 4 July 2017, followed by grand, 8-day festival of joy and devoti...',
    readMoreUrl: 'https://www.radhakrishnatemple.net/india-herald-radha-krishna-temple-opens-in-dallas',
  },
];

export default function PressReleasesSection() {
  return (
    <section className="bg-gradient-to-b from-white via-gray-50/30 to-white py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="font-marcellus text-4xl md:text-5xl text-gray-900 mb-6" data-aos="fade-up">
            Press Releases
          </h2>
          <p
            className="font-satoshi-regular text-lg text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Official announcements and press releases from Radha Krishna Temple and JKYog
          </p>
        </div>

        {/* Press Releases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pressReleasesData.map((release, index) => (
            <article
              key={release.id}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-gray-200 hover:-translate-y-1"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              {/* Date Badge */}
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500"></div>
                <time className="font-satoshi-medium text-xs text-gray-500 uppercase tracking-wider">
                  {release.date}, {release.year}
                </time>
              </div>

              {/* Source */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-gray-50 text-gray-700 rounded-full text-xs font-satoshi-medium">
                  {release.source}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-marcellus text-xl text-gray-900 mb-4 leading-tight group-hover:text-amber-700 transition-colors duration-300 min-h-[3.5rem]">
                <a href={release.readMoreUrl} className="no-underline">
                  {release.title}
                </a>
              </h3>

              {/* Excerpt */}
              <p className="font-satoshi-regular text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {release.excerpt}
              </p>

              {/* Read More Link */}
              <a
                href={release.readMoreUrl}
                className="inline-flex items-center gap-2 font-satoshi-medium text-sm text-amber-700 hover:text-amber-800 transition-colors duration-300 group/link"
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
