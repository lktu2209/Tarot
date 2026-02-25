import React from 'react';
import { Card, DeckStyle } from '../types';
import { DEFAULT_BACK_URL } from '../constants';

interface CardComponentProps {
  card?: Card;
  deckStyle: DeckStyle;
  isFlipped: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  width?: string;
  height?: string;
}

const CardComponent: React.FC<CardComponentProps> = ({ 
  card, 
  deckStyle, 
  isFlipped, 
  onClick, 
  className, 
  style,
  width = "w-32",
  height = "h-56"
}) => {
  return (
    <div 
      className={`relative ${width} ${height} cursor-pointer perspective-1000 ${className}`} 
      onClick={onClick}
      style={style}
    >
      <div className={`w-full h-full relative preserve-3d transition-transform duration-700 ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Back of Card (Shown when not flipped) */}
        <div className="absolute w-full h-full rounded-xl shadow-2xl backface-hidden overflow-hidden border border-white/10 bg-mystic-900">
            {/* Pattern overlay */}
            <div 
              className="w-full h-full opacity-90 hover:opacity-100 transition-opacity"
              style={{ 
                backgroundImage: `url(${deckStyle.backImageUrl.includes('http') ? deckStyle.backImageUrl : DEFAULT_BACK_URL})`,
                backgroundColor: '#1a0b2e',
                backgroundRepeat: 'repeat',
                backgroundSize: 'auto'
              }}
            ></div>
            
            {/* Decorative border */}
            <div className="absolute inset-1 border-2 border-mystic-gold/40 rounded-lg"></div>
            <div className="absolute inset-center w-12 h-12 rounded-full border border-mystic-gold/20 flex items-center justify-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm">
                <div className="w-2 h-2 bg-mystic-gold rotate-45"></div>
            </div>
        </div>

        {/* Front of Card (Shown when flipped) */}
        <div className="absolute w-full h-full rounded-xl shadow-xl overflow-hidden bg-white backface-hidden rotate-y-180">
            {card ? (
              <div className="w-full h-full flex flex-col relative bg-slate-100">
                {/* Real RWS Image */}
                <img 
                  src={card.imageUrl} 
                  alt={card.name} 
                  className={`w-full h-full object-cover ${card.isReversed ? 'rotate-180' : ''}`}
                  loading="eager"
                />
                
                {/* Subtle Name Overlay if needed, usually art speaks for itself, but here for clarity */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-6 text-center">
                   <p className="text-sm font-serif font-bold text-mystic-gold tracking-wider">{card.name}</p>
                   {card.isReversed && <p className="text-[10px] text-red-400 uppercase tracking-widest font-bold">Reversed</p>}
                </div>
              </div>
            ) : (
               // Fallback if card is not provided but flipped (shouldn't happen)
               <div className="w-full h-full bg-white"></div>
            )}
        </div>
      </div>
    </div>
  );
};

export default CardComponent;