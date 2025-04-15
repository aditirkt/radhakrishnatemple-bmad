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
        fullName: 'Day 1',
        dayIndex: 1,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/opening-ceremony-3.webp`,
        sessions: [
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
        ],
      },
      {
        id: 'day2',
        label: 'DAY 2',
        fullName: 'Day 2',
        dayIndex: 2,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/day2-sessions.webp`,
        sessions: [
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
            time: '09:30 AM',
            title: 'Yoga & Exercise-related Injury: Cause, Prevention & Cure',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Nick Shroff',
              title: 'MD, FACS, E-RYT Professor, Research & Teaching Faculty',
              bio: 'Medical doctor and certified yoga instructor with expertise in injury prevention.',
            },
            description:
              'Physical activity, exercise, and yoga have the potential for injuries. This necessitates understanding preventive measures and appropriate responses to injuries to avoid overstretching and improper techniques.',
          },
          {
            time: '09:30 AM',
            title: 'Power of Breath with Shreyansh',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Shreyansh',
              title: 'Yoga Practitioner',
              bio: 'Specialized in pranayama and breathing techniques for holistic wellness.',
            },
            description:
              "In this session, you will learn different pranayamas, breathing exercises, and unlock the true potential of the breath. You'll gain a thorough understanding of nadi shodhana.",
          },
          {
            time: '10:00 AM',
            title: 'Performance 1: Yoga Shakti Dance',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Radhika Agarwal',
              title: 'Yoga Dance Performer',
              bio: 'Trained dancer specializing in yogic movement and expression.',
            },
            description: 'Experience the grace and power of Yoga Shakti Dance with Radhika Agarwal at CICE, 1st Floor.',
          },
          {
            time: '10:00 AM',
            title: 'Eat Smart, Live Smart by Dietician Gauri Junnarkar',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Gauri Junnarkar',
              title: 'Dietician',
              bio: 'Nutrition expert specializing in holistic dietary approaches.',
            },
            description:
              'Nourish your body and mind with Eat Smart, Live Smart by Dietician Gauri Junnarkar at the Wellness Center Main Hall.',
          },
          {
            time: '10:00 AM',
            title: 'Spine Centric Yoga with Jay',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Jay La Vie',
              title: 'Legacy Lululemon Ambassador for Texas',
              bio: 'Yoga instructor specializing in spine health and alignment.',
            },
            description:
              'Created for yogis of all levels, we will sync our breath with each pose and find the balance between effort and ease in sun salutations and flow. The practice will end with a little restorative movement for relaxation and peace.',
          },
          {
            time: '10:05 AM',
            title: 'Dance Fitness (BollyX) with Monika & Vivek',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Monika & Vivek',
              title: 'BollyX instructor',
              bio: 'Fitness instructors specializing in Bollywood-inspired dance workouts.',
            },
            description:
              'Groove to the beats of devotional songs as you burn calories, tone your body, and uplift your soul.',
          },
          {
            time: '10:15 AM',
            title: 'Kriya Yoga: Lifestyle for Spiritual Awakening',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Maitri & Mark',
              title: 'E-RYT 500, YACEP teacher with Yoga Alliance',
              bio: 'Certified yoga instructors specializing in Kriya Yoga techniques.',
            },
            description:
              "Embark on a transformative journey with Kriya Yoga: Lifestyle for Spiritual Awakening, guided by Maitri & Mark's wisdom and expertise.",
          },
          {
            time: '10:30 AM',
            title: 'Relaxed Breathing for Enhanced Sleep',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Nick Shroff',
              title: 'MD, FACS, E-RYT Professor, Research & Teaching Faculty',
              bio: 'Medical doctor and yoga instructor with expertise in sleep enhancement techniques.',
            },
            description:
              'Sleep is pivotal to cognitive function, metabolic regulation, and overall health. Embracing mindful breathing and relaxation techniques improves sleep quality. This session will highlight the transformative power of slow abdominal diaphragmatic breathing and assist with better sleep quality.',
          },
          {
            time: '10:45 AM',
            title: 'Gentle Flow Yoga Class',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Dr. Shamita Trivedi',
              title: 'Endocrinologist',
              bio: 'Medical doctor specializing in hormone health and gentle yoga practices.',
            },
            description:
              'This class will be focusing on stretching and bringing back good range of motion throughout the body. We will move through all the different planes of motion to reset our body to thrive in health! The practice will help with rejuvenating the mind, body and soul as well as help to strengthen our bodies through injury prevention.',
          },
          {
            time: '10:45 AM',
            title: 'Pranayam, Face Yoga & Laughter',
            location: 'Seva Kunj',
            isOnline: false,
            speaker: {
              name: 'Sagar',
              title: 'Prem Yoga Teacher',
              bio: 'Specialized in facial yoga and laughter yoga techniques.',
            },
            description:
              'Face yoga is about bringing the joy of Union with divinity in our face by allowing the facial muscles to be exercised, our mind to be relaxed with divine knowledge and being conscious of emotions and managing the thoughts and feelings.',
          },
          {
            time: '10:50 AM',
            title: 'Performance 2: Bal Mukund Kids Yoga',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Bal Mukund Kids',
              title: 'Youth Yoga Group',
              bio: "Children's yoga program focused on playful movement and mindfulness.",
            },
            description:
              'Join us on the 1st Floor of CICE for Performance 2: Bal Mukund Kids Yoga, a joyful exploration of yoga for children.',
          },
          {
            time: '11:00 AM',
            title: 'Self-Defense Tips & Kickboxing for Fitness',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Kerry',
              title: 'Mixed Martial Arts Black-belt',
              bio: 'Martial arts expert specializing in self-defense techniques.',
            },
            description: 'Explore Self-Defense Tips & Kickboxing for Fitness with Kerry on the 1st Floor of CICE.',
          },
          {
            time: '11:00 AM',
            title: 'Vaccination for Adults',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Mamta Jain',
              title: 'Certified Neurologist',
              bio: 'Medical professional specializing in adult preventive care.',
            },
            description:
              'Join Dr. Mamta Jain at the Wellness Center Main Hall for Adult Vaccination: Protecting Health Together.',
          },
          {
            time: '11:30 AM',
            title: 'Performance 3: Satyam Shivam Yoga Dance',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Arshi Agarwal',
              title: 'Yoga Dance Performer',
              bio: 'Specialized in expressive yoga dance performances.',
            },
            description:
              'Experience the harmonious blend of movement and spirituality with Satyam Shivam Yoga Dance by Arshi Agarwal, at CICE 1st Floor.',
          },
          {
            time: '11:30 AM',
            title: 'Fundamentals of Ashtanga Yoga',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Dean Hollingsworth',
              title: 'SYC Authorized Ashtanga Teacher',
              bio: 'Authorized Ashtanga instructor with years of traditional practice experience.',
            },
            description:
              'Dean will share the fundamentals of ashtanga yoga as a breathing, moving, and focusing practice that any age and body type can do.',
          },
          {
            time: '11:30 AM',
            title: 'Meditation for Heart Health',
            location: 'Seva Kunj',
            isOnline: false,
            speaker: {
              name: 'Marika',
              title: 'Certified Yoga Master',
              bio: 'Meditation expert focusing on cardiovascular benefits of mindfulness practices.',
            },
            description:
              'Discover the transformative benefits of Meditation for Heart Health led by Marika at Seva Kunj.',
          },
          {
            time: '11:30 AM',
            title: 'Metabolic Syndrome',
            location: 'Wellness Center Main Hall',
            isOnline: false,
            speaker: {
              name: 'Dr. Bhagdure',
              title: 'Certified Neurologist',
              bio: 'Medical doctor specializing in metabolic conditions and neurological health.',
            },
            description:
              'Wellness Center Main Hall presents an enlightening session on Metabolic Syndrome by Dr. Bhagdure.',
          },
          {
            time: '11:35 AM',
            title: 'Learn CPR Training Workshop (Certification Available)',
            location: 'Wellness Center Building',
            isOnline: false,
            speaker: {
              name: 'CPR Trainer',
              title: 'Certified Expert',
              bio: 'Professional CPR instructor certified in emergency response training.',
            },
            description: 'Wellness Center Building hosts a CPR Training Workshop where certification is available.',
          },
          {
            time: '12:00 PM',
            title: 'Chant Thy Name: Nada Yoga for All',
            location: 'Seva Kunj',
            isOnline: false,
            speaker: {
              name: 'Sathya Mahesh',
              title: "National coordinator for Children's wing of HSS",
              bio: 'Specialist in Nada Yoga and devotional chanting practices.',
            },
            description:
              'In this class, Kids and Adult both will experience wonderful devotional chants with Sathya ji.',
          },
          {
            time: '12:10 PM',
            title: 'Organ Donation & Stem Cell Donation',
            location: 'Wellness Center Building',
            isOnline: false,
            description: 'Wellness Center Building: Explore Organ and Stem Cell Donation Awareness.',
          },
          {
            time: '12:15 PM',
            title: 'Traditional Ashtanga Pranayama',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Erin',
              title: 'Ashtanga Pranayama Instructor',
              bio: 'Specialized in traditional Ashtanga breathing techniques.',
            },
            description: 'CICE 2nd Floor: Dive into the ancient practice of Ashtanga Pranayama with Erin.',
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
            time: '02:15 PM',
            title: "Yoga Demo: Bharata Vedamuga 'Shiva Tandav'",
            location: 'CICE 1st Floor',
            isOnline: false,
            description:
              "CICE 1st Floor invites you to witness a mesmerizing Yoga Demo: Bharata Vedamuga 'Shiva Tandav'.",
          },
          {
            time: '02:20 PM',
            title: 'Yoga Demo: Partner Yoga Flow',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: 'Experience the harmony of Partner Yoga Flow in our upcoming Yoga Demo.',
          },
          {
            time: '02:25 PM',
            title: 'Yoga Demo: An Ode to Devotion & Yoga Sutra',
            location: 'CICE 1st Floor',
            isOnline: false,
            description: "CICE 1st Floor: Experience 'An Ode to Devotion & Yoga Sutra' in our Yoga Demo.",
          },
          {
            time: '02:30 PM',
            title: 'Nauli: Theory and Practice',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Jason Levitt',
              title: 'Nauli Expert',
              bio: 'Specialized in advanced yogic cleansing techniques and practices.',
            },
            description:
              "In this workshop, you'll learn Nauli's origins and uses and you'll also learn how to teach yourself nauli.",
          },
          {
            time: '02:35 PM',
            title: 'Ayurveda Workshop',
            location: 'CICE 1st Floor',
            isOnline: false,
            speaker: {
              name: 'Dr. Dhanada',
              title: 'VedAcharya',
              bio: 'Ayurvedic doctor with expertise in traditional healing systems.',
            },
            description:
              'Delve into the ancient wisdom of holistic healing at the CICE 1st Floor Ayurveda Workshop with Vedacharya Dr. Dhanada.',
          },
          {
            time: '03:15 PM',
            title: 'Aparigraha: The Art of Letting Go and Non-attachment',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Taylor Wirht',
              title: 'Yoga Teacher and Ayurveda Mentor',
              bio: 'Yoga philosophy expert focusing on the yamas and niyamas.',
            },
            description:
              'CICE 2nd Floor: Embark on a transformative journey into Aparigraha, the profound art of letting go and embracing non-attachment, with Taylor.',
          },
          {
            time: '04:00 PM',
            title: 'Kundalini Yoga',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Diana',
              title: 'Kundalini Yoga Instructor',
              bio: 'Specialized in Kundalini awakening practices and energy work.',
            },
            description:
              'The rising of kundalini energy and alignment of the chakras is called Kundalini Awakening. When you experience a Kundalini Awakening you connect to a larger, god-like creative consciousness that lies dormant in everyone.',
          },
          {
            time: '04:45 PM',
            title: 'Yoga Flow for Focus & Concentration',
            location: 'CICE 2nd Floor',
            isOnline: false,
            speaker: {
              name: 'Ananda',
              title: 'Yoga Instructor',
              bio: 'Yoga teacher specializing in mindfulness and concentration practices.',
            },
            description:
              'Join Ananda on the CICE 2nd Floor for a Yoga Flow session designed to enhance focus and concentration.',
          },
        ],
      },
      {
        id: 'day3',
        label: 'DAY 3',
        fullName: 'Day 3',
        dayIndex: 3,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
        sessions: [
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
            title: 'Contest Displays: Holistic & Healthy Cooking',
            location: 'CICE Hall 1',
            isOnline: false,
            description: 'CICE Hall 1 invites you to explore Contest Displays showcasing Holistic & Healthy Cooking.',
          },
          {
            time: '12:30 PM',
            title: 'Tasting',
            location: 'CICE Hall 1',
            isOnline: false,
            description: 'CICE Hall 1 invites you to taste Holistic & Healthy Cooking recipes.',
          },
          {
            time: '01:00 PM',
            title: 'Ayurveda Cooking Workshop & Healthy Juice',
            location: 'CICE Hall 1',
            isOnline: false,
            description: 'Ayurveda Cooking Workshop: Discover the Art of Nourishment Through Healthy Juices.',
          },
          {
            time: '02:00 PM',
            title: 'Awards & Concluding Remarks',
            location: 'CICE Hall 1',
            isOnline: false,
            description:
              "Join us as we celebrate the accomplishments of our participants and reflect on the meaningful journey we've shared together",
          },
        ],
      },
      {
        id: 'day4',
        label: 'DAY 4',
        fullName: 'Day 4',
        dayIndex: 4,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/special-events.webp`,
        sessions: [
          {
            time: '06:00 PM',
            title: 'Opening Ceremony with Swami Mukundananda',
            location: 'Temple Prayer Hall',
            isOnline: false,
            speaker: {
              name: 'Swami Mukundananda',
              title: 'Global Spiritual Leader and JKYog Founder',
              bio: 'Swami Mukundananda is a world-renowned spiritual teacher from India and the founder of JKYog.',
            },
            description:
              'Join us for the vibrant inauguration of Dallas Yoga Fest 2024, celebrating wellness, mindfulness, and community.',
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
            time: '05:30 AM',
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
        ],
      },
    ],
    [],
  );

  return schedule;
};

export default useScheduleData;
