import { useEffect, useState, useRef } from 'react';

import gsap from 'gsap';

import { SevaOpportunitiesProps } from './seva-opportunities';

import { Radio } from './ui/radio-group/radio';
import { Table } from './ui/table/table';
import { TableBody } from './ui/table/table-body';
import { TableCell } from './ui/table/table-cell';
import { TableHead } from './ui/table/table-head';
import { TableRow } from './ui/table/table-row';

interface SevaTableProps extends Pick<SevaOpportunitiesProps, 'eventSevas'> {
  selectedItems: Set<number>;
  setSelectedItems: (items: Set<number>) => void;
  amount: number;
  isDataLoaded?: boolean;
}

export const SevaTable = ({
  eventSevas,
  selectedItems,
  setSelectedItems,
  amount,
  isDataLoaded = false,
}: SevaTableProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width > 768 && width <= 1024);
    };

    // Set initial value
    checkDeviceType();

    // Add event listener
    window.addEventListener('resize', checkDeviceType);

    // Clean up
    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);

  // Initialize GSAP animations on load
  useEffect(() => {
    if (cardsRef.current && !isMobile && isInitialLoad) {
      const cards = cardsRef.current.querySelectorAll('.seva-card');

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 30,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.2)',
          onComplete: () => setIsInitialLoad(false),
        },
      );
    }
  }, [isMobile, isInitialLoad]);

  // Animate new selections
  useEffect(() => {
    if (cardsRef.current && !isMobile && !isInitialLoad) {
      const selectedCards = cardsRef.current.querySelectorAll('.seva-card.selected');

      gsap.fromTo(
        selectedCards,
        {
          scale: 1,
        },
        {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        },
      );
    }
  }, [selectedItems, isMobile, isInitialLoad]);

  // Add effect to automatically select free events after data is loaded
  useEffect(() => {
    if (isDataLoaded && eventSevas.length > 0) {
      const freeEvents = eventSevas.filter((seva) => seva.Title.toLowerCase().includes('event is completely free'));

      if (freeEvents.length > 0) {
        const updatedItems = new Set(selectedItems);
        freeEvents.forEach((event) => {
          updatedItems.add(event.id);
        });
        setSelectedItems(updatedItems);
      }
    }
  }, [isDataLoaded, eventSevas]); // Run when data is loaded or eventSevas changes

  const addItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.add(id);
    setSelectedItems(updatedItems);
  };

  const removeItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.delete(id);
    setSelectedItems(updatedItems);
  };

  // Mobile Table View
  if (isMobile) {
    return (
      <Table>
        <TableHead className="bg-white/50 text-center">
          <TableRow className="grid grid-cols-[1.6fr_0.4fr]">
            <TableCell component="th" className="border-0 text-start">
              Sponsorship Option
            </TableCell>
            <TableCell component="th" className="border-0 text-start" align="end">
              Amount
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {eventSevas.map((eventSeva) => {
            const isSelected = selectedItems.has(eventSeva.id);
            const handleSelectItem = () => {
              if (!isSelected) {
                addItem(eventSeva.id);
              } else {
                removeItem(eventSeva.id);
              }
            };
            return (
              <TableRow key={eventSeva.id} className="grid grid-cols-[1.6fr_0.4fr]">
                <TableCell component="td" className="border-0">
                  <Radio
                    className="border-gold"
                    text={<span className="font-cinzel !font-bold text-primaryDark">{eventSeva?.Title}</span>}
                    checked={isSelected}
                    onClick={handleSelectItem}
                    onChange={() => {}}
                  />
                </TableCell>
                <TableCell component="td" className="border-0" align="end">
                  <span className="font-cinzel text-lg text-primaryDark">${eventSeva.Price}</span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    );
  }

  // Calculate how to center fewer than 5 cards
  const createCardLayout = () => {
    const totalCards = eventSevas.length;

    if (isTablet) {
      // For iPad/tablet view, use 3 columns
      return 'grid grid-cols-2 md:grid-cols-3 gap-4 mb-8';
    } else if (totalCards >= 5) {
      // Desktop with 5+ cards
      return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8';
    } else {
      // Desktop with fewer than 5 cards
      return 'flex flex-wrap justify-center gap-4 mb-8';
    }
  };

  // Calculate card width for flex layout (when fewer than 5 cards)
  const getCardWidth = () => {
    if (isTablet) {
      return 'w-full'; // Full width within grid cell for tablet
    } else if (eventSevas.length >= 5) {
      return 'w-full'; // Full width within grid cell for desktop
    } else {
      // Fixed width for flex layout to match the 5-column grid appearance
      return 'w-full sm:w-64'; // Smaller on mobile, fixed width on larger screens
    }
  };

  // Desktop/Tablet View - Card-based Layout
  return (
    <div className="p-6 rounded-lg">
      {/* Card Selection Grid/Flex */}
      <div ref={cardsRef} className={createCardLayout()}>
        {eventSevas.map((eventSeva) => {
          const isSelected = selectedItems.has(eventSeva.id);
          const handleSelectItem = () => {
            if (!isSelected) {
              addItem(eventSeva.id);
            } else {
              removeItem(eventSeva.id);
            }
          };

          return (
            <div
              key={eventSeva.id}
              className={`seva-card bg-white rounded-lg shadow-lg overflow-hidden ${
                isTablet ? 'h-64' : 'h-auto md:h-64'
              } ${getCardWidth()} transition-all duration-300 ${
                isSelected ? 'ring-2 ring-gold transform selected' : 'hover:shadow-xl'
              }`}
              style={{
                backgroundColor: isSelected ? '#edf3ed' : 'white',
              }}
            >
              <div className="p-4 md:p-6 h-full flex flex-col">
                {/* Title section with fixed height and text handling */}
                <div className="flex justify-between items-start h-32 overflow-hidden">
                  <div className="flex-1 flex items-start">
                    <Radio
                      className="border-gold mt-1"
                      checked={isSelected}
                      onClick={handleSelectItem}
                      onChange={() => {}}
                      text={''}
                    />
                    <div className="flex flex-col cursor-pointer" onClick={handleSelectItem}>
                      <span className="text-sm lg:text-lg text-primaryDark font-bold ml-2 mr-2">
                        {eventSeva?.Title}
                      </span>
                      <span className="text-xs text-gray-600">{eventSeva?.Description}</span>
                    </div>
                  </div>
                </div>
                {/* Price section with consistent spacing - remove the onClick here */}
                <div
                  className="flex-1 flex flex-col items-center justify-center cursor-pointer"
                  onClick={handleSelectItem}
                >
                  <div className="w-1/2 h-[5px] bg-gray-200 mb-3"></div>
                  <p className="font-marcellus text-3xl md:text-4xl text-gold font-medium">${eventSeva.Price}</p>
                </div>
                {isSelected && (
                  <div className="mt-auto">
                    <div className="w-full h-1 bg-gold rounded-full"></div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Total and Pay Now button */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex items-center gap-4">
          {selectedItems.size > 0 && (
            <div className="font-cinzel text-lg text-primaryDark flex items-center gap-2">
              <span>Total</span>
              <div className="w-12 h-12 border-2 border-gold rounded-full flex items-center justify-center">
                <span className="font-cinzel text-sm text-primaryDark font-bold">{selectedItems.size}</span>
              </div>
              :<span className="font-bold text-gold">${amount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
