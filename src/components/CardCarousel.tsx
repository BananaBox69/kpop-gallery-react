// src/components/CardCarousel.tsx

import React, { useState, useRef, useEffect } from 'react';
import { type Card } from '../types';
import CarouselCard from './CarouselCard';

interface CardCarouselProps {
  cards: Card[];
  onActiveIndexChange: (index: number) => void;
}

const CardCarousel: React.FC<CardCarouselProps> = ({ cards, onActiveIndexChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rotation, setRotation] = useState(0);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const cardCount = cards.length;
  const angle = cardCount > 0 ? 360 / cardCount : 0;
  const radius = 400; // This determines the radius of the carousel circle

  useEffect(() => {
    onActiveIndexChange(currentIndex);
  }, [currentIndex, onActiveIndexChange]);

  const rotateCarousel = (direction: number) => {
    if (isDragging.current) return;
    const newRotation = rotation + angle * direction;
    const newIndex = (currentIndex - direction + cardCount) % cardCount;
    setRotation(newRotation);
    setCurrentIndex(newIndex);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDragging.current = true;
    startX.current = e.clientX;
    startRotation.current = rotation;
    if (carouselRef.current) {
      carouselRef.current.classList.add('is-dragging');
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const walk = (e.clientX - startX.current) * 0.5; // Drag sensitivity
    setRotation(startRotation.current + walk);
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (carouselRef.current) {
      carouselRef.current.classList.remove('is-dragging');
    }

    const newRotation = Math.round(rotation / angle) * angle;
    const newIndex = (-(newRotation / angle) % cardCount + cardCount) % cardCount;

    setRotation(newRotation);
    setCurrentIndex(newIndex);
  };

  const handleMouseLeave = () => {
    if (isDragging.current) {
      handleMouseUp();
    }
  };

  if (cardCount === 0) {
    return <p className="text-center text-gray-400">No cards available for this member.</p>;
  }

  return (
    <div className="carousel-container">
      <div
        className="carousel"
        ref={carouselRef}
        style={{ transform: `rotateY(${rotation}deg)` }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {cards.map((card, index) => (
          <CarouselCard
            key={card.id}
            card={card}
            isActive={index === currentIndex}
            style={{
              transform: `rotateY(${angle * index}deg) translateZ(${radius}px)`,
            }}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="carousel-arrow left-4" onClick={() => rotateCarousel(1)}>&#9664;</div>
      <div className="carousel-arrow right-4" onClick={() => rotateCarousel(-1)}>&#9654;</div>
    </div>
  );
};

export default CardCarousel;