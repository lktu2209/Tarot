export interface Card {
  id: number;
  name: string;
  arcana: 'Major' | 'Minor';
  suit?: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
  number?: number | string; // 1-10, Page, Knight, Queen, King
  meaningUpright: string;
  meaningReversed: string;
  isReversed: boolean; // Determined at draw time
  imageUrl: string; 
}

export interface UserInfo {
  name: string;
  question: string;
}

export enum GameState {
  WELCOME = 'WELCOME', // Landing screen
  INPUT = 'INPUT',     // User details form
  SHUFFLING = 'SHUFFLING',
  SPREADING = 'SPREADING',
  SELECTING = 'SELECTING',
  REVEALING = 'REVEALING',
  READING = 'READING',
}

export interface DeckStyle {
  id: number;
  name: string;
  description: string;
  backImageUrl: string;
  // This helps the AI adjust its tone
  aiTone: string;
}

export interface ReadingResult {
  introduction: string;
  cards: {
    cardName: string;
    position: string;
    interpretation: string;
  }[];
  advice: string;
  conclusion: string;
}