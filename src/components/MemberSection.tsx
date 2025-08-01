import React, { useState } from 'react';
import { type Card } from '../types';
import CardCarousel from './CardCarousel';
// We no longer need the useBasket hook here

// --- Define the props that MemberSection now accepts ---
interface MemberSectionProps {
  groupName: string;
  memberName: string;
  cards: Card[];
  basket: Card[];
  setBasket: React.Dispatch<React.SetStateAction<Card[]>>;
}

const MemberSection: React.FC<MemberSectionProps> = ({ groupName, memberName, cards, basket, setBasket }) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const activeCard = cards[activeCardIndex];
  
  const getColorForGroup = (group: string) => {
    const colors: { [key: string]: string } = {
      'Red Velvet': '#FF4757',
      'IU': '#50C878',
      'aespa': '#87CEEB',
    };
    return colors[group] || '#777';
  }

  const memberColor = getColorForGroup(groupName);

  const isCurrentCardInBasket = activeCard ? basket.some(item => item.id === activeCard.id) : false;

  const handleToggleBasket = () => {
    if (activeCard) {
      setBasket(prevBasket => {
        const cardExists = prevBasket.some(item => item.id === activeCard.id);
        if (cardExists) {
          return prevBasket.filter(item => item.id !== activeCard.id);
        } else {
          return [...prevBasket, activeCard];
        }
      });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto my-8 p-4 md:p-8 rounded-lg" style={{ '--member-color': memberColor } as React.CSSProperties}>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left Panel: Card Details */}
        <div className="text-center md:text-left">
          <p className="text-gray-400">{activeCard?.displayId || 'N/A'}</p>
          <h3 className="text-5xl font-extrabold" style={{ color: memberColor }}>{memberName}</h3>
          <p className="text-2xl text-gray-300">{groupName}</p>
          <div className="mt-6 text-lg">
            <p className="font-bold">{activeCard?.album || 'No Album'}</p>
            <p className="text-gray-400">{activeCard?.version || 'No Version'}</p>
          </div>
          <div className="mt-4">
            <p className="text-4xl font-black" style={{ color: memberColor }}>
              {activeCard ? `€${activeCard.price.toFixed(2)}` : '€0.00'}
            </p>
          </div>
          <button
            onClick={handleToggleBasket}
            disabled={!activeCard || activeCard.status !== 'available'}
            className={`mt-6 w-full md:w-auto px-8 py-3 rounded-full font-bold text-white text-lg transition-colors duration-300 ${
              isCurrentCardInBasket
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-blue-600 hover:bg-blue-700'
            } disabled:bg-gray-500 disabled:cursor-not-allowed`}
          >
            {activeCard?.status !== 'available'
              ? activeCard?.status.toUpperCase()
              : isCurrentCardInBasket
              ? 'In Basket ✓'
              : 'Add to Basket'}
          </button>
        </div>

        {/* Right Panel: Carousel */}
        <div>
          <CardCarousel cards={cards} onActiveIndexChange={setActiveCardIndex} />
        </div>
      </div>
    </div>
  );
};

export default MemberSection;