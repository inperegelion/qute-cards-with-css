import React from 'react';
import type { Card as CardType } from '../services/CardsStorage';

interface CardProps {
  card: CardType;
  onClick?: () => void;
}

const stringToStyle = (css: string): React.CSSProperties => {
  const style: any = {};
  if (!css) return style;
  
  const rules = css.split(';');
  rules.forEach(rule => {
    const [key, value] = rule.split(':');
    if (key && value) {
      // Convert consistent-kebab-case to camelCase
      const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      style[camelKey] = value.trim();
    }
  });
  return style;
};

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  return (
    <div 
      style={{ 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '250px',
        padding: '20px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', // Default shadow
        transition: 'transform 0.2s',
        ...stringToStyle(card.containerCss), 
        cursor: onClick ? 'pointer' : 'default',
        overflow: 'hidden',
        position: 'relative'
      }}
      onClick={onClick}
      className={onClick ? "hover:scale-105" : ""} // simple hover effect if we had tailwind, but we use vanilla CSS logic mostly.
      onMouseEnter={(e) => {
         if(onClick) e.currentTarget.style.transform = 'scale(1.02)';
      }}
      onMouseLeave={(e) => {
         if(onClick) e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      <div style={{ 
          width: '100%', 
          wordWrap: 'break-word',
          textAlign: 'center',
          ...stringToStyle(card.textCss) 
        }}>
        {card.content}
      </div>
    </div>
  );
};
