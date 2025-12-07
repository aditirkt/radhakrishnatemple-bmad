'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { contestData } from './Contests';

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

export default function AllRules() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filterContests = (contests: Contest[]): Contest[] => {
    if (!Array.isArray(contests)) {
      return [];
    }

    if (selectedGroup === 'all') {
      return contests;
    }

    return contests.filter((contest) => {
      if (!contest.rules?.groups) {
        return false;
      }

      return contest.rules.groups.some((group) => group.group === selectedGroup);
    });
  };

  const ageGroups = [
    { id: 'all', label: 'All Groups' },
    { id: '0', label: 'Below 5 yrs' },
    { id: '1', label: '5-7 yrs' },
    { id: '2', label: '8-10 yrs' },
    { id: '3', label: '11-14 yrs' },
    { id: '4', label: '15-18 yrs' },
  ];

  return (
    <div className="min-h-screen pt-36 bg-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16 max-w-6xl">
        {/* Back Button with Arrow Icon */}
        <div className="mb-8">
          <Link
            href="/sanskriti"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors duration-300 group"
          >
            <svg
              className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-satoshi-medium">Back to Sanskriti</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-marcellus text-heading mb-4 tracking-tight">
            Contest Rules
          </h1>
          <div className="w-20 h-0.5 bg-primary/20 mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 md:mb-16">
          {ageGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group.id)}
              className={`px-5 py-2.5 md:px-6 md:py-3 text-sm md:text-base font-satoshi-medium transition-all duration-300 rounded-lg ${
                selectedGroup === group.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-primary-text border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Onstage Contests */}
        {filterContests(contestData.onstage).length > 0 && (
          <section className="mb-16 md:mb-20">
            <div className="mb-8 md:mb-10 pb-4 border-b-2 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-marcellus text-heading tracking-tight">Onstage Contests</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {filterContests(contestData.onstage).map((contest) => (
                <div
                  key={contest.id}
                  className="bg-white border-2 border-primary/10 rounded-lg p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-2xl md:text-3xl font-marcellus text-heading mb-6 pb-3 border-b border-primary/10">
                    {contest.name}
                  </h3>

                  <div className="space-y-6">
                    {contest.rules.groups && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">Groups</h4>
                        <ul className="space-y-2 pl-1">
                          {contest.rules.groups.map((group, index) => (
                            <li
                              key={index}
                              className="text-base text-primary-text font-satoshi-regular leading-relaxed"
                            >
                              <span className="font-satoshi-medium text-heading">Group {group.group}:</span>{' '}
                              {group.description || group.topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {Array.isArray(contest.rules.theme) && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">
                          Themes by Group
                        </h4>
                        <ul className="space-y-2 pl-1">
                          {contest.rules.theme.map((theme, index) => (
                            <li
                              key={index}
                              className="text-base text-primary-text font-satoshi-regular leading-relaxed"
                            >
                              <span className="font-satoshi-medium text-heading">Group {theme.group}:</span>{' '}
                              {theme.topic || theme.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {typeof contest.rules.theme === 'string' && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">Theme</h4>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.theme}
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-primary/10 space-y-4">
                      <div>
                        <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                          Time Limit
                        </span>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.timeLimit}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                          Things to Bring
                        </span>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.thingsToBring}
                        </p>
                      </div>
                      {contest.rules.remarks && (
                        <div>
                          <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                            Additional Remarks
                          </span>
                          <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                            {contest.name === 'Chess Contest' ? (
                              <>
                                Chess Kit will be provided.{' '}
                                <Link
                                  href="/sanskriti/chess-rules"
                                  prefetch={true}
                                  className="text-primary hover:underline font-satoshi-medium"
                                >
                                  Chess Rules and Regulations
                                </Link>{' '}
                                apply.
                              </>
                            ) : contest.name === 'Carrom Contest' ? (
                              <>
                                Carrom Set will be provided.{' '}
                                <Link
                                  href="/sanskriti/carrom-rules"
                                  prefetch={true}
                                  className="text-primary hover:underline font-satoshi-medium"
                                >
                                  Carrom Rules and Regulations
                                </Link>{' '}
                                apply.
                              </>
                            ) : (
                              contest.rules.remarks
                            )}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Offstage Contests */}
        {filterContests(contestData.offstage).length > 0 && (
          <section>
            <div className="mb-8 md:mb-10 pb-4 border-b-2 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-marcellus text-heading tracking-tight">Offstage Contests</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {filterContests(contestData.offstage).map((contest) => (
                <div
                  key={contest.id}
                  className="bg-white border-2 border-primary/10 rounded-lg p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-2xl md:text-3xl font-marcellus text-heading mb-6 pb-3 border-b border-primary/10">
                    {contest.name}
                  </h3>

                  <div className="space-y-6">
                    {contest.rules.groups && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">Groups</h4>
                        <ul className="space-y-2 pl-1">
                          {contest.rules.groups.map((group, index) => (
                            <li
                              key={index}
                              className="text-base text-primary-text font-satoshi-regular leading-relaxed"
                            >
                              <span className="font-satoshi-medium text-heading">Group {group.group}:</span>{' '}
                              {group.description || group.topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {Array.isArray(contest.rules.theme) && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">
                          Themes by Group
                        </h4>
                        <ul className="space-y-2 pl-1">
                          {contest.rules.theme.map((theme, index) => (
                            <li
                              key={index}
                              className="text-base text-primary-text font-satoshi-regular leading-relaxed"
                            >
                              <span className="font-satoshi-medium text-heading">Group {theme.group}:</span>{' '}
                              {theme.topic || theme.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {typeof contest.rules.theme === 'string' && (
                      <div>
                        <h4 className="text-xs font-satoshi-bold text-heading uppercase tracking-wider mb-3">Theme</h4>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.theme}
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-primary/10 space-y-4">
                      <div>
                        <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                          Time Limit
                        </span>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.timeLimit}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                          Things to Bring
                        </span>
                        <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                          {contest.rules.thingsToBring}
                        </p>
                      </div>
                      {contest.rules.remarks && (
                        <div>
                          <span className="text-xs font-satoshi-bold text-primary-text/70 uppercase tracking-wider block mb-2">
                            Additional Remarks
                          </span>
                          <p className="text-base text-primary-text font-satoshi-regular leading-relaxed pl-1">
                            {contest.name === 'Chess Contest' ? (
                              <>
                                Chess Kit will be provided.{' '}
                                <Link
                                  href="/sanskriti/chess-rules"
                                  prefetch={true}
                                  className="text-primary hover:underline font-satoshi-medium"
                                >
                                  Chess Rules and Regulations
                                </Link>{' '}
                                apply.
                              </>
                            ) : contest.name === 'Carrom Contest' ? (
                              <>
                                Carrom Set will be provided.{' '}
                                <Link
                                  href="/sanskriti/carrom-rules"
                                  prefetch={true}
                                  className="text-primary hover:underline font-satoshi-medium"
                                >
                                  Carrom Rules and Regulations
                                </Link>{' '}
                                apply.
                              </>
                            ) : (
                              contest.rules.remarks
                            )}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
