import { useEffect, useState, useRef, useMemo } from 'react';

import { gsap } from 'gsap';

import { SevaOpportunitiesProps } from './seva-opportunities';
import { CurrencyCode } from './step-container';
import { SevaWithDate } from './types';

import { Radio } from './ui/radio-group/radio';
import { Table } from './ui/table/table';
import { TableBody } from './ui/table/table-body';
import { TableCell } from './ui/table/table-cell';
import { TableHead } from './ui/table/table-head';
import { TableRow } from './ui/table/table-row';
import { DiyaCard } from './DiyaCard';

interface SevaTableProps extends Pick<SevaOpportunitiesProps, 'eventSevas'> {
  selectedItems: Set<number>;
  setSelectedItems: (items: Set<number>) => void;
  amounts: {
    usd: number;
    inr: number;
  };
  selectedCurrency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  isDataLoaded?: boolean;
  quantities?: Map<number, number>;
  setQuantities?: (quantities: Map<number, number>) => void;
}

export const SevaTable = ({
  eventSevas,
  selectedItems,
  setSelectedItems,
  amounts,
  selectedCurrency,
  onCurrencyChange,
  isDataLoaded = false,
  quantities = new Map(),
  setQuantities = () => {},
}: SevaTableProps) => {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Check if INR is available (at least one eventSeva  has InrPrice > 0)
  const isInrAvailable = useMemo(() => {
    return eventSevas.some((eventSeva) => eventSeva.InrPrice > 0);
  }, [eventSevas]);

  // Get available currencies
  const availableCurrencies = useMemo(() => {
    const currencies = [CurrencyCode.USD];
    if (isInrAvailable) {
      currencies.push(CurrencyCode.INR);
    }
    return currencies;
  }, [isInrAvailable]);

  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkDeviceType();
    window.addEventListener('resize', checkDeviceType);

    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);

  useEffect(() => {
    if (!isDataLoaded || !cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.seva-card');
    const tl = gsap.timeline();

    cards.forEach((card, index) => {
      tl.fromTo(
        card,
        {
          opacity: 0,
          y: 50,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: index * 0.1,
        },
        index * 0.1,
      );
    });

    return () => {
      tl.kill();
    };
  }, [isDataLoaded, eventSevas]);

  const addItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.add(id);
    setSelectedItems(updatedItems);

    // Initialize quantity in the Map for proper amount calculation
    const seva = eventSevas.find((s) => s.id === id);
    const defaultQuantity = seva && isDiyaSeva(seva.Title) ? 5 : 1;
    if (!quantities.has(id)) {
      const newQuantities = new Map(quantities);
      newQuantities.set(id, defaultQuantity);
      setQuantities(newQuantities);
    }
  };

  const removeItem = (id: number) => {
    const updatedItems = new Set(selectedItems);
    updatedItems.delete(id);
    setSelectedItems(updatedItems);
  };

  // Helper function to check if a seva is a diya seva
  const isDiyaSeva = (sevaTitle: string) => {
    return sevaTitle?.toLowerCase().includes('offer a diya') || sevaTitle?.toLowerCase().includes('diya');
  };

  // Helper functions for quantity management
  const getQuantity = (id: number) => {
    const seva = eventSevas.find((s) => s.id === id);
    const defaultQuantity = seva && isDiyaSeva(seva.Title) ? 5 : 1;
    return quantities.get(id) || defaultQuantity;
  };

  const updateQuantity = (id: number, quantity: number) => {
    const newQuantities = new Map(quantities);
    newQuantities.set(id, Math.max(1, quantity));
    setQuantities(newQuantities);
  };

  // Mobile Table View
  if (isMobile) {
    return (
      <div className="p-4">
        {/* Currency Selector - Only show if multiple currencies are available */}
        {availableCurrencies.length > 1 && (
          <div className="mb-6 flex flex-col items-center">
            <div className="flex items-center gap-4">
              <span className="font-cinzel text-lg text-primaryDark">Payment Currency:</span>
              <div className="flex bg-[#f5f5f5] rounded-full p-1 shadow-inner border border-gold">
                {availableCurrencies.map((currency) => (
                  <button
                    key={currency}
                    type="button"
                    onClick={() => onCurrencyChange(currency)}
                    className={
                      `px-4 py-2 rounded-full transition-all duration-200 font-semibold outline-none text-sm ` +
                      (selectedCurrency === currency
                        ? 'bg-primary text-white shadow'
                        : 'bg-transparent text-primaryDark hover:bg-primary/10')
                    }
                    style={{ minWidth: 56 }}
                    aria-pressed={selectedCurrency === currency}
                  >
                    {currency.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-xs text-gray-500 mt-2">Select your preferred payment currency</span>
          </div>
        )}

        {/* Important Note for India Payments */}
        {selectedCurrency === CurrencyCode.INR && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-300 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-cinzel text-lg font-bold text-red-800 mb-1">IMPORTANT NOTICE</h4>
                <p className="font-satoshi-medium text-red-700 text-sm leading-relaxed">
                  <strong>Please Note:</strong> Donation receipt will not be provided for India payments. This is
                  considered as a service provided.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Diya controls outside table */}
        {eventSevas
          .filter((eventSeva) => isDiyaSeva(eventSeva.Title))
          .map((eventSeva) => {
            const isSelected = selectedItems.has(eventSeva.id);
            const handleSelectItem = () => {
              if (!isSelected) {
                addItem(eventSeva.id);
              } else {
                removeItem(eventSeva.id);
              }
            };
            const quantity = getQuantity(eventSeva.id);

            return (
              <div key={eventSeva.id} className="mb-4">
                <DiyaCard
                  eventSeva={eventSeva}
                  isSelected={isSelected}
                  quantity={quantity}
                  selectedCurrency={selectedCurrency}
                  onSelectItem={handleSelectItem}
                  onQuantityChange={(qty) => updateQuantity(eventSeva.id, qty)}
                  isMobile={true}
                />
              </div>
            );
          })}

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
            {eventSevas
              .filter((eventSeva) => {
                // Filter based on selected currency
                if (selectedCurrency === CurrencyCode.USD) {
                  return eventSeva.Price > 0;
                } else if (selectedCurrency === CurrencyCode.INR) {
                  return eventSeva.InrPrice !== null && eventSeva.InrPrice > 0;
                }
                return true;
              })
              .map((eventSeva) => {
                const isSelected = selectedItems.has(eventSeva.id);
                const handleSelectItem = () => {
                  if (!isSelected) {
                    addItem(eventSeva.id);
                  } else {
                    removeItem(eventSeva.id);
                  }
                };
                const isDiya = isDiyaSeva(eventSeva.Title);
                const quantity = getQuantity(eventSeva.id);

                return (
                  <TableRow key={eventSeva.id} className="grid grid-cols-[1.6fr_0.4fr]">
                    <TableCell component="td" className="border-0">
                      {isDiya ? (
                        <Radio
                          className="border-gold"
                          text={
                            <div className="flex flex-col">
                              <span className="font-cinzel !font-bold text-primaryDark">{eventSeva?.Title}</span>
                              <p className="mt-1 text-sm text-gray-600">{eventSeva?.Description}</p>
                              {/* Show date and schedule title for daily schedule sevas */}
                              {(eventSeva as SevaWithDate).date && (
                                <span className="text-xs text-blue-600 font-semibold">
                                  {(eventSeva as SevaWithDate).formattedDate} -{' '}
                                  {(eventSeva as SevaWithDate).scheduleTitle}
                                </span>
                              )}
                            </div>
                          }
                          checked={isSelected}
                          onClick={handleSelectItem}
                          onChange={() => {}}
                        />
                      ) : (
                        <Radio
                          className="border-gold"
                          text={
                            <div className="flex flex-col">
                              <span className="font-cinzel !font-bold text-primaryDark">{eventSeva?.Title}</span>
                              <p className="mt-1 text-sm text-gray-600">{eventSeva?.Description}</p>
                              {/* Show date and schedule title for daily schedule sevas */}
                              {(eventSeva as SevaWithDate).date && (
                                <span className="text-xs text-blue-600 font-semibold">
                                  {(eventSeva as SevaWithDate).formattedDate} -{' '}
                                  {(eventSeva as SevaWithDate).scheduleTitle}
                                </span>
                              )}
                            </div>
                          }
                          checked={isSelected}
                          onClick={handleSelectItem}
                          onChange={() => {}}
                        />
                      )}
                    </TableCell>
                    <TableCell component="td" className="border-0" align="end">
                      {selectedCurrency === CurrencyCode.USD && (
                        <span className="font-cinzel text-lg text-primaryDark">
                          ${isDiya && isSelected ? eventSeva.Price * quantity : eventSeva.Price}
                        </span>
                      )}
                      {selectedCurrency === CurrencyCode.INR && (
                        <span className="font-cinzel text-sm text-gray-600">
                          ₹{isDiya && isSelected ? eventSeva.InrPrice * quantity : eventSeva.InrPrice}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </div>
    );
  }

  // Calculate how to center fewer than 5 cards
  const createCardLayout = (filteredCardsCount: number) => {
    if (isTablet) {
      // For iPad/tablet view, use 3 columns
      return 'grid grid-cols-2 md:grid-cols-3 gap-4 mb-8';
    } else if (filteredCardsCount >= 5) {
      // Desktop with 5+ cards
      return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8';
    } else {
      // Desktop with fewer than 5 cards - center them
      return 'flex flex-wrap justify-center gap-4 mb-8';
    }
  };

  // Calculate card width for flex layout (when fewer than 5 cards)
  const getCardWidth = (filteredCardsCount: number) => {
    if (isTablet) {
      return 'w-full'; // Full width within grid cell for tablet
    } else if (filteredCardsCount >= 5) {
      return 'w-full'; // Full width within grid cell for desktop
    } else {
      // Fixed width for flex layout to match the 5-column grid appearance
      return 'w-full sm:w-64'; // Smaller on mobile, fixed width on larger screens
    }
  };

  // Desktop/Tablet View - Card-based Layout
  return (
    <div className="p-6 rounded-lg">
      {/* Currency Selector - Only show if multiple currencies are available */}
      {availableCurrencies.length > 1 && (
        <div className="mb-6 flex flex-col items-center">
          <div className="flex items-center gap-4">
            <span className="font-cinzel text-lg text-primaryDark">Payment Currency:</span>
            <div className="flex bg-[#f5f5f5] rounded-full p-1 shadow-inner border border-gold">
              {availableCurrencies.map((currency) => (
                <button
                  key={currency}
                  type="button"
                  onClick={() => onCurrencyChange(currency)}
                  className={
                    `px-6 py-2 rounded-full transition-all duration-200 font-semibold outline-none ` +
                    (selectedCurrency === currency
                      ? 'bg-primary text-white shadow'
                      : 'bg-transparent text-primaryDark hover:bg-primary/10')
                  }
                  style={{ minWidth: 64 }}
                  aria-pressed={selectedCurrency === currency}
                >
                  {currency.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <span className="text-xs text-gray-500 mt-2">Select your preferred payment currency</span>
        </div>
      )}

      {/* Important Note for India Payments */}
      {selectedCurrency === CurrencyCode.INR && (
        <div className="mb-6 p-4 bg-red-50 border-2 border-red-300 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-cinzel text-lg font-bold text-red-800 mb-1">IMPORTANT NOTICE</h4>
              <p className="font-satoshi-medium text-red-700 text-sm leading-relaxed">
                <strong>Please Note:</strong> Donation receipt will not be provided for India payments. This is
                considered as a service provided.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Card Selection Grid/Flex */}
      {(() => {
        const filteredSevas = eventSevas.filter((eventSeva) => {
          // Filter based on selected currency
          if (selectedCurrency === CurrencyCode.USD) {
            return eventSeva.Price > 0;
          } else if (selectedCurrency === CurrencyCode.INR) {
            return eventSeva.InrPrice !== null && eventSeva.InrPrice > 0;
          }
          return true;
        });

        return (
          <div ref={cardsRef} className={createCardLayout(filteredSevas.length)}>
            {filteredSevas.map((eventSeva) => {
              const isSelected = selectedItems.has(eventSeva.id);
              const isDiya = isDiyaSeva(eventSeva.Title);
              const quantity = getQuantity(eventSeva.id);
              const handleSelectItem = () => {
                if (!isSelected) {
                  addItem(eventSeva.id);
                } else {
                  removeItem(eventSeva.id);
                }
              };

              // Use DiyaCard for diya sevas - spans full grid width
              if (isDiya) {
                return (
                  <div key={eventSeva.id} className="col-span-full">
                    <DiyaCard
                      eventSeva={eventSeva}
                      isSelected={isSelected}
                      quantity={quantity}
                      selectedCurrency={selectedCurrency}
                      onSelectItem={handleSelectItem}
                      onQuantityChange={(qty) => updateQuantity(eventSeva.id, qty)}
                      isMobile={false}
                    />
                  </div>
                );
              }

              // Regular seva card
              return (
                <div
                  key={eventSeva.id}
                  className={`seva-card bg-white rounded-lg shadow-lg overflow-hidden ${
                    isTablet ? 'h-64' : 'h-auto md:h-64'
                  } ${getCardWidth(filteredSevas.length)} transition-all duration-300 ${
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
                          <span
                            className={`${eventSeva?.Title && eventSeva.Title.length > 50 ? 'text-xs' : 'text-md'} text-primaryDark font-bold ml-1 mr-1`}
                          >
                            {eventSeva?.Title}
                          </span>
                          {/* Show date and schedule title for daily schedule sevas */}
                          {(eventSeva as SevaWithDate).date && (
                            <span className="text-xs text-blue-600 font-semibold mx-1">
                              {(eventSeva as SevaWithDate).formattedDate}
                            </span>
                          )}
                          <span className="text-xs text-gray-600 mx-1">{eventSeva?.Description}</span>
                          {/* Counter for diya sevas */}
                          {isDiya && isSelected && (
                            <div className="flex items-center gap-2 mt-1 mx-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateQuantity(eventSeva.id, Math.max(1, quantity - 1));
                                }}
                                className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm font-bold"
                              >
                                -
                              </button>
                              <span className="text-sm font-semibold text-primaryDark min-w-[20px] text-center">
                                {quantity}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateQuantity(eventSeva.id, quantity + 1);
                                }}
                                className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm font-bold"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* Price section with consistent spacing - remove the onClick here */}
                    <div
                      className="flex-1 flex flex-col items-center justify-center cursor-pointer"
                      onClick={handleSelectItem}
                    >
                      <div className="w-1/2 h-[5px] bg-gray-200 mb-3"></div>
                      {selectedCurrency === CurrencyCode.USD && (
                        <p className="font-marcellus text-3xl md:text-4xl text-gold font-medium">
                          ${isDiya && isSelected ? eventSeva.Price * quantity : eventSeva.Price}
                        </p>
                      )}
                      {selectedCurrency === CurrencyCode.INR && (
                        <p className="font-marcellus text-3xl md:text-4xl text-gold font-medium">
                          ₹{isDiya && isSelected ? eventSeva.InrPrice * quantity : eventSeva.InrPrice}
                        </p>
                      )}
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
        );
      })()}

      {/* Total and Pay Now button */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex items-center gap-4">
          {selectedItems.size > 0 && (
            <div className="font-cinzel text-lg text-primaryDark flex items-center gap-2">
              <span>Total</span>
              <div className="w-12 h-12 border-2 border-gold rounded-full flex items-center justify-center">
                <span className="font-cinzel text-sm text-primaryDark font-bold">{selectedItems.size}</span>
              </div>
              :
              <span className="font-bold text-gold">
                {selectedCurrency === CurrencyCode.USD ? `$${amounts.usd}` : `₹${amounts.inr}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
