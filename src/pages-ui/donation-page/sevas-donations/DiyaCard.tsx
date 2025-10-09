import { useState } from 'react';

import { Radio } from './ui/radio-group/radio';
import { CurrencyCode } from './step-container';
import { SevaWithDate } from './types';

interface DiyaCardProps {
  eventSeva: SevaWithDate;
  isSelected: boolean;
  quantity: number;
  selectedCurrency: CurrencyCode;
  onSelectItem: () => void;
  onQuantityChange: (quantity: number) => void;
  isMobile?: boolean;
}

const AUSPICIOUS_QUANTITIES = [11, 21, 51, 75, 101];

export const DiyaCard = ({
  eventSeva,
  isSelected,
  quantity,
  selectedCurrency,
  onSelectItem,
  onQuantityChange,
  isMobile = false,
}: DiyaCardProps) => {
  const [customQuantity, setCustomQuantity] = useState('');

  const handlePresetClick = (qty: number) => {
    // Auto-select the card first if not selected
    if (!isSelected) {
      onSelectItem();
    }
    // Then update quantity (this ensures the quantity change happens after selection)
    onQuantityChange(qty);
    setCustomQuantity(''); // Clear custom input when preset is clicked
  };

  const handleCustomQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomQuantity(value);
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0) {
      // Auto-select the card first if not selected
      if (!isSelected) {
        onSelectItem();
      }
      // Then update quantity
      onQuantityChange(numValue);
    }
  };

  const incrementQuantity = () => {
    // Auto-select the card first if not selected
    if (!isSelected) {
      onSelectItem();
    }
    // Then update quantity
    onQuantityChange(quantity + 1);
    setCustomQuantity('');
  };

  const decrementQuantity = () => {
    // Auto-select the card first if not selected
    if (!isSelected) {
      onSelectItem();
    }
    // Then update quantity
    onQuantityChange(Math.max(1, quantity - 1));
    setCustomQuantity('');
  };

  // Mobile view
  if (isMobile) {
    return (
      <div className="flex flex-col space-y-3">
        {/* Quantity controls (always visible for mobile) - Modern Design */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-4 shadow-md">
          {/* Auspicious number buttons */}
          <div className="space-y-3">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center">
              Quick Select
            </p>
            <div className="grid grid-cols-5 gap-2">
              {AUSPICIOUS_QUANTITIES.map((qty) => (
                <button
                  key={qty}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePresetClick(qty);
                  }}
                  className={`
                    h-11 rounded-xl font-semibold text-sm transition-all duration-300
                    ${
                      quantity === qty && !customQuantity
                        ? 'bg-primaryDark text-white shadow-md scale-105'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200 hover:border-gold/50 active:scale-95'
                    }
                  `}
                >
                  {qty}
                </button>
              ))}
            </div>
          </div>

          {/* Custom quantity input */}
          <div className="space-y-2">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center block">
              Custom
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                value={customQuantity}
                onChange={handleCustomQuantityChange}
                onClick={(e) => e.stopPropagation()}
                placeholder="0"
                className="w-full h-11 px-4 text-sm font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-center bg-white hover:border-gold/50 transition-all duration-200 placeholder:text-gray-400 text-gray-900"
              />
            </div>
          </div>

          {/* Manual counter */}
          <div className="space-y-2">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center">Quantity</p>
            <div className="flex items-center gap-2 justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  decrementQuantity();
                }}
                className="w-12 h-12 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-xl font-bold border-2 border-gray-200 transition-all duration-200 hover:border-gold/50 active:scale-95"
              >
                <span className="text-gray-600">−</span>
              </button>
              <div className="min-w-[70px] h-12 flex items-center justify-center bg-primaryDark text-white rounded-xl shadow-md">
                <span className="text-xl font-bold">{quantity}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  incrementQuantity();
                }}
                className="w-12 h-12 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-xl font-bold border-2 border-gray-200 transition-all duration-200 hover:border-gold/50 active:scale-95"
              >
                <span className="text-gray-600">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop view - Single card with quantity controls inside
  return (
    <div
      className={`seva-card bg-white rounded-lg shadow-lg overflow-hidden w-full h-64 transition-all duration-300 ${
        isSelected ? 'ring-2 ring-gold transform selected' : 'hover:shadow-xl'
      }`}
      style={{
        backgroundColor: isSelected ? '#edf3ed' : 'white',
      }}
    >
      <div className="p-4 md:p-6 h-full flex gap-4">
        {/* Left side: Quantity controls (always visible) */}
        <div className="w-44 border-r border-gray-200 pr-3 flex flex-col justify-between">
          {/* Auspicious number buttons */}
          <div className="space-y-2">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center">
              Quick Select
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {AUSPICIOUS_QUANTITIES.map((qty) => (
                <button
                  key={qty}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePresetClick(qty);
                  }}
                  className={`
                  h-9 rounded-lg font-semibold text-xs transition-all duration-200
                  ${
                    quantity === qty && !customQuantity
                      ? 'bg-primaryDark text-white shadow-md scale-105'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm border border-gray-200 hover:border-gold/50 hover:scale-105'
                  }
                `}
                >
                  {qty}
                </button>
              ))}
            </div>
          </div>

          {/* Custom quantity input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center block">
              Custom
            </label>
            <input
              type="number"
              min="1"
              value={customQuantity}
              onChange={handleCustomQuantityChange}
              onClick={(e) => e.stopPropagation()}
              placeholder="0"
              className="w-full h-9 px-3 text-sm font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 text-center bg-white hover:border-gold/50 transition-all duration-200 placeholder:text-gray-400 text-gray-900"
            />
          </div>

          {/* Manual counter */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.1em] text-center">Quantity</p>
            <div className="flex items-center gap-1.5 justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  decrementQuantity();
                }}
                className="w-9 h-9 rounded-lg bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-sm font-bold border border-gray-200 transition-all duration-200 hover:border-gold/50 hover:scale-110 active:scale-95"
              >
                <span className="text-gray-600">−</span>
              </button>
              <div className="min-w-[44px] h-9 flex items-center justify-center bg-primaryDark text-white rounded-lg">
                <span className="text-sm font-bold">{quantity}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  incrementQuantity();
                }}
                className="w-9 h-9 rounded-lg bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-sm font-bold border border-gray-200 transition-all duration-200 hover:border-gold/50 hover:scale-110 active:scale-95"
              >
                <span className="text-gray-600">+</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right side: Card content - Square */}
        <div className="w-48 h-48 flex flex-col">
          {/* Title section */}
          <div className="flex items-start mb-4">
            <Radio
              className="border-gold mt-1"
              checked={isSelected}
              onClick={onSelectItem}
              onChange={() => {}}
              text={''}
            />
            <div className="flex flex-col cursor-pointer ml-2" onClick={onSelectItem}>
              <span className="text-sm lg:text-[16px] text-primaryDark font-bold">{eventSeva?.Title}</span>
              {/* Show date and schedule title for daily schedule sevas */}
              {(eventSeva as SevaWithDate).date && (
                <span className="text-xs text-blue-600 font-semibold">{(eventSeva as SevaWithDate).formattedDate}</span>
              )}
              <span className="text-xs text-gray-600 mt-1 leading-relaxed">{eventSeva?.Description}</span>
            </div>
          </div>

          {/* Price section */}
          <div className="flex-1 flex flex-col items-center justify-center cursor-pointer" onClick={onSelectItem}>
            <div className="w-1/2 h-[3px] bg-gray-200 mb-3"></div>
            {selectedCurrency === CurrencyCode.USD && (
              <p className="font-marcellus text-3xl md:text-4xl text-gold font-medium">${eventSeva.Price * quantity}</p>
            )}
            {selectedCurrency === CurrencyCode.INR && (
              <p className="font-marcellus text-3xl md:text-4xl text-gold font-medium">
                ₹{eventSeva.InrPrice * quantity}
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
    </div>
  );
};
