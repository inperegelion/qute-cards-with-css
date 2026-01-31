import React from 'react';
import { Card as CardComponent } from './Card';
import type { Card } from '../services/CardsStorage';

interface CardGridProps {
  cards: Card[];
  onCardClick: (card: Card) => void;
}

export const CardGrid: React.FC<CardGridProps> = ({ cards, onCardClick }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', // Responsive grid
      gap: '2rem',
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      {cards.map(card => (
        <CardComponent 
          key={card.id} 
          card={card} 
          onClick={() => onCardClick(card)} 
        />
      ))}
    </div>
  );
};
