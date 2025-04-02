"use client";
import { useState } from "react";
import { UpcomingEvents } from "./Events";
import { CommunityOfferings } from "./CommunityOfferings";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("Tab1");

  const tabs = [
    {
      id: "Tab1",
      label: "Upcoming Events",
      content: <UpcomingEvents />,
    },
    {
      id: "Tab2",
      label: "Weekly Poojas",
      content: "Currently no events are available",
    },
    {
      id: "Tab3",
      label: "Community Offerings",
      content: <CommunityOfferings />,
    },
  ];

  return (
    <div className="bg-white-beige p-6 rounded-xl shadow-lg">
      <div className="flex border-b border-gold mb-4 justify-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2 text-primaryDark font-medium
              ${
                activeTab === tab.id
                  ? "border-b-2 border-gold text-gold"
                  : "hover:text-brightGold"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="text-primaryDark p-4 bg-white rounded-lg shadow-md">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;
