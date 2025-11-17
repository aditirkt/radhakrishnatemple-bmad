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
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-marcellus text-heading text-center mb-12">
          Contest Rules
        </h1>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {ageGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group.id)}
              className={`px-6 py-2 font-satoshi-medium transition-all duration-300 ${
                selectedGroup === group.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-primary-text border border-primary/20 hover:border-primary/40'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Onstage Contests */}
        {filterContests(contestData.onstage).length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-marcellus text-heading mb-8 pb-4 border-b border-primary/10">
              Onstage Contests
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filterContests(contestData.onstage).map((contest) => (
                <div key={contest.id} className="border-b border-primary/10 pb-8">
                  <h3 className="text-2xl font-marcellus text-heading mb-6">{contest.name}</h3>

                  {contest.rules.groups && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Groups
                      </h4>
                      <ul className="space-y-2">
                        {contest.rules.groups.map((group, index) => (
                          <li key={index} className="text-primary-text font-satoshi-regular">
                            Group {group.group}: {group.description || group.topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {Array.isArray(contest.rules.theme) && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Themes by Group
                      </h4>
                      <ul className="space-y-2">
                        {contest.rules.theme.map((theme, index) => (
                          <li key={index} className="text-primary-text font-satoshi-regular">
                            Group {theme.group}: {theme.topic || theme.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {typeof contest.rules.theme === 'string' && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Theme
                      </h4>
                      <p className="text-primary-text font-satoshi-regular">{contest.rules.theme}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                        Time Limit
                      </span>
                      <p className="text-primary-text font-satoshi-regular mt-1">{contest.rules.timeLimit}</p>
                    </div>
                    <div>
                      <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                        Things to Bring
                      </span>
                      <p className="text-primary-text font-satoshi-regular mt-1">{contest.rules.thingsToBring}</p>
                    </div>
                    {contest.rules.remarks && (
                      <div>
                        <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                          Additional Remarks
                        </span>
                        <p className="text-primary-text font-satoshi-regular mt-1 leading-relaxed">
                          {contest.name === 'Chess Contest' ? (
                            <>
                              Chess Kit will be provided.{' '}
                              <Link href="/sanskriti/chess-rules" className="text-primary hover:underline">
                                Chess Rules and Regulations
                              </Link>{' '}
                              apply.
                            </>
                          ) : contest.name === 'Carrom Contest' ? (
                            <>
                              Carrom Set will be provided.{' '}
                              <Link href="/sanskriti/carrom-rules" className="text-primary hover:underline">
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
              ))}
            </div>
          </section>
        )}

        {/* Offstage Contests */}
        {filterContests(contestData.offstage).length > 0 && (
          <section>
            <h2 className="text-3xl font-marcellus text-heading mb-8 pb-4 border-b border-primary/10">
              Offstage Contests
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filterContests(contestData.offstage).map((contest) => (
                <div key={contest.id} className="border-b border-primary/10 pb-8">
                  <h3 className="text-2xl font-marcellus text-heading mb-6">{contest.name}</h3>

                  {contest.rules.groups && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Groups
                      </h4>
                      <ul className="space-y-2">
                        {contest.rules.groups.map((group, index) => (
                          <li key={index} className="text-primary-text font-satoshi-regular">
                            Group {group.group}: {group.description || group.topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {Array.isArray(contest.rules.theme) && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Themes by Group
                      </h4>
                      <ul className="space-y-2">
                        {contest.rules.theme.map((theme, index) => (
                          <li key={index} className="text-primary-text font-satoshi-regular">
                            Group {theme.group}: {theme.topic || theme.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {typeof contest.rules.theme === 'string' && (
                    <div className="mb-6">
                      <h4 className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide mb-3">
                        Theme
                      </h4>
                      <p className="text-primary-text font-satoshi-regular">{contest.rules.theme}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                        Time Limit
                      </span>
                      <p className="text-primary-text font-satoshi-regular mt-1">{contest.rules.timeLimit}</p>
                    </div>
                    <div>
                      <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                        Things to Bring
                      </span>
                      <p className="text-primary-text font-satoshi-regular mt-1">{contest.rules.thingsToBring}</p>
                    </div>
                    {contest.rules.remarks && (
                      <div>
                        <span className="text-sm font-satoshi-medium text-primary-text/60 uppercase tracking-wide">
                          Additional Remarks
                        </span>
                        <p className="text-primary-text font-satoshi-regular mt-1 leading-relaxed">
                          {contest.name === 'Chess Contest' ? (
                            <>
                              Chess Kit will be provided.{' '}
                              <Link href="/sanskriti/chess-rules" className="text-primary hover:underline">
                                Chess Rules and Regulations
                              </Link>{' '}
                              apply.
                            </>
                          ) : contest.name === 'Carrom Contest' ? (
                            <>
                              Carrom Set will be provided.{' '}
                              <Link href="/sanskriti/carrom-rules" className="text-primary hover:underline">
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
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
