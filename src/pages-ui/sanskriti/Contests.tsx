'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, ChevronRight } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

interface ContestGroup {
  group: string;
  description?: string;
  topic?: string;
}

interface ContestRules {
  groups?: ContestGroup[];
  theme?: string | ContestGroup[];
  timeLimit: string;
  thingsToBring: string;
  remarks?: string;
}

interface Contest {
  id: number;
  name: string;
  image: string;
  rules: ContestRules;
}

export const contestData = {
  onstage: [
    {
      id: 1,
      name: 'Fancy Dress',
      image: `${IMAGE_BASE_PATH}/sanskriti/fancydress.jpg`,
      rules: {
        groups: [
          { group: '0', description: 'Below 5 yrs' },
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
        ],
        theme: 'Saints or Great Indian Leaders',
        timeLimit: '1 min',
        thingsToBring: 'Required Props',
      },
    },
    {
      id: 2,
      name: 'Singing - Solo/Group (Classical)',
      image: `${IMAGE_BASE_PATH}/sanskriti/singing2.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Classical',
        timeLimit: '7 min (6 mins singing & 1 min: set up & tear down)',
        thingsToBring: 'Shruthi Box or Karaoke, if required. No accompanying instruments.',
        remarks: "Group category is determined by the eldest kid's age in the group.",
      },
    },
    {
      id: 3,
      name: 'Singing - Solo/Group (Lite Music)',
      image: `${IMAGE_BASE_PATH}/sanskriti/singing5.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Lite Music (Bhajans/Devotional songs)',
        timeLimit: '5 min (4 mins singing & 1 min: set up & tear down)',
        thingsToBring: 'Shruthi Box or Karaoke, if required. No accompanying instruments.',
        remarks: "Group category is determined by the eldest kid's age in the group.",
      },
    },
    {
      id: 4,
      name: 'Dance - Solo/Group (Classical)',
      image: `${IMAGE_BASE_PATH}/sanskriti/2.JPG`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Classical',
        timeLimit: 'Solo: 4 min, Group: 5 min',
        thingsToBring: 'Required Props; audio file (submitted by Jan 18th, 2026)',
        remarks:
          "If you want background music to be played, please upload the audio file in .MP3 format through a Google Form which will be provided to you by email after successful registration. Any other formats will be disqualified. Last day of submission is January 18th, 2026 at 11:59 PM CDT. The audio file name should be formatted as: ParticipantFirstName_LastName_ContestName_GroupName. Ensure access is provided to anyone with the link to access the file. No late entries will be considered for the contest. Group category is determined by the eldest kid's age in the group.",
      },
    },
    {
      id: 5,
      name: 'Dance - Solo/Group (Folk)',
      image: `${IMAGE_BASE_PATH}/sanskriti/9.JPG`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Folk',
        timeLimit: 'Solo: 4 min, Group: 5 min',
        thingsToBring: 'Required Props; audio file (submitted by Jan 18th, 2026)',
        remarks:
          "If you want background music to be played, please upload the audio file in .MP3 format through a Google Form which will be provided to you by email after successful registration. Any other formats will be disqualified. Last day of submission is January 18th, 2026 at 11:59 PM CDT. The audio file name should be formatted as: ParticipantFirstName_LastName_ContestName_GroupName. Ensure access is provided to anyone with the link to access the file. No late entries will be considered for the contest. Group category is determined by the eldest kid's age in the group.",
      },
    },
    {
      id: 6,
      name: 'Instrument Playing',
      image: `${IMAGE_BASE_PATH}/sanskriti/violin.jpg`,
      rules: {
        groups: [
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Classical/Bhajans/Patriotic',
        timeLimit: '3 min',
        thingsToBring: 'Respective instrument',
        remarks: 'Any musical instrument like veena, sitar, tabla, violin etc.',
      },
    },
    {
      id: 7,
      name: 'Shloka Recitation',
      image: `${IMAGE_BASE_PATH}/sanskriti/speech4.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Any Sanskrit Shlokas, Bhagavad Gita verses, or verses from Hindu Scriptures',
        timeLimit: '3 min',
        thingsToBring: 'Bring 3 printed copies of the shloka/verse that you are going to perform in the time limit',
        remarks:
          'Please upload the shlokas/verse (.pdf file) through a Google Form which will be provided to you by email after successful registration. Any other formats will be disqualified. Last day of submission is January 18th, 2026 at 11:59 PM CDT. The PDF file name should be formatted as: ParticipantFirstName_LastName_ContestName_GroupName. Ensure access is provided to anyone with the link to access the file. No late entries will be considered for the contest.',
      },
    },
    {
      id: 8,
      name: 'Yoga',
      image: `${IMAGE_BASE_PATH}/sanskriti/yoga.JPG`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Any Yogasan/Pranayams',
        timeLimit: '3 mins',
        thingsToBring: 'Bring your own Yoga Mat',
        remarks:
          'If you want background music to be played, please upload the audio file in .MP3 format through a Google Form which will be provided to you by email after successful registration. Any other formats will be disqualified. Last day of submission is January 18th, 2026 at 11:59 PM CDT. The audio file name should be formatted as: ParticipantFirstName_LastName_ContestName_GroupName. Ensure access is provided to anyone with the link to access the file. No late entries will be considered for the contest.',
      },
    },
    {
      id: 9,
      name: 'Impromptu Speech',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking2.jpg`,
      rules: {
        groups: [
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'NA',
        timeLimit: '1-2 min',
        thingsToBring: 'NA',
        remarks:
          'Impromptu speech topic will be provided on the spot. All contestants shall receive the same topic, which shall be of a general nature, and shall speak for a maximum of two minutes. The topic shall be of reasonable length, shall not require detailed knowledge and should lead to an opinion or conclusion. When the contest begins, all contestants except the first shall leave the room. After their participation, they shall sit in the room until the contest is over.',
      },
    },
    {
      id: 10,
      name: 'Speech',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'My Favorite Indian Festival' },
          { group: '2', topic: 'Humility is the gateway to all virtues' },
          { group: '3', topic: "Indian Culture in Today's Global Lifestyle" },
          { group: '4', topic: 'Importance of Dharma in Everyday Life' },
        ],
        timeLimit: '2-4 mins',
        thingsToBring: 'NA',
        remarks: 'Available in English, Hindi, Gujarati, and Telugu',
      },
    },
    {
      id: 23,
      name: 'Prepared Speech - English',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'My Favorite Indian Festival' },
          { group: '2', topic: 'Humility is the gateway to all virtues' },
          { group: '3', topic: "Indian Culture in Today's Global Lifestyle" },
          { group: '4', topic: 'Importance of Dharma in Everyday Life' },
        ],
        timeLimit: '2-4 mins',
        thingsToBring: 'NA',
        remarks: 'Available in English, Hindi, Gujarati, and Telugu',
      },
    },
    {
      id: 24,
      name: 'Prepared Speech - Hindi',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'मेरा पसंदीदा भारतीय त्योहार' },
          { group: '2', topic: 'विनम्रता सभी सद्गुणों का द्वार है' },
          { group: '3', topic: 'आज की वैश्विक जीवनशैली में भारतीय संस्कृति' },
          { group: '4', topic: 'दैनिक जीवन में धर्म का महत्व' },
        ],
        timeLimit: '2-4 mins',
        thingsToBring: 'NA',
        remarks: 'Available in English, Hindi, Gujarati, and Telugu',
      },
    },
    {
      id: 25,
      name: 'Prepared Speech - Gujarati',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'મારો પ્રિય ભારતીય તહેવાર' },
          { group: '2', topic: 'નમ્રતા દરેક ગુણોનું પ્રવેશદ્વાર છે!' },
          { group: '3', topic: 'વૈશ્વિક જીવનશૈલીમાં ભારતીય સંસ્કૃતિ' },
          { group: '4', topic: 'રોજિંદા જીવનમાં ધર્મનું મહત્વ' },
        ],
        timeLimit: '2-4 mins',
        thingsToBring: 'NA',
        remarks: 'Available in English, Hindi, Gujarati, and Telugu',
      },
    },
    {
      id: 26,
      name: 'Prepared Speech - Telugu',
      image: `${IMAGE_BASE_PATH}/sanskriti/speaking3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'నా ఇష్టమైన భారతీయ పండుగ' },
          { group: '2', topic: 'వినయం అన్నది అన్ని సద్గుణాలకు ద్వారము' },
          { group: '3', topic: 'నేటి గ్లోబల్ జీవనశైలిలో భారతీయ సంస్కృతి' },
          { group: '4', topic: 'నిత్యజీవితంలో ధర్మం యొక్క ప్రాముఖ్యత' },
        ],
        timeLimit: '2-4 mins',
        thingsToBring: 'NA',
        remarks: 'Available in English, Hindi, Gujarati, and Telugu',
      },
    },
    {
      id: 11,
      name: 'Presentation',
      image: `${IMAGE_BASE_PATH}/sanskriti/poster8.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'Choose Kindness' },
          { group: '2', topic: 'Spirit of Selfless Service' },
          { group: '3', topic: 'Indian Inventions That Changed the World' },
          { group: '4', topic: 'Vasudhaiva Kutumbakam – The World is One Family' },
        ],
        timeLimit: '3-4 mins',
        thingsToBring:
          'Powerpoint/ Google Slide presentation with maximum 12 slides or a Poster board (font big enough for judges to view from distance)',
        remarks:
          'Please upload presentation (.ppt file) with less than 12 slides to through a Google Form which will be provided to you by email after successful registration. Any other formats will be disqualified. Last day of submission is January 18th, 2026 at 11:59 PM CDT. The PDF file name should be formatted as: ParticipantFirstName_LastName_ContestName_GroupName. Ensure access is provided to anyone with the link to access the file. No late entries will be considered for the contest.',
      },
    },
    {
      id: 12,
      name: 'Poster Making',
      image: `${IMAGE_BASE_PATH}/sanskriti/poster10.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Communal Harmony; United We Stand',
        timeLimit: '45 min to make the poster; 2-3 min to present; 1 min for Q&A',
        thingsToBring:
          'Poster board (22"X28"), Poster making material (markers, pencil, glue, scissors, construction papers, etc.',
        remarks:
          'All contestants will get 45 mins to create the poster with the materials they brought. They will present the poster in front of the audience & judges; with Q&A',
      },
    },
  ],
  offstage: [
    {
      id: 13,
      name: 'Coloring Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/coloring3.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'NA',
        timeLimit: '30 mins',
        thingsToBring: 'coloring material (paint/color pencils/crayons etc.)',
        remarks: 'Pictures will be provided to color',
      },
    },
    {
      id: 14,
      name: 'Drawing/Painting Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/painting.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'My favorite Hindu Festival' },
          { group: '2', topic: 'Cleanliness is next to Godliness' },
          { group: '3', topic: 'Education is the key to better future' },
          { group: '4', topic: 'Inspiring episode/Leela from Indian Epic or Scripture' },
        ],
        timeLimit: '90 min',
        thingsToBring:
          'pencil, sharpener, eraser, coloring material (water colors, acrylic paints/color pencils/crayons etc.), paint brushes etc.',
        remarks: 'Sheet to draw and paint will be provided',
      },
    },
    {
      id: 15,
      name: 'Chalk Art Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/chalkart.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Communal Harmony; United We Stand',
        timeLimit: '60 min',
        thingsToBring: 'Washable Sidewalk Chalk (different colors), rag (to erase) etc.',
        remarks:
          '~ 18 x 18 inches sidewalk to create the art (If weather is not conducive then a black construction paper will be provided)',
      },
    },
    {
      id: 16,
      name: 'Rangoli Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/rangoli6.jpg`,
      rules: {
        groups: [
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Communal Harmony; United We Stand',
        timeLimit: '60 min',
        thingsToBring:
          'All necessary supplies for creating the Rangoli (all material should be washable: rice powder, Rangoli powder, flowers, etc.), rag (to erase) etc.',
        remarks:
          '~ 18 x 18 inches sidewalk to create the rangoli (If weather is not conducive then a poster board will be provided)',
      },
    },
    {
      id: 17,
      name: 'Sanskriti Quiz Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/sq.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'My Best Friend Krishna, Festivals of India' },
          { group: '2', topic: 'Ramayan, Indian Symbols' },
          { group: '3', topic: 'Mahabharat, Dances of India' },
          { group: '4', topic: 'Essence of Hinduism, Saints of India' },
        ],
        timeLimit: '20 mins',
        thingsToBring: 'Pencil, sharpener, Eraser',
        remarks: 'Worksheet will be provided',
      },
    },
    {
      id: 18,
      name: 'Math Quiz Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/mathquiz.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: [
          { group: '1', topic: 'Addition & Subtraction' },
          { group: '2', topic: 'Multiplication & Division' },
          { group: '3', topic: 'Fraction & Decimals' },
          { group: '4', topic: 'Algebra & Probability' },
        ],
        timeLimit: '20 mins',
        thingsToBring: 'Pencil, sharpener, Eraser',
        remarks: 'Worksheet will be provided',
      },
    },
    {
      id: 19,
      name: 'IQ Quiz Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/quiz.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'Age-appropriate Analytical and logical reasoning questions',
        timeLimit: '20 mins',
        thingsToBring: 'Pencil, sharpener, Eraser',
        remarks: 'Worksheet will be provided',
      },
    },
    {
      id: 20,
      name: 'Sudoko Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/sudoku.jpg`,
      rules: {
        groups: [
          { group: '1', description: '5-7 yrs' },
          { group: '2', description: '8-10 yrs' },
          { group: '3', description: '11-14 yrs' },
          { group: '4', description: '15-18 yrs' },
        ],
        theme: 'NA',
        timeLimit: '20 mins',
        thingsToBring: 'Pencil, sharpener, Eraser',
        remarks: 'Sodoku Sheet will be provided',
      },
    },
    {
      id: 21,
      name: 'Chess Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/chess2.jpg`,
      rules: {
        groups: [
          { group: '1 & 2', description: '5-10 yrs' },
          { group: '3 & 4', description: '11-18 yrs' },
        ],
        theme: 'NA',
        timeLimit: 'NA',
        thingsToBring: 'NA',
        remarks: 'Chess Kit will be provided.',
      },
    },
    {
      id: 22,
      name: 'Carrom Contest',
      image: `${IMAGE_BASE_PATH}/sanskriti/carrom.jpg`,
      rules: {
        groups: [
          { group: '1 & 2', description: '5-10 yrs' },
          { group: '3 & 4', description: '11-18 yrs' },
        ],
        theme: 'NA',
        timeLimit: 'NA',
        thingsToBring: 'NA',
        remarks: 'Carrom Set will be provided.',
      },
    },
  ],
};

