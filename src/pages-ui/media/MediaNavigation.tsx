'use client';

import React from 'react';

interface MediaNavigationProps {
  activeTab: 'print' | 'online' | 'press';
  setActiveTab: (tab: 'print' | 'online' | 'press') => void;
}

export default function MediaNavigation({ activeTab, setActiveTab }: MediaNavigationProps) {
  const tabs = [
    { id: 'print' as const, label: 'Print Media' },
    { id: 'online' as const, label: 'Online Media' },
    { id: 'press' as const, label: 'Press Releases' },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-3 rounded-md font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                data-aos="fade-up"
                data-aos-delay={tab.id === 'print' ? 0 : tab.id === 'online' ? 100 : 200}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
