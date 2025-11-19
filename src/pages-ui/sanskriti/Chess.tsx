'use client';

import { useEffect } from 'react';
import Link from 'next/link';

// Enhanced utility function to render list items with conditional formatting
const renderList = (items: string[]) =>
  items.map((item, index) => {
    if (
      item.includes('Type:') ||
      item.includes('# Of Rounds:') ||
      item.includes('Time Format:') ||
      item.includes('Win:') ||
      item.includes('Draw:') ||
      item.includes('Loss:')
    ) {
      const split = item.split(':');
      return (
        <li key={index} className="text-primary-text font-satoshi-regular leading-relaxed">
          <span className="text-primary font-satoshi-bold">{split[0]}:</span> {split[1]}
        </li>
      );
    } else if (item.includes('Sections:')) {
      return (
        <li key={index} className="text-primary-text font-satoshi-regular leading-relaxed">
          <span className="text-primary font-satoshi-bold">{item}</span>
          <ul className="ml-6 mt-2 space-y-1 list-disc">
            <li className="text-primary-text font-satoshi-regular">Group 1: Age between 5 to 10</li>
            <li className="text-primary-text font-satoshi-regular">Group 2: Age between 11 to 18</li>
          </ul>
        </li>
      );
    } else if (item.includes('Touch & Move') || item.includes('Maintain Silence') || item.startsWith('Illegal move:')) {
      // Handle "Illegal move" as a special case with nested list items
      if (item.startsWith('Illegal move:')) {
        return (
          <li key={index} className="text-primary-text font-satoshi-regular leading-relaxed">
            <span className="text-primary font-satoshi-bold">Illegal move: </span> if you make an illegal move, penalty
            of 2 mins shall apply. Some examples of illegal move:
            <ul className="ml-6 mt-2 space-y-1 list-disc">
              <li className="text-primary-text font-satoshi-regular">Moving another piece while King is in check</li>
              <li className="text-primary-text font-satoshi-regular">Moving a piece resulting in check</li>
              <li className="text-primary-text font-satoshi-regular">Moving a piece to a square it cannot move</li>
            </ul>
          </li>
        );
      }

      // Highlight specific terms with a custom class
      if (item.startsWith('Maintain Silence:')) {
        return (
          <li key={index} className="text-primary-text font-satoshi-regular leading-relaxed">
            <span className="text-primary font-satoshi-bold">Maintain Silence: </span> If you are found talking, you may
            be given a warning. If you have been caught talking again, you may receive 2 min penalty from TD. Multiple
            violations on this may result in loss of round/ removed from the tournament.
          </li>
        );
      }
    }
    return (
      <li key={index} className="text-primary-text font-satoshi-regular leading-relaxed">
        {item}
      </li>
    );
  });

export default function Chess() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tournamentFormat = [
    'Type: Swiss',
    '# Of Rounds: 5 rounds',
    'Time Format: G10|2|2',
    'Sections:',
    'Writing Notations is voluntary.',
  ];

  const Start = [
    "First round of pairings will be determined based on the player's rating (if applicable). All subsequent round pairings are decided based on the standings.",
  ];

  const gameResults = ['Win: 1 point', 'Draw: 0.5 point', 'Loss: 0 point'];

  const touchMove = [
    'Touch & Move Rule will be observed.',
    'If you touch a piece, you HAVE to move a piece to any legal square.',
    'If the piece you touched can NOT move anywhere, then you can move any other piece and take 2 mins penalty.',
    'Your move is completed once clock is pressed.',
    'When castling, use only one hand and move your king first. Otherwise, your opponent MAY ask you to move ONLY the rook, if you touch your rook first, and then king, to complete castling.',
  ];

  const gameplayRules = [
    'Each player must press the clock with the same hand that moves the pieces, use one hand to both to move the pieces and to press the clock. First violation will be a warning and second violation will result in loss of 2 min Penalty. TD and/ or TD Assistants can only assign this penalty.',
    "An attack on King MUST be announced (Announce 'Check' in soft voice). An unannounced check that your opponent does not handle will NOT result in an illegal move.",
    'Illegal move: if you make an illegal move, penalty of 2 mins shall apply. Some examples of illegal move:',
    " If a player touches one piece, then moves another piece and  presses the clock, the opponent may press the player's clock to force the player to move the piece he/she touched.",
    'Chess sets and clocks will be available.',
    'Maintain Silence: If you are found talking, you may be given a warning. If you have been caught talking again, you may receive 2 min penalty from TD. Multiple violations on this may result in loss of round/ removed from the tournament.',
  ];

  const otherRules = [
    'The decision of the tournament director (TD) is final. Tournament officials may seek guidance or advice from other tournament officials.',
    'Players are not required to write down their moves.',
    'Players are responsible to be ready to play at the beginning of a round and are expected to be within a reasonable range of the playing area and pay attention for when their group is called to play.',
    'Players who are not present at the start of around may have their chess clocks started.',
    'If a player has any questions concerning the rules, they may raise their hand and talk to a tournament official. In case of any dispute or claim, stop the clocks and summon a tournament official.',
    "Only the two players in a game may make claims concerning their game. For example, players may not call touch move or indicate that time has expired in someone else's game. One exception to this rule is that tournament officials may point out illegal moves, but only when both players have at least 2 minutes remaining.",
    'It is forbidden to distract or annoy the opponent in any way whatsoever. This includes talking and repeatedly offering a draw.',
    'Spectators: Limited count Spectators will be allowed viewing of the game(s), however, in case of there is a huge crowd gathering around specific areas, then TD might ask you to move elsewhere or leave the tournament room.',
    'It is forbidden for players to have cell phones, or other electronic communication, computer, or media devices in the playing area (even if turned off). Spectators will have their electronic devices on silent.',
    'Good sportsmanship is expected of all players and will make the event a more enjoyable experience for everyone involved. Shaking hands with your opponent before and after a game is customary.',
  ];

  return (
    <div className="min-h-screen pt-36 bg-white50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Back Button */}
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

        <h1 className="text-4xl md:text-5xl font-marcellus text-heading text-center mb-12">
          Chess Rules & Regulations
        </h1>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">Tournament Format</h2>
          <ul className="space-y-3">{renderList(tournamentFormat)}</ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">First Round Pairings</h2>
          <ul className="space-y-3">{renderList(Start)}</ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">Game Results</h2>
          <ul className="space-y-3">{renderList(gameResults)}</ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">Touch & Move Rule</h2>
          <ul className="space-y-3">{renderList(touchMove)}</ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">Gameplay Rules</h2>
          <ul className="space-y-3">{renderList(gameplayRules)}</ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-marcellus text-heading mb-4">Other Rules</h2>
          <ul className="space-y-3">{renderList(otherRules)}</ul>
        </section>
      </div>
    </div>
  );
}
