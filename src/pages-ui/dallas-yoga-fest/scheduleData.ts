import { useMemo } from 'react';

export interface Speaker {
  name: string;
  title: string;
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
            time: '06:00 PM',
            title: 'Opening Ceremony: Diya Lighting & Cultural Performance',
            location: 'Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
            },
            description: 'Diya lighting and cultural performance for the grand opening of 2025 Dallas Yoga Fest.',
          },
          {
            time: '07:00 PM',
            title: 'Cultural Dance',
            location: 'Grand Stair',
            isOnline: false,
            description: 'Cultural dance performance at the Grand Stair.',
          },
          {
            time: '07:15 PM',
            title: 'Youthful Rhythms for Yogafest Concert',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Concert featuring youthful rhythms celebrating the yoga festival.',
          },
        ],
      },
      {
        id: 'day2',
        label: 'DAY 2',
        fullName: 'Saturday, June 21',
        dayIndex: 2,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/schedule-2.webp`,
        sessions: [
          // Morning Sessions
          {
            time: '07:00 AM',
            title: 'Happy Morning Yoga with Kerry and Lhakpa',
            location: 'Temple Grandstair Outdoor',
            isOnline: false,
            description: 'Sunrise Yoga for All is composed of a flow of Asanas. Suitable for beginners of all levels.',
          },
          {
            time: '08:00 AM',
            title: 'Meditation Session',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'A meditation session designed to quiet the mind and center the soul. This guided practice will help participants connect with their breath, release stress, and cultivate inner peace. Suitable for all levels.',
          },
          {
            time: '08:30 AM',
            title: 'Rise & Flow Yoga with Jay',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Sync your breath with ease pose to find balance between effort and ease in yogasanas. Suitable for yogis of all levels.',
          },
          {
            time: '09:00 AM - 12:00 PM',
            title: 'Health Fair: Blood Drive, CPR, Free Screening & Consultation',
            location: 'CICE 1st Floor',
            isOnline: false,
            description:
              'Participate in our Health Fair including Blood Drive, CPR, and free health screening and consultation.',
          },
          {
            time: '09:15 AM',
            title: 'Breath Work with Oksana',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Oksana',
              title: 'Breathwork Specialist',
            },
            description:
              'Experience tranquility with our Breath Class to Reduce Stress! Master effective breathing techniques designed to calm your mind and soothe your body.',
          },
          {
            time: '09:30 AM',
            title: 'Open Question and Answer by Physicians',
            location: 'CICE 2nd Floor Room',
            isOnline: false,
            description: 'Open Q&A session with physicians for health-related inquiries.',
          },
          {
            time: '10:00 AM',
            title: 'Strength & Stretch with Shreyansh',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Shreyansh',
              title: 'Yoga Instructor',
            },
            description:
              'Dynamic yoga class designed to strengthen your body and focus your mind. Suitable for all levels.',
          },
          {
            time: '10:45 AM',
            title: 'Breathe and Be: Pranayam with Erin',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Erin',
              title: 'Pranayama Instructor',
            },
            description:
              'Learn a portion of the traditional ashtanga pranayama sequence followed by a short, seated meditation.',
          },
          {
            time: '11:00 AM',
            title: 'Health Care Career Exploration Workshop',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description: 'Workshop exploring various healthcare career opportunities.',
          },
          {
            time: '11:30 AM',
            title: 'Ashtanga Basics: Breathe & Move with Dean',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Dean',
              title: 'Ashtanga Yoga Instructor',
            },
            description:
              'Learn the fundamentals of ashtanga yoga as a breathing, moving, and focusing practice suitable for any age or body type.',
          },
          {
            time: '12:00 PM',
            title: 'Panel Discussion Q&A',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description: 'Panel Discussion Q&A session.',
          },
          {
            time: '12:15 PM',
            title: 'Ignite & Align with Con',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Con',
              title: 'Yoga Instructor',
            },
            description:
              'Vinyasa yoga class, designed to ignite your energy and elevate your practice, regardless of your experience level!',
          },
          // Keynote Session
          {
            time: '01:00 PM',
            title:
              'Enlightening Keynote & Book Launch by Swami Mukundananda - Yoga for Harmonizing Your Body, Mind and Soul with the Universe',
            location: 'CICE 1st Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
            },
            description:
              'Keynote and book launch by Swami Mukundananda on harmonizing body, mind, and soul with the universe. Book Launch: Isha Vasya Upanishad.',
          },
          // Afternoon Sessions
          {
            time: '02:00 PM',
            title: 'Wise Moves Chair Yoga with Dr. Shroff',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Wise Moves Chair Yoga is perfect for all ages and abilities. This session blends mindful movement, breathwork, and light stretching using the support of a chair, promoting mobility, balance, and relaxation.',
          },
          {
            time: '02:15 PM',
            title: 'Protect your Health through Ayurveda, Panchakarma & Yoga',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description:
              'Learn how to protect your health from lifestyle disorders like Diabetes, Blood pressure, heart ailments, thyroid, hormonal, and other issues, through Ayurveda, Panchakarma, and Yoga.',
          },
          {
            time: '02:45 PM',
            title: 'Face Yoga & Pranayama with Sagar ji',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Face Yoga mindfully exercises the various muscles and acupressure points on our face to improve appearance and reverse the effects of aging.',
          },
          {
            time: '03:00 PM',
            title: 'Animal Adventures Kids & Family Fun Yoga with Dr. Shroff',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description:
              'Get ready to roar, hop, and stretch! This playful yoga session takes kids and families on a wild journey through the animal kingdom.',
          },
          {
            time: '03:30 PM',
            title: "Babaji's Kriya Yoga with Sreedhar ji",
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              "Learn the first 18 of the 144 kriyas in Babaji's Kriya Yoga. Fundamental elements promote health and lead to stress-free life.",
          },
          {
            time: '03:45 PM',
            title: 'Devotional Beats: Bhakti Flow through Sacred Dance',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Vivek & Monika',
              title: 'BollyX Instructors',
            },
            description:
              'Experience the perfect fusion of fitness and spirituality with our exclusive Dance Fitness Class featuring BollyX instructors, Monika and Vivek. Open for all ages.',
          },
          {
            time: '04:15 PM',
            title: 'Yoga Flow for Focus & Concentration with Ananda',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Yoga class for those who want to deepen the practice of many different yoga asanas systematically. Recommended for those who have some yoga practice.',
          },
          {
            time: '05:00 PM',
            title: 'Heart Centered Meditation & Breathing',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Experience a deeply nourishing journey into the heart through guided meditation and conscious breathing. Open for all ages.',
          },
          {
            time: '05:30 PM',
            title: 'Sound Healing Concert: Vibration of Peace',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description:
              'Using instruments like crystal bowls, gongs, chimes, and vocal tones, this sound healing concert creates a meditative space for deep rest and energetic alignment.',
          },
          {
            time: '07:00 PM',
            title: 'Hare Nam Maha Mantra Chanting',
            location: 'Prayer Hall',
            isOnline: false,
            description: 'Community mantra chanting session in the Prayer Hall.',
          },
        ],
      },
      {
        id: 'day3',
        label: 'DAY 3',
        fullName: 'Sunday, June 22',
        dayIndex: 3,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/schedule-3.jpg`,
        sessions: [
          {
            time: '07:00 AM',
            title: 'Outdoor Temple Grandstair - 108 Surya Namaskar',
            location: 'Outdoor Temple Grandstair',
            isOnline: false,
            description:
              'Take the 108 Sun Salutation Challenge! In this session, Devi will guide you gradually how to start and how to bring out your best potential physically and mentally.',
          },
          {
            time: '09:00 AM',
            title: 'Contest Setup - Holistic & Healthy Cooking',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Setup for the Holistic and Healthy Cooking contest.',
          },
          {
            time: '09:00 AM',
            title: 'Nauli: Theory and Practice with Jason',
            location: 'Wellness Center',
            isOnline: false,
            description:
              "Nauli is part of the Indian medicine system Ayurveda and has been used for centuries in yoga practices. In this workshop, you'll learn its origins and uses. You'll also learn how to teach yourself nauli.",
          },
          {
            time: '10:30 AM - 12:30 PM',
            title: 'Satsang with Swami Mukundananda',
            location: 'Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
            },
            description: 'Spiritual discourse and gathering with Swami Mukundananda.',
          },
          {
            time: '11:00 AM',
            title: 'Contest Displays – Holistic & Healthy Cooking',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Display of entries for the Holistic and Healthy Cooking contest.',
          },
          {
            time: '12:30 PM',
            title: 'Food Tasting',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Food tasting for the cooking contest entries.',
          },
          {
            time: '01:15 PM',
            title: 'Award Ceremony: Healthy Cooking Contest',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Award ceremony for the Holistic and Healthy Cooking contest.',
          },
          {
            time: '01:45 PM',
            title: 'Collaboration with Yoga SVYASA: The Role of Yoga Managing Diabetes & Improving Heart Health',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Smitha Mallaiah and Vishwarup N.',
              title: 'Yoga SVYASA Representatives',
            },
            description: 'Session on Managing Diabetes & improving Heart Health by Smitha Mallaiah and Vishwarup N.',
          },
          {
            time: '04:00 PM',
            title: 'Concluding Remarks',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Closing ceremony and concluding remarks for Dallas Yoga Fest 2025.',
          },
        ],
      },
    ],
    [],
  );

  return schedule;
};
export default useScheduleData;