export default function Contests() {
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);

  const handleContestClick = (contest: Contest) => {
    setSelectedContest(contest);
  };

  const closeContestModal = () => {
    setSelectedContest(null);
  };

  const renderGroups = (groups?: ContestGroup[]) => {
    if (!groups) return null;
    return groups.map((group, index) => (
      <li key={index} className="text-sm sm:text-base text-primary-text font-satoshi-regular">
        <span className="font-satoshi-medium text-heading">Group {group.group}:</span>{' '}
        {group.description || group.topic}
      </li>
    ));
  };

  const renderTheme = (theme?: string | ContestGroup[]) => {
    if (!theme) return null;
    if (Array.isArray(theme)) {
      return theme.map((t, index) => (
        <li key={index} className="text-sm sm:text-base text-primary-text font-satoshi-regular">
          <span className="font-satoshi-medium text-heading">Group {t.group}:</span> {t.topic || t.description}
        </li>
      ));
    }
    return <li className="text-sm sm:text-base text-primary-text font-satoshi-regular">{theme}</li>;
  };

  return (
    <section id="contests" className="py-12 md:py-16 bg-primaryLight">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-marcellus text-heading mb-3 tracking-tight">
            List of Contests
          </h2>
          <div className="w-20 h-0.5 bg-primary/20 mx-auto mt-3 mb-4" />
          <p className="text-sm md:text-base text-primary-text/70 font-satoshi-regular max-w-2xl mx-auto">
            Exciting In-Person Contests Tailored for Kids and Youth (Upto 18 years)!
          </p>
        </div>

        {/* Contests Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12 max-w-5xl mx-auto">
          {/* Onstage Contests */}
          <Card className="border-dark-beige/30 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl md:text-2xl font-marcellus text-heading text-center">
                Onstage Contests
              </CardTitle>
              <CardDescription className="text-center text-xs text-primary-text/60 mt-2">
                Click on any contest to view details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2">
                {contestData.onstage.map((contest, index) => {
                  const colors = [
                    'bg-white50/60 hover:bg-white50/80 border-dark-beige/25 text-heading',
                    'bg-primaryLight/40 hover:bg-primaryLight/60 border-primaryLight/30 text-heading',
                    'bg-warm-gray/50 hover:bg-warm-gray/70 border-warm-gray/25 text-heading',
                    'bg-light-beige/40 hover:bg-light-beige/60 border-light-beige/30 text-heading',
                    'bg-cream-light/50 hover:bg-cream-light/70 border-cream-light/25 text-heading',
                    'bg-light-green/30 hover:bg-light-green/50 border-light-green/25 text-heading',
                    'bg-white50/55 hover:bg-white50/75 border-dark-beige/25 text-heading',
                    'bg-primaryLight/35 hover:bg-primaryLight/55 border-primaryLight/30 text-heading',
                    'bg-warm-gray/45 hover:bg-warm-gray/65 border-warm-gray/25 text-heading',
                    'bg-light-beige/35 hover:bg-light-beige/55 border-light-beige/30 text-heading',
                    'bg-cream-light/45 hover:bg-cream-light/65 border-cream-light/25 text-heading',
                    'bg-light-green/25 hover:bg-light-green/45 border-light-green/25 text-heading',
                  ];
                  const colorClass = colors[index % colors.length];
                  return (
                    <li
                      key={contest.id}
                      onClick={() => handleContestClick(contest)}
                      className={`cursor-pointer text-sm md:text-base font-satoshi-bold py-3 px-4 border-2 rounded-lg transition-all duration-200 flex items-center justify-between group shadow-sm hover:shadow-md ${colorClass}`}
                    >
                      <span>{contest.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>

          {/* Offstage Contests */}
          <Card className="border-dark-beige/30 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl md:text-2xl font-marcellus text-heading text-center">
                Offstage Contests
              </CardTitle>
              <CardDescription className="text-center text-xs text-primary-text/60 mt-2">
                Click on any contest to view details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2">
                {contestData.offstage.map((contest, index) => {
                  const colors = [
                    'bg-white50/60 hover:bg-white50/80 border-dark-beige/25 text-heading',
                    'bg-primaryLight/40 hover:bg-primaryLight/60 border-primaryLight/30 text-heading',
                    'bg-warm-gray/50 hover:bg-warm-gray/70 border-warm-gray/25 text-heading',
                    'bg-light-beige/40 hover:bg-light-beige/60 border-light-beige/30 text-heading',
                    'bg-cream-light/50 hover:bg-cream-light/70 border-cream-light/25 text-heading',
                    'bg-light-green/30 hover:bg-light-green/50 border-light-green/25 text-heading',
                    'bg-white50/55 hover:bg-white50/75 border-dark-beige/25 text-heading',
                    'bg-primaryLight/35 hover:bg-primaryLight/55 border-primaryLight/30 text-heading',
                    'bg-warm-gray/45 hover:bg-warm-gray/65 border-warm-gray/25 text-heading',
                    'bg-light-beige/35 hover:bg-light-beige/55 border-light-beige/30 text-heading',
                  ];
                  const colorClass = colors[index % colors.length];
                  return (
                    <li
                      key={contest.id}
                      onClick={() => handleContestClick(contest)}
                      className={`cursor-pointer text-sm md:text-base font-satoshi-bold py-3 px-4 border-2 rounded-lg transition-all duration-200 flex items-center justify-between group shadow-sm hover:shadow-md ${colorClass}`}
                    >
                      <span>{contest.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Contest Modal */}
        {selectedContest && (
          <div
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm"
            onClick={closeContestModal}
          >
            <Card
              className="bg-white max-w-3xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto relative border-dark-beige/20 shadow-2xl rounded-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeContestModal}
                className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-white/95 text-heading hover:bg-white shadow-lg rounded-full transition-all duration-200 border border-dark-beige/20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 sm:w-5 sm:h-5" />
              </button>

              {/* Image */}
              <div className="w-full h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
                <img
                  src={selectedContest.image}
                  alt={selectedContest.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-marcellus text-heading mb-6 sm:mb-8 pr-10 sm:pr-8 tracking-tight">
                  {selectedContest.name}
                </h2>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
                  {/* Left Column */}
                  <div className="space-y-6 sm:space-y-8">
                    {/* Groups Section */}
                    {selectedContest.rules.groups && (
                      <div>
                        <h3 className="text-xs font-satoshi-bold text-heading mb-3 sm:mb-4 uppercase tracking-wider">
                          Groups
                        </h3>
                        <ul className="space-y-2">{renderGroups(selectedContest.rules.groups)}</ul>
                      </div>
                    )}

                    {/* Theme Section */}
                    {selectedContest.rules.theme && (
                      <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4 sm:p-5">
                        <h3 className="text-xs font-satoshi-bold text-primary mb-3 sm:mb-4 uppercase tracking-wider">
                          Theme
                        </h3>
                        <ul className="space-y-2">{renderTheme(selectedContest.rules.theme)}</ul>
                      </div>
                    )}
                  </div>

                  {/* Right Column */}
                  <div className="space-y-5 sm:space-y-6">
                    <div>
                      <h3 className="text-xs font-satoshi-bold text-primary-text/60 uppercase tracking-wider mb-2">
                        Time Limit
                      </h3>
                      <p className="text-sm sm:text-base text-primary-text font-satoshi-regular">
                        {selectedContest.rules.timeLimit}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-satoshi-bold text-primary-text/60 uppercase tracking-wider mb-2">
                        Things to Bring
                      </h3>
                      <p className="text-sm sm:text-base text-primary-text font-satoshi-regular">
                        {selectedContest.rules.thingsToBring}
                      </p>
                    </div>
                    {selectedContest.rules.remarks && (
                      <div>
                        <h3 className="text-xs font-satoshi-bold text-primary-text/60 uppercase tracking-wider mb-2">
                          Additional Remarks
                        </h3>
                        <p className="text-sm sm:text-base text-primary-text font-satoshi-regular leading-relaxed">
                          {selectedContest.name === 'Chess Contest' ? (
                            <>
                              Chess Kit will be provided.{' '}
                              <Link
                                href="/sanskriti/chess-rules"
                                prefetch={true}
                                className="text-primary hover:underline"
                              >
                                Chess Rules and Regulations
                              </Link>{' '}
                              apply.
                            </>
                          ) : selectedContest.name === 'Carrom Contest' ? (
                            <>
                              Carrom Set will be provided.{' '}
                              <Link
                                href="/sanskriti/carrom-rules"
                                prefetch={true}
                                className="text-primary hover:underline"
                              >
                                Carrom Rules and Regulations
                              </Link>{' '}
                              apply.
                            </>
                          ) : (
                            selectedContest.rules.remarks
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        <div className="text-center pt-6 border-t border-dark-beige/20">
          <p className="text-base md:text-lg lg:text-xl text-heading font-satoshi-bold">
            <span className="bg-primary/10 px-3 py-1 rounded-md">
              Read the{' '}
              <Link
                href="https://www.radhakrishnatemple.net/sanskriti-all-rules"
                prefetch={true}
                className="text-primary hover:underline transition-colors duration-200 font-bold"
              >
                rules for all Sanskriti contests
              </Link>
              .
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
