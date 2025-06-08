import { useState } from 'react';

// Font Awesome User Icon SVG
const userIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
  <path fill="currentColor" d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"/>
</svg>`;

// Simple CSS for animations

// Define types for TypeScript
interface Session {
  topic: string;
  time: string;
  description: string;
}

interface Teacher {
  id: number;
  name: string;
  bio: string;
  sessions: Session[];
  contact: string;
  image?: string;
}

// Mandala image paths
const mandalaImages = {
  mandala1: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-1.png',
  mandala2: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-2.png',
  mandala3: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-3.png',
};

// Teacher data
const teacherData: Teacher[] = [
  {
    id: 1,
    name: 'Dr. Nick Shroff',
    bio: 'Nick Shroff, MD, FACS, E-RYT Professor, Research & Teaching Faculty, Yoga University. Dr. Nick Shroff is a cancer surgeon, Yoga-Alliance teacher, and sports and fitness coach. His goal-oriented, integrative medical knowledge combines mindful breathing, meditation, exercises, and holistic living to improve the health and well-being of people of all ages.',
    sessions: [
      {
        topic: 'Wise Moves Chair Yoga',
        time: 'June 21, 2:00 PM',
        description:
          'Gentle, accessible, and empowering — Wise Moves Chair Yoga is perfect for all ages and abilities. This session blends mindful movement, breathwork, and light stretching using the support of a chair, promoting mobility, balance, and relaxation. Ideal for beginners, seniors, or anyone looking for a grounded yoga experience.',
      },
    ],
    contact: 'Ph: 432-352-0219',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/dr-shroff.jpeg',
  },
  {
    id: 2,
    name: 'Devi',
    bio: "Devi's upbringing in Myanmar instilled in her the invaluable traditional values of spirituality & meditation. With over 15 years of teaching experience in the wellness field, she is an experienced ERYT 500 in yoga and meditation, as well as a certified Ayurvedic Medicine educator. Devi's expertise & her accomplished training extends to contemporary health, personal training, kinesiology, nutrition, exercise therapy, silent courses, meditation training and many different lineages of yoga. Currently, she is serving JKYog as a Prem Yoga lead teacher.",
    sessions: [
      {
        topic: '108 Surya Namaskar',
        time: 'June 22, 7:00 AM',
        description:
          'Take the 108 Sun Salutation Challenge! Doing 108 Sun Salutations can be challenging and requires stamina, physical fitness, and above all mental resolve and discipline. In this session, Devi will guide you gradually how to start and how to bring out your best potential physically and mentally. Benefits of Surya Namaska are immense!',
      },
      {
        topic: 'Meditation',
        time: 'June 21, 8:00 AM',
        description:
          'Join us for a calming and rejuvenating meditation session designed to quiet the mind and center the soul. This guided practice will help participants connect with their breath, release stress, and cultivate inner peace. Suitable for all levels, this session offers a gentle yet powerful experience of mindfulness and presence—perfect for enhancing your yoga journey.',
      },
    ],
    contact: 'Ph: 424-337-9642',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Devi.jpeg',
  },
  {
    id: 3,
    name: 'Oksana',
    bio: 'Meet Oksana: Your Breathwork Guide. Join Oksana, a dedicated breathwork practitioner with over five years of experience, on a transformative journey to wellness and inner peace. With a deep passion for helping others connect to their breath and unlock their full potential, Oksana combines expert knowledge with a compassionate approach. Her classes are designed to guide you through powerful breathing techniques that reduce stress, enhance mental clarity, and promote overall well-being.',
    sessions: [
      {
        topic: 'Breath Work',
        time: 'June 21, 9:15 AM',
        description:
          "Experience tranquility with our Breath Class to Reduce Stress! Master effective breathing techniques designed to calm your mind and soothe your body. In our expert-led sessions, you'll learn methods like deep diaphragmatic breathing and mindful breathwork to naturally alleviate stress.",
      },
    ],
    contact: 'Ph: 940-365-4422',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Oksana.jpeg',
  },
  {
    id: 4,
    name: 'Jason Levitt',
    bio: 'Jason Levitt learned nauli in San Francisco in 2006 and has been practicing yoga for over twenty-five years. Is there such a thing as a nauli "expert"? If there is, he\'d like to meet them.',
    sessions: [
      {
        topic: 'Learn the powerful yogic cleansing Nauli: Theory and Practice',
        time: 'June 22, 9:00 AM',
        description:
          'Nauli is part of the Indian medicine system Ayurveda and has been used for centuries in yoga practices. Nauli is mentioned in the book "Light on Yoga" (posture #202) and the "Hatha Yoga Pradipika" yet it is rarely taught. In this workshop, you\'ll learn its origins and uses. You\'ll also learn how to teach yourself nauli.',
      },
    ],
    contact: 'Ph: 408-614-6166',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Jason Levitt.jpg',
  },
  {
    id: 5,
    name: 'Shreyansh',
    bio: 'Shreyansh is an enthusiastic and passionate yoga instructor with over 12 years of dedicated practice. His day begins at 4am with 45 minutes of pranayama and dhyan (mediation), followed by 90 minutes of rigorous asana practice. A committed practitioner, Shreyansh has competed at the USA Yoga Asana Championship, where he proudly secured 7th place at the national level. His classes reflect deep discipline, mindfulness, and a love for sharing the transformative power of yoga.',
    sessions: [
      {
        topic: 'Strength & Stretch',
        time: 'June 21, 10:00 AM',
        description:
          "Join us for a dynamic yoga class designed to strengthen your body and focus your mind. We'll begin with calming pranayama (breathwork) to ground and center, then ease into gentle stretches to warm up. Flow through energizing Sun Salutations, standing poses, and lengthen deeply with forward bends. We'll close with soothing guided relaxation to help you unwind and leave feeling strong, balanced, and refreshed.",
      },
    ],
    contact: 'Ph: 469-236-1823',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Shreyansh.jpg',
  },
  {
    id: 6,
    name: 'Sagar',
    bio: 'Sagar has been practicing yoga for many years. He was introduced to formal Yoga practice when he was in college by practitioners from Swamy Vivekananda Kendra, India. He has been practicing yoga in United States with HSS, SVYASA and now with JKYog as a Registered Prem Yoga Teacher. Sagar has been a practicing engineer, management consultant, and now an IT professional focusing on organizational transformation.',
    sessions: [
      {
        topic: 'Face Yoga & Pranayama',
        time: 'June 21, 2:45 PM',
        description:
          'Face exercise is about mindfully exercising the various muscles and acupressure points on our face to improve our appearance and reverse or slow down the degradation of face structure and tone blamed on aging. Face yoga is about bringing the joy of Union with divinity in our face by allowing the facial muscles to be exercised, our mind to be relaxed with divine knowledge and being conscious of emotions and managing the thoughts and feelings to bring beneficial effects on our faces.',
      },
    ],
    contact: 'Ph: 940-202-9865',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Sagar.jpg',
  },
  {
    id: 7,
    name: 'Monika',
    bio: "Introducing Monika, a multi-talented BollyX instructor who captivates audiences with her vibrant dance routines. Beyond the dance floor, she mesmerizes with her soulful voice and skillful guitar playing at concerts. A devout devotee of Radha Krishna, Monika's artistic talents are infused with divine devotion, creating a harmonious blend of music, dance, and spirituality.",
    sessions: [
      {
        topic: 'Devotional beats: Bhakti Flow through Sacred Dance',
        time: 'June 21, 3:30 PM',
        description:
          'Experience the perfect fusion of fitness and spirituality with our exclusive Dance Fitness Class featuring BollyX instructors Monika and Vivek. Get ready to groove to the beats of devotional songs as you burn calories, tone your body, and uplift your soul. Join us for an energetic and soulful workout session like never before!',
      },
    ],
    contact: 'Ph: 201-761-9535',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Monika.jpg',
  },
  {
    id: 8,
    name: 'Vivek',
    bio: 'Meet Vivek, a dynamic BollyX instructor who brings infectious energy to every dance session. With a keen eye for capturing moments, he embraces his passion for photography, capturing the essence of life through his lens. As a devoted follower of Radha Krishna, Vivek also shines as a charismatic host and emcee, effortlessly connecting with audiences and infusing his events with spiritual grace.',
    sessions: [
      {
        topic: 'Devotional Dance',
        time: 'June 21, 3:30 PM',
        description:
          'Join Vivek for an energetic and soulful workout session combining devotional music with dynamic movement.',
      },
    ],
    contact: 'Ph: 972-273-0307',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Vivek.jpg',
  },
  {
    id: 9,
    name: 'Con',
    bio: "Concepcion's journey into the world of yoga began 12 years ago when she discovered the profound impact it had on her physical, mental, and spiritual well-being. Inspired by her personal transformation, she embarked on a dedicated path of learning and exploration, deepening her practice and expanding her knowledge through various workshops and over 700 hours of teacher training. With a deep-rooted connection to the transformative power of yoga, Concepcion's main practice revolves around the dynamic and rigorous discipline of Ashtanga Vinyasa Yoga.",
    sessions: [
      {
        topic: 'Ignite and Align',
        time: 'June 21, 12:15 PM',
        description:
          "Welcome to our 40-minutes vinyasa yoga class, designed to ignite your energy and elevate your practice, regardless of your experience level! Through a carefully curated sequence of poses, breath-work, and mindful movement, you'll experience a full body workout that enhances strength, flexibility, and mental focus. In this class, you will engage in powerful vinyasa sequences that challenge your physical limits, increase your heart rate, and boost your metabolism.",
      },
    ],
    contact: 'Ph: 469-226-5126',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Concepcion.jpg',
  },
  {
    id: 10,
    name: 'Erin',
    bio: 'Erin Patton, SYC Authorized Ashtanga Teacher',
    sessions: [
      {
        topic: 'Breathe and Be (Pranayama Session)',
        time: 'June 21, 10:45 AM',
        description:
          'In this Class, Erin will introduce a portion of the traditional ashtanga pranayama sequence followed by a short, seated meditation.',
      },
    ],
    contact: 'Ph: 469-216-0888',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Erin.jpg',
  },
  {
    id: 11,
    name: 'Dean',
    bio: 'Dean Hollingsworth SYC Authorized Ashtanga Teacher. He travels to Mysore, India annually since 2014 to deepen his own practice with his teacher, Sharath Jois and shares what he has learned with the DFW community at Dallas Ashtanga Yoga Shala.',
    sessions: [
      {
        topic: 'Ashtanga Basics: Breathe & Move',
        time: 'June 21, 11:30 AM',
        description:
          'Dean will share the fundamentals of ashtanga yoga as a breathing, moving, and focusing practice that Any age and body type can do.',
      },
    ],
    contact: 'Ph: 469-216-0888',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Dean.jpg',
  },
  {
    id: 12,
    name: 'Jay',
    bio: 'Jay La Vie began his yoga journey in 2014. Since then, he has taught classes, workshops, and led trainings all over the country and across the world in places such as the South of France to Hawaii and everywhere else in between. "I believe that movement and practice is key to finding a sense of peace within one\'s self." He is currently a Legacy Lululemon Ambassador for Texas, and currently resides in North Texas sharing his teaching throughout the Dallas metroplex.',
    sessions: [
      {
        topic: 'Rise and Flow',
        time: 'June 21, 8:30 AM',
        description:
          'Beginning with a short guided breath meditation, we will prepare the mind to get into the present moment. Afterwards, while using the breath as a guide, this movement/yoga session will help to lengthen and open your spine. Created for yogis of all levels, we will sync our breath with each pose and find the balance between effort and ease in sun salutations and flow. The practice will end with a little restorative movement for relaxation and peace.',
      },
    ],
    contact: '',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Jay.jpg',
  },
  {
    id: 13,
    name: 'Marika',
    bio: 'Marika received training in yoga and somatic from both US and Indian teachers, including Himalayan Institute and Center for Body, Mind and Movement. She strives to give each yoga student a holistic body, mind, and soul experience. Marika incorporates embodied anatomy and somatics along with the JKYog system of yoga, founded by Swami Mukundananda. Marika specializes in experiential Yoga for the Body Mind & Soul to help people across all age groups holistically transform themselves. She is passionate about using yoga as a Toolbox for Holistic Future of Excellence of youth including using Yoga to help special needs kids excel.',
    sessions: [
      {
        topic: 'Heart Centered Meditation & Breathing',
        time: 'June 21, 5:00 PM',
        description:
          'Experience a deeply nourishing journey into the heart through guided meditation and conscious breathing. This session invites you to open your heart space, release emotional tension, and foster compassion, connection, and inner harmony. Gentle breathwork techniques will support relaxation and emotional balance, making this practice accessible and enriching for all levels.',
      },
    ],
    contact: 'Ph: 724-691-8001',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Marika.jpg',
  },
  {
    id: 14,
    name: 'Etani',
    bio: 'Etani has trained as a Sound Healer under the guidance of Suren Shestra- the founder of Atma Buti Sound and Vibration School. She is a classically trained pianist and a local business owner of a music school in Frisco called 7 Notes. After many years of performing the music of others, Etani felt drawn to use her musical gifts for a greater purpose in the healing arts and founded Sonic 7 Chakras. She leads group and individual sessions in Sound Healing.',
    sessions: [
      {
        topic: 'Sound Healing Concert: Vibration of Peace',
        time: 'June 21, 5:30 PM',
        description:
          'Immerse yourself in a soothing sonic journey designed to calm the mind, relax the body, and uplift the spirit. Using instruments like crystal bowls, gongs, chimes, and vocal tones, this sound healing concert creates a meditative space for deep rest and energetic alignment. Let the healing vibrations wash over you and restore balance from within.',
      },
    ],
    contact: 'Email: sound@sonic7chakras.com',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Etani.jpg',
  },
  {
    id: 15,
    name: 'Kerry McCormick',
    bio: 'Kerry McCormick is a native Texan, whose parents channeled her natural energy into physical activities such as dance, swimming, skating, track and field and basketball. As an adult, she continues to express her love of movement in various forms of dance such as tap, jazz, ballet, hip-hop and lyrical as a performer and instructor. She is a black-belt under the lineage of Kung Fu Sansoo and trained in the mixed martial arts styles of Brazilian Jiu-Jitsu and Muay Thai as well as boxing and kick-boxing.',
    sessions: [
      {
        topic: 'Happy Morning Yoga',
        time: 'June 21, 7:00 AM',
        description:
          'Sunrise Yoga for All class is composed of a flow of asanas using the classical sequence of breathing, gentle warm-up, standing, seated, prone and supine asanas. A complete practice for mind, body and soul. Suitable for beginners of all levels.',
      },
      {
        topic: 'Animal Adventure: Kids and Family Yoga',
        time: 'June 21, 12:15 PM',
        description:
          "Get ready to roar, hop, and stretch! This playful yoga session takes kids and families on a wild journey through the animal kingdom. With imaginative poses, storytelling, and plenty of giggles, it's the perfect way to move, bond, and spark creativity — no yoga experience needed, just bring your inner animal spirit!",
      },
    ],
    contact: 'Ph: 817-291-9675',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Kerry.jpg',
  },
  {
    id: 16,
    name: 'Lhakpa',
    bio: "Lhakpa Yangchen Sherpa is from Nepal. She did her undergraduate studies in Psychology from University of North Texas and her masters in Child Development from Texas Woman's University. She a enthusiast in learning about human behaviors and development. She is also an advocate for mental health and environmental issues. She seeks to learn about mindfulness through self reflection, yoga and meditation.",
    sessions: [
      {
        topic: 'Mindful Movement',
        time: 'June 21, 7:00 AM',
        description:
          'Join Lhakpa for a session focused on mindfulness through gentle movement and meditation practices.',
      },
    ],
    contact: 'Ph: 541-350-1114',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Lhakpa.jpeg',
  },
  {
    id: 17,
    name: 'Prof. Dr. Harshavardhan Appaji',
    bio: 'Prof. Dr. Harshavardhan Appaji, BAMS, MD Panchakarma, is an Ayurvedic physician, Panchakarma Specialist, and educator for 17 years. International speaker in the conferences across Asia and Europe, media channels. HOD Panchakarma in S.V. Ayurveda Medical College, Tirupati, India.',
    sessions: [
      {
        topic: 'Protect your health through Ayurveda, Panchakarma & Yoga',
        time: 'June 21, 2:15 PM',
        description:
          'Global Lifestyle disorders like Diabetes, Blood pressure, heart ailments, thyroid, hormonal, and other issues, & how to protect your health through Ayurveda, Panchakarma, and Yoga.',
      },
    ],
    contact: 'Rajesh ji- Ph: 313-434-7333',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Dr Harshavardhan Appaji.jpg',
  },
  {
    id: 18,
    name: 'Sreedhar Bheemanapalli',
    bio: "Sreedhar Bheemanapalli was initiated into Babaji's Kriya Yoga in 2016 at Bangalore. He has been practicing different Kriyas learnt in all three levels from 2016. He attended an intensive Kriya Hatha Yoga Teacher Training program at Quebec ashram and in Canada in August 2023 and completed all the requirements in Feb 2025. He stated teaching Kriya Hatha Yoga in Dallas from Jan'2024.",
    sessions: [
      {
        topic: 'Kriya Yoga',
        time: 'June 21, 3:30 PM',
        description:
          "Babaji's Kriya Yoga that constitutes 144 Kriyas, helps a human to have an integrated development in all five planes of existence - physical, vital, mental, intellectual and spiritual. In these Hatha Yoga classes, we will learn first 18 Kriyas which are the asanas chosen by Babaji for this modern age.",
      },
    ],
    contact: '',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Sreedhar Bheemanapalli.jpg',
  },
  {
    id: 19,
    name: 'Ananda',
    bio: 'Ananda (Full name: Andrew Oliver) is a local from Redondo Beach. He found passion in surfing, sports and the arts. As he got older he stuck with music and woodworking. He picked up on Yoga around 2012 and became certified as a 200 hr RYT yoga instructor and has been teaching since September of 2018. He has also completed 600 hours in first level Ayurveda as a certified educator in Ayurveda (eastern medicine).',
    sessions: [
      {
        topic: 'Yoga Flow for Focus & Concentration',
        time: 'June 21, 4:15 PM',
        description:
          'Yoga class for those who want to deepen the practice of many different yoga asanas systemically. It is ideal for those who like vinyasa class and want to get a good sweat and keep the body in an effortlessly balanced state throughout the day. This class is recommended for those who have some yoga practice or have practiced Prem yoga class 1, as it does include more advanced asanas.',
      },
    ],
    contact: 'Ph: 310-803-7696',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Ananda.jpeg',
  },
  {
    id: 20,
    name: 'Vishwarup',
    bio: 'Vishwarup holds an M.A. and M.Phil degree, along with E-RYT(500hr) and C-IAYT certifications. He serves as the Director of Swami Vivekananda Yoga Anusandhana Samsthana (SVYASA-USA) and operates "VYASA YOGA" in Houston, Texas. With extensive experience in yoga research and practice, he brings a wealth of knowledge to his teaching.',
    sessions: [
      {
        topic: 'The Role of Yoga in Managing Diabetes and Improving Heart Health',
        time: 'June 22, 01:45 PM',
        description:
          'Yoga is known to support diabetes management by improving insulin sensitivity and reducing stress. It also benefits heart health by promoting circulation and relaxation. This workshop includes a simple, easy-to-follow talk and a gentle yoga practice suitable for all levels. Learn evidence-informed science and practical techniques you can use daily to support your health and well-being.',
      },
    ],
    contact: 'Email: vyasahouston@gmail.com',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/Vishwarup.JPG',
  },
  {
    id: 21,
    name: 'Smitha Mallaiah',
    bio: 'Smitha Mallaiah is a C-IAYT certified yoga therapist and holds an MSc in Yoga. She serves as a Senior Mind Body Interventionist at MD Anderson Cancer Center, UT-Houston. Her expertise combines scientific research with practical yoga applications, particularly in the field of integrative medicine and cancer care.',
    sessions: [
      {
        topic: 'The Role of Yoga in Managing Diabetes and Improving Heart Health',
        time: 'June 22, 01:45 pM',
        description:
          'Yoga is known to support diabetes management by improving insulin sensitivity and reducing stress. It also benefits heart health by promoting circulation and relaxation. This workshop includes a simple, easy-to-follow talk and a gentle yoga practice suitable for all levels. Learn evidence-informed science and practical techniques you can use daily to support your health and well-being.',
      },
    ],
    contact: 'MD Anderson Cancer Center, UT-Houston',
    image: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/teachers/smitha.jpg',
  },
];

// Main Component
const YogaTeachers = () => {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Open teacher modal
  const openModal = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsModalOpen(true);
  };

  // Close teacher modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen overflow-hidden relative bg-primaryLight font-marcellus">
      {/* Background Mandalas */}
      <div className="absolute top-10 left-10 hidden md:block w-64 h-64 z-0 animate-spin-slow" style={{ opacity: 0.2 }}>
        <img src={mandalaImages.mandala3} alt="Mandala" className="w-full h-full" />
      </div>
      <div
        className="absolute top-10 right-10 w-96 h-96 hidden md:block z-0 animate-spin-slowest"
        style={{ opacity: 0.2 }}
      >
        <img src={mandalaImages.mandala1} alt="Mandala" className="w-full h-full" />
      </div>
      <div
        className="absolute bottom-40 hidden md:block right-10 w-80 h-80 z-0 animate-spin-slower"
        style={{ opacity: 0.2 }}
      >
        <img src={mandalaImages.mandala2} alt="Mandala" className="w-full h-full" />
      </div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 z-0 animate-spin-slowest" style={{ opacity: 0.2 }}>
        <img src={mandalaImages.mandala1} alt="Mandala" className="w-full h-full" />
      </div>

      {/* Header Section */}
      <div className="relative z-10 py-16 px-4 text-center animate-fade-in">
        <div className="inline-block mb-8">
          <div className="w-24 h-24 mx-auto animate-spin-slow">
            <img src={mandalaImages.mandala1} alt="Mandala" className="w-full h-full" />
          </div>
        </div>
        <h2 className="text-5xl font-serif font-light mb-6 text-primaryDark">Meet our Teachers</h2>
        <div className="w-24 h-1 mx-auto mb-6 bg-primary"></div>
        <p className="text-xl max-w-2xl mx-auto font-light leading-relaxed text-primaryDark">
          Meet the enlightened souls guiding our festival journey
        </p>
      </div>

      {/* Teacher Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6 md:gap-8">
          {teacherData.map((teacher, index) => (
            <div
              key={teacher.id}
              className={`animate-fade-in group flex flex-col items-center border border-dashed rounded-[50px] shadow-sm hover:shadow-md justify-start transform transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
              onClick={() => openModal(teacher)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative w-32 h-32 my-3">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold to-brightGold opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="absolute inset-0.5 rounded-full overflow-hidden border-2 border-primary/20">
                  {/* Teacher image or fallback icon */}
                  <div className="w-full h-full overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                    {teacher.image ? (
                      <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-primary">
                        <div className="w-3/5 h-3/5" dangerouslySetInnerHTML={{ __html: userIconSvg }} />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Fixed height heading container */}
              <div className="w-full mb-4 mx-auto">
                <div className="flex justify-center items-center h-[7.5vh] md:h-[5vh]">
                  <h2 className="text-xl font-serif text-primaryDark text-center">{teacher.name}</h2>
                </div>
                {/* Decorative line */}
                <div className="w-12 h-1 bg-primary mx-auto mt-2"></div>
              </div>
              {teacher.sessions?.length > 0 && (
                <div className="mb-4 flex justify-center items-center h-8">
                  <span className="block text-xs text-gray-400 text-center uppercase tracking-wide">
                    {teacher.sessions[0]?.topic}
                  </span>
                </div>
              )}

              <p className="text-primary text-xs text-center mb-2.5">{teacher.sessions[0].time}</p>

              <div className="flex items-center justify-center text-primary bg-white rounded-full px-3 py-1 mb-2 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="text-xs font-medium">View</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 ml-1 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Teacher Modal */}
      {isModalOpen && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={closeModal}
                className="absolute top-1 right-1 text-white bg-primary hover:bg-brightGold shadow-md rounded-full p-1 transition-colors duration-300 z-10"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="md:flex">
                <div className="md:w-1/3 p-6 flex flex-col items-center justify-center">
                  <div className="w-60 h-60 rounded-full overflow-hidden border-4 border-primary/50 mx-auto mb-4">
                    <img
                      src={selectedTeacher.image}
                      alt={selectedTeacher.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <h2 className="text-2xl font-serif text-primaryDark text-center mb-2">{selectedTeacher.name}</h2>
                  <div className="w-12 h-1 bg-primary mb-4 mx-auto"></div>

                  {selectedTeacher.contact && (
                    <div className="mb-4 w-full">
                      <p className="flex items-center text-primaryDark justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-2 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        <span className="text-xs font-medium">{selectedTeacher.contact}</span>
                      </p>
                    </div>
                  )}
                </div>
                <div className="md:w-2/3 p-6 border-t md:border-t-0 md:border-l border-gray-200">
                  <p className="text-primaryDark mb-5 leading-relaxed text-sm">{selectedTeacher.bio}</p>

                  <h3 className="text-xl font-serif text-primaryDark mb-4 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-primary text-white mr-2 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </span>
                    Festival Sessions
                  </h3>

                  <div className="space-y-3">
                    {selectedTeacher.sessions.map((session, index) => (
                      <div
                        key={index}
                        className="bg-primaryLight p-4 rounded-lg group hover:bg-primary hover:bg-opacity-10 transition-colors duration-300"
                      >
                        <div className="flex items-start">
                          <div className="bg-primary text-white p-2 rounded-full mr-3 flex-shrink-0">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                              />
                            </svg>
                          </div>
                          <div>
                            <h4 className="text-base font-medium text-primaryDark group-hover:text-primary transition-colors duration-300">
                              {session.topic}
                            </h4>
                            <p className="text-primary text-xs font-medium mb-1">{session.time}</p>
                            <p className="text-primaryDark mt-1 leading-relaxed text-sm">{session.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default YogaTeachers;
