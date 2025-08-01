// src/components/CarouselCard.tsx

import React, { useState } from 'react';
import { type Card } from '../types';

interface CarouselCardProps {
  card: Card;
  isActive: boolean;
  style: React.CSSProperties;
}

const CarouselCard: React.FC<CarouselCardProps> = ({ card, isActive, style }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const cardStatusClass = card.status ? card.status.toLowerCase() : 'available';

  return (
    <div
      className={`carousel-card ${isActive ? 'is-active' : ''} ${isFlipped ? 'is-flipped' : ''} ${cardStatusClass}`}
      style={style}
      onClick={handleFlip} // Flip on any click on the card for simplicity
    >
      <div className="carousel-card-inner">
        {/* Front Face */}
        <div className="carousel-card-face carousel-card-front">
          <img
            src={card.image}
            alt={`${card.member} - ${card.album}`}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = 'https://placehold.co/220x341/121212/ff4757?text=Image+Missing';
            }}
          />
          <div className="card-id-overlay">{card.displayId}</div>
          <div className="card-status-overlay">{card.status?.toUpperCase()}</div>
          <div className="card-flip-overlay" title="Flip card" />
        </div>
        {/* Back Face */}
        <div className="carousel-card-face carousel-card-back">
          <img
            src={card.backImage}
            alt={`Back of ${card.member} - ${card.album}`}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = 'https://placehold.co/220x341/1e1e1e/ffffff?text=Card+Back';
            }}
          />
          <div className="card-status-overlay">{card.status?.toUpperCase()}</div>
          <div className="card-flip-overlay" title="Flip card" />
        </div>
      </div>
    </div>
  );
};

export default CarouselCard;