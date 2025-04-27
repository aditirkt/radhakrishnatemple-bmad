import { useMemo } from 'react';

export interface Speaker {
  name: string;
  title: string;
  bio: string;
  image?: string;
}

export interface YogaSession {
  time: string;
  title: string;
  location: string;
  isOnline: boolean;
  speaker?: Speaker;
  description?: string;
}

export interface DaySchedule {
  id: string;
  label: string;
  fullName: string;
  sessions: YogaSession[];
  dayIndex: number;
  image: string;
}

export const useScheduleData = () => {
  const schedule: DaySchedule[] = useMemo(
    () => [
      {
        id: 'day1',
        label: 'DAY 1',
        fullName: 'Friday, June 20',
        dayIndex: 1,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/opening-ceremony-3.webp`,
        sessions: [
          {
            time: '11:00 AM',
            title: 'Yoga Fest Opens',
            location: 'Main Entrance',
            isOnline: false,
            description: 'Dallas Yoga Fest opens to the public. Registration and information desk available.',
          },
          {
            time: '06:00 PM',
            title: 'Opening Ceremony with Swami Mukundananda',
            location: 'Temple Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
              bio: 'Swami Mukundananda is a world-renowned spiritual teacher from India and the founder of JKYog. He is a unique sanyasi, who has a distinguished technical and management educational background from IIT and IIM. Swamiji combines the ancient eastern insights of Vedic knowledge with the modern western revelations of science and psychology.',
            },
            description:
              'Join us for the vibrant inauguration of Dallas Yoga Fest 2024, celebrating wellness, mindfulness, and community.',
          },
          {
            time: '08:00 PM',
            title: 'Day 1 Concludes',
            location: 'All Venues',
            isOnline: false,
            description: 'Day 1 activities conclude. See you tomorrow for a full day of wellness activities!',
          },
        ],
      },
      {
        id: 'day2',
        label: 'DAY 2',
        fullName: 'Saturday, June 21',
        dayIndex: 2,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/schedule-day-2.webp`,
        sessions: [
          {
            time: '06:00 AM',
            title: 'Yoga Fest Day 2 Opens',
            location: 'Main Entrance',
            isOnline: false,
            description: 'Day 2 of the Dallas Yoga Fest begins.',
          },
          {
            time: '07:00 AM',
            title: 'Sunrise Prem Yoga for Flexibility & Longevity',
            location: 'Temple Staircase Outdoor',
            isOnline: false,
            speaker: {
              name: 'Kripa & Lhakpa',
              title: 'Prem Yoga Instructors',
              bio: 'Experienced yoga instructors specializing in traditional Prem Yoga techniques.',
            },
            description:
              'Sunrise Yoga for All class is composed of a flow of asanas using the classical sequence of breathing, gentle warm-up, standing, seated, prone and supine asanas.',
          },
          {
            time: '08:30 AM',
            title: 'Health Fair & Blood Drive',
            location: 'Wellness Center Building',
            isOnline: false,
            speaker: {
              name: 'Health Fair',
              title: 'Health Fair',
              bio: 'Community health initiative providing free screenings and services.',
            },
            description:
              'Join us at the Wellness Center Building for a Health Fair & Blood Drive, promoting community health and well-being.',
          },
          {
            time: '08:30 AM',
            title: 'Breath Work',
            location: 'CICE Hall 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Oksana',
              title: 'Breathwork Specialist',
              bio: 'Specialized in breathwork techniques for stress relief and mindfulness.',
            },
            description:
              "Master effective breathing techniques designed to calm your mind and soothe your body. You'll learn methods like deep diaphragmatic breathing and mindful breathwork to naturally alleviate stress. This is perfect for anyone looking to find balance and peace.",
          },
          {
            time: '08:45 AM',
            title: 'Yoga: Complementary Therapy for Neuropsychological and Medical Diseases',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Sunil Thummala',
              title: 'Certified Neurologist',
              bio: 'Medical professional specializing in neurological conditions and complementary therapies.',
            },
            description:
              'Learn and hear about how Yoga is a complimentary therapy for neuropsychological, musculoskeletal and, medical diseases from Dr Sunil Thummala.',
          },
          {
            time: '09:00 AM',
            title: 'Heart Health by Dr. Rohatgi',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Rohatgi',
              title: 'Cardiologist',
              bio: 'Specialized in cardiovascular health and preventive cardiology.',
            },
            description: "Empower your heart's health journey with Dr. Rohatgi at the Wellness Center Main Hall.",
          },
          // Additional confirmed sessions from Day 2
          {
            time: '09:15 AM',
            title: 'Vinyasa for All with Concepcion',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Concepcion',
              title: 'Ashtanga Vinyasa Yoga Practitioner',
              bio: 'Experienced vinyasa instructor focusing on dynamic flow sequences.',
            },
            description:
              'In this class, you will engage in powerful vinyasa sequences that challenge your physical limits, increase your heart rate, and boost your metabolism.',
          },
          {
            time: '01:00 PM',
            title: 'Enlightening Keynote by Swami Mukundananda',
            location: 'Temple Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader & JKYog Founder',
              bio: 'Swami Mukundananda is a spiritual leader, Vedic scholar, author, and a teacher of Spirituality, Yoga and Meditation from India.',
            },
            description: 'Join us in the Temple Prayer Hall for an enlightening keynote by Swami Mukundananda.',
          },
          {
            time: '04:45 PM',
            title: 'Kids Yoga & Family Yoga Session',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Youth Yoga Instructor',
              title: 'Family Yoga Specialist',
              bio: 'Specialized in making yoga accessible and fun for children and families practicing together.',
            },
            description:
              'A joyful session where families can learn yoga practices together. Suitable for all ages and experience levels.',
          },
          {
            time: '05:30 PM',
            title: 'Sound Healing Concert',
            location: 'CICE 1st Floor Hall',
            isOnline: false,
            speaker: {
              name: 'Suren Shrestha',
              title: 'Sound Healing Therapist',
              bio: 'Suren Shrestha is a certified sound healing practitioner with over 15 years of experience in therapeutic sound techniques.',
            },
            description:
              'Harness the healing power of Himalayan Singing Bowls, using sound and vibration waves to energize cells, promote deep relaxation, and elevate energy levels from low to high, fostering inner peace, calmness, and balance.',
          },
          {
            time: '07:00 PM',
            title: 'Hare Nam Maha Mantra Chanting',
            location: 'Prayer Hall',
            isOnline: false,
            description:
              'Immerse yourself in the profound practice of Hare Nam Maha Mantra chanting at the Prayer Hall.',
          },
          {
            time: '10:00 PM',
            title: 'Day 2 Concludes',
            location: 'All Venues',
            isOnline: false,
            description: 'Day 2 activities conclude. Join us tomorrow for the final day of Yoga Fest!',
          },
        ],
      },
      {
        id: 'day3',
        label: 'DAY 3',
        fullName: 'Sunday, June 22',
        dayIndex: 3,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
        sessions: [
          {
            time: '06:00 AM',
            title: 'Yoga Fest Day 3 Opens',
            location: 'Main Entrance',
            isOnline: false,
            description: 'Final day of the Dallas Yoga Fest begins.',
          },
          {
            time: '07:00 AM',
            title: '108 Surya Namaskar',
            location: 'Outdoor Temple Staircase',
            isOnline: false,
            speaker: {
              name: 'Deviji',
              title: 'Prem Yoga Lead Teacher',
              bio: 'Deviji is an experienced yoga instructor specializing in traditional Surya Namaskar sequences with over 20 years of practice.',
            },
            description:
              'Participate in Outdoor Temple Staircase: 108 Surya Namaskar, a meditative practice for vitality and wellness',
          },
          {
            time: '09:00 AM',
            title: 'Contest Setup: Holistic & Healthy Cooking',
            location: 'CICE Hall 1',
            isOnline: false,
            description:
              'The Healthy Cooking Contest for adults is a fun and popular event for participants from the DFW community. This is an opportunity for people to prepare and enter creative recipes including any type of salad, snacks, entrees, or dessert that use eco-friendly cooking techniques. There will be prizes awarded to the winners!',
          },
          {
            time: '09:30 AM',
            title: 'Healthy Routine from Ayurveda Workshop',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Ayurveda Practitioner',
              title: 'Certified Ayurvedic Health Counselor',
              bio: 'Specialized in integrating Ayurvedic principles into modern daily routines.',
            },
            description:
              'Learn practical Ayurvedic techniques to establish a balanced daily routine for optimal health.',
          },
          {
            time: '10:30 AM',
            title: 'Satsang with Swami Mukundananda',
            location: 'Temple Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader & JKYog Founder',
              bio: 'Swami Mukundananda is a world-renowned spiritual teacher from India and the founder of JKYog. He is a unique sanyasi, who has a distinguished technical and management educational background from IIT and IIM.',
            },
            description:
              'Journey inward with Swami Mukundananda during Satsang in the Prayer Hall, where wisdom illuminates hearts and souls.',
          },
          {
            time: '11:00 AM',
            title: 'Holistic Health Marketplace Expo',
            location: 'CICE Main Floor',
            isOnline: false,
            description:
              'Explore vendors offering wellness products, services, and information at our Marketplace Expo.',
          },
          {
            time: '11:00 AM',
            title: 'Contest Displays: Holistic & Healthy Cooking',
            location: 'CICE Hall 1',
            isOnline: false,
            description: 'CICE Hall 1 invites you to explore Contest Displays showcasing Holistic & Healthy Cooking.',
          },
          {
            time: '11:30 AM',
            title: 'Journey to Wellness: Integrating Ayurveda & Holistic Living',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Holistic Health Expert',
              title: 'Ayurveda and Wellness Integration Specialist',
              bio: 'Dedicated to teaching practical applications of ancient wisdom for modern living.',
            },
            description: 'Discover how to integrate Ayurvedic principles into your daily life for enhanced wellbeing.',
          },
          {
            time: '12:00 PM',
            title: 'Day 3 Concludes',
            location: 'All Venues',
            isOnline: false,
            description:
              'The Dallas Yoga Fest 2024 comes to a close. Thank you for joining us in this celebration of wellness!',
          },
        ],
      },
    ],
    [],
  );

  return schedule;
};

export default useScheduleData;
