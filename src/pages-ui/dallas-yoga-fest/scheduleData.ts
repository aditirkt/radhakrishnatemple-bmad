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
            time: '06:00 PM - 08:00 PM',
            title: 'Opening Ceremony with Swami Mukundananda',
            location: 'Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
            },
            description:
              'Join us for the vibrant inauguration of Dallas Yoga Fest 2025, celebrating wellness, mindfulness, and community.',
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
            time: '07:00 AM',
            title: 'Happy Morning Yoga',
            location: 'Temple Grandstair Outdoor',
            isOnline: false,
            description:
              'Start your day with invigorating outdoor yoga sessions on the temple grand stair, embracing the morning sun and fresh air.',
          },
          {
            time: '08:00 AM',
            title: 'Meditation',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Engage in a peaceful meditation session to center your mind and prepare for the day ahead.',
          },
          {
            time: '08:30 AM',
            title: 'Welcoming: Health Fair & Health Talks',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description:
              'Participate in our Health Fair featuring various health talks by experts, offering insights into holistic well-being.',
          },
          {
            time: '08:30 AM',
            title: 'Rise & Flow: Yoga with Jay',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description:
              'Join Jay for a dynamic yoga session focusing on rising energy and flowing movements to invigorate your body.',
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
            description: 'Master effective breathing techniques designed to calm your mind and soothe your body.',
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
            description: 'Enhance your strength and flexibility with Shreyansh in this comprehensive yoga session.',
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
              'Experience the calming effects of pranayama with Erin, focusing on breath control and inner peace.',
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
            description: 'Learn the basics of Ashtanga yoga with Dean, focusing on breathing techniques and movement.',
          },

          {
            time: '12:15 PM',
            title: 'Ignite & Align',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            speaker: {
              name: 'Con',
              title: 'Yoga Instructor',
            },
            description:
              'Join Con for a session designed to ignite your inner energy and align your physical and mental states.',
          },

          {
            time: '01:00 PM',
            title: 'Enlightening Keynote by Swami Mukundananda',
            location: 'CICE 1st Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
            },
            description:
              'Join us for an enlightening keynote address by Swami Mukundananda, sharing insights on spirituality and wellness.',
          },
          {
            time: '02:00 PM',
            title: 'Ayurvedic Workshop',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description: 'Ayurvedic workshop exploring traditional healing practices.',
          },
          {
            time: '02:00 PM',
            title: 'Wise Moves Chair Yoga with Dr. Shroff',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Chair Yoga session with Dr. Shroff designed for accessibility and comfort.',
          },
          {
            time: '02:45 PM',
            title: 'Kriya Yoga or Pranayam',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Session focused on Kriya Yoga or Pranayama breathing techniques.',
          },
          {
            time: '03:30 PM',
            title: 'Animal Adventures Kids & Family Fun Yoga with Dr. Shroff',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description:
              'Fun Yoga for kids and families with Dr. Shroff, incorporating animal poses and playful movements.',
          },
          {
            time: '03:30 PM',
            title: 'Yoga Vyasa',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Traditional yoga session in the Vyasa tradition.',
          },
          {
            time: '04:00 PM',
            title: 'Dance in Devotion - Vivek',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description: 'Devotional dance session with Vivek, expressing spirituality through movement.',
          },
          {
            time: '04:15 PM',
            title: 'Face Yoga & Pranayama',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Face Yoga and Pranayama techniques with Sagar ji for facial relaxation and rejuvenation.',
          },

          {
            time: '05:00 PM',
            title: 'Meditation',
            location: 'CICE 2nd Floor Practice Hall',
            isOnline: false,
            description: 'Guided meditation session for inner peace and mindfulness.',
          },
          {
            time: '05:30 PM',
            title: 'Sound Healing Concert',
            location: 'Lecture Hall/CICE 1st Floor',
            isOnline: false,
            description: 'Immersive sound healing concert featuring therapeutic vibrations and frequencies.',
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
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
        sessions: [
          {
            time: '07:00 AM',
            title: '108 Surya Namaskar',
            location: 'Outdoor Temple Grandstair',
            isOnline: false,
            description: 'Outdoor Surya Namaskar session with 108 sun salutations at the Temple Grandstair.',
          },

          {
            time: '09:00 AM',
            title: 'Nauli: Theory and Practice',
            location: 'Wellness Center',
            isOnline: false,
            description: 'Theory and practice of Nauli with Jason, exploring this advanced yogic cleansing technique.',
          },
          {
            time: '10:30 AM - 12:30 PM',
            title: 'Satsang with Swami Mukundananda',
            location: 'Prayer Hall',
            isOnline: false,
            description: 'Spiritual discourse and gathering with Swami Mukundananda in the Prayer Hall.',
          },
          {
            time: '11:00 AM',
            title: 'Contest Displays – Holistic & Healthy Cooking',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: "Displays for Holistic & Healthy Cooking contest featuring participants' creations.",
          },
          {
            time: '12:30 PM',
            title: 'Tasting',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Tasting session for the Holistic & Healthy Cooking contest entries.',
          },
          {
            time: '01:00 PM',
            title: 'Ayurveda Cooking Workshop & Healthy Juice',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Ayurveda cooking workshop and healthy juice making demonstration.',
          },
          {
            time: '02:00 PM',
            title: 'Awards & Concluding Remarks',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Awards ceremony for contest winners and concluding remarks for Dallas Yoga Fest 2025.',
          },
        ],
      },
    ],
    [],
  );

  return schedule;
};
export default useScheduleData;
