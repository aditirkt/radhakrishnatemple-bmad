"use client";
import { useState } from "react";
import {
  FaAngleDown,
  FaAngleUp,
  FaSun,
  FaPray,
  FaLeaf,
  FaDharmachakra,
  FaScroll,
  FaOm,
  FaFire,
  FaBook,
} from "react-icons/fa";
import { motion } from "framer-motion";

const schedule = [
  {
    date: "March 29, Saturday",
    icon: <FaSun />,
    events: [
      {
        time: "9:00 AM - 6:00 PM",
        title:
          "Navchandi Havan, Chandi Paath, Durga Saptashati Recitation, Ghatsthapana, Devi Poojan",
      },
      {
        time: "10:00 AM",
        title: "Online Interactive Session - Ram Navami Special",
      },
      { time: "10:00 AM", title: "Valmiki Sunderkand Path" },
      { time: "4:00 PM", title: "Open Stage or Cultural Program" },
      { time: "6:00 PM", title: "Panchang Sravanam" },
      {
        time: "7:00 PM",
        title:
          "Aarti, Ugadi, Gudi Padwa, New Year Special Archana & Kirtans Chaitra Navratri",
      },
    ],
  },
  {
    date: "March 30, Sunday",
    icon: <FaPray />,
    events: [
      { time: "9:45 AM", title: "Valmiki Sunderkand Path" },
      { time: "10:30 AM - 12:30 PM", title: "Satsang" },
      { time: "4:30 PM", title: "Ram Navami Family Fest" },
      { time: "5:30 PM", title: "Mata ki Chowki" },
    ],
  },
  {
    date: "March 31, Monday",
    icon: <FaLeaf />,
    events: [
      { time: "10:00 AM", title: "Valmiki Sunderkand Path" },
      { time: "6:00 PM", title: "Kumkum Archana, Shiv Abhishek" },
      { time: "7:00 PM", title: "Aarti & Kirtans" },
    ],
  },
  {
    date: "April 1, Tuesday",
    icon: <FaDharmachakra />,
    events: [
      { time: "10:00 AM", title: "Valmiki Sunderkand Path" },
      { time: "6:00 PM", title: "Pushpa Archana" },
      { time: "7:00 PM", title: "Aarti & Kirtans" },
    ],
  },
  {
    date: "April 2, Wednesday",
    icon: <FaScroll />,
    events: [
      { time: "9:30 AM", title: "Valmiki Sunderkand Path" },
      { time: "6:00 PM", title: "Shri Yantra Pooja" },
      { time: "7:00 PM", title: "Aarti & Kirtans" },
    ],
  },
  {
    date: "April 3, Thursday",
    icon: <FaOm />,
    events: [
      { time: "10:00 AM", title: "Valmiki Sunderkand Path" },
      { time: "6:00 PM", title: "Panchamrit Abhishek" },
      { time: "7:00 PM", title: "Aarti & Kirtans" },
    ],
  },
  {
    date: "April 4, Friday",
    icon: <FaFire />,
    events: [
      { time: "10:00 AM", title: "Valmiki Sunderkand Path" },
      { time: "5:00 PM", title: "Durgashtami Havan" },
      {
        time: "7:00 PM",
        title: "Kanya Pooja & gujarati Bhajan Sandhya Mahamantra Chanting",
      },
      { time: "7:30 PM", title: "Mahaprasad will be served" },
    ],
  },
  {
    date: "April 5, Saturday",
    icon: <FaBook />,
    events: [
      { time: "10:00 - 10:45 AM", title: "Sankshipt Ramayan" },
      {
        time: "10:45 AM - 1:00 PM",
        title: "Sri Sita Ram Chandra Swamy Kalyanam",
      },
      {
        time: "5:00 PM",
        title: "Journey to Ayodhya - Breathtaking Cultural Program",
      },
      {
        time: "6:30 PM - 8:00 PM",
        title:
          "Ram Navami Special Celebration - Kirtan, Ramji Abhishek, Jhoolan & Ram Janma Celebration, Cake Cutting",
      },
      {
        time: "7:15 PM",
        title: "Aarti",
      },
    ],
  },
  {
    date: "April 6, Sunday",
    icon: <FaOm />,
    events: [
      {
        time: "10:30 AM",
        title:
          "Ram Navami Special Satsang with Swamiji - Soulful Kirtans, Swamiji's Lecture & Aarti",
      },
      {
        time: "5:00 PM - 8:00 PM",
        title: "Chaita, Ramji's Bhajan & Garba",
      },
    ],
  },
];

export default function ChaitraNavratriSchedule() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 bg-primaryLight text-black px-4" id="schedule">
      <h2 className="text-3xl md:text-4xl font-bold text-brightGold mb-6 text-center">
        Chaitra Navratri Schedule
      </h2>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-6">
        <div className="w-full lg:w-1/2 space-y-4">
          {schedule.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl overflow-hidden"
            >
              <div
                className="flex justify-between items-center p-4 cursor-pointer transition-all duration-300 hover:bg-gray-100"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg md:text-xl font-semibold flex items-center gap-4">
                  {item.icon} {item.date}
                </span>
                {openIndex === index ? <FaAngleUp /> : <FaAngleDown />}
              </div>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-white text-start space-y-2">
                  {item.events.map((event, i) => (
                    <p
                      key={i}
                      className="text-primaryDark font-medium text-md md:text-lg font-sans"
                    >
                      <span className="font-bold">{event.time}:</span>{" "}
                      {event.title}
                    </p>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src={
              process.env.NEXT_PUBLIC_IMAGE_URL +
              "/images/description-section-1.jpg"
            }
            alt="Navratri Celebration"
            className="rounded-[50px] shadow-lg w-full sm:w-96"
          />
        </div>
      </div>
    </section>
  );
}
