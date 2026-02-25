import { Card, DeckStyle } from './types';

// Standard RWS Deck Source via Wikimedia Commons Special:FilePath
const BASE_URL = "https://commons.wikimedia.org/wiki/Special:FilePath";

const generateDeck = (): Card[] => {
  const deck: Card[] = [];
  let idCounter = 1;

  // Major Arcana Mappings
  const majorArcana = [
    { name: "The Fool", file: "RWS_Tarot_00_Fool.jpg" },
    { name: "The Magician", file: "RWS_Tarot_01_Magician.jpg" },
    { name: "The High Priestess", file: "RWS_Tarot_02_High_Priestess.jpg" },
    { name: "The Empress", file: "RWS_Tarot_03_Empress.jpg" },
    { name: "The Emperor", file: "RWS_Tarot_04_Emperor.jpg" },
    { name: "The Hierophant", file: "RWS_Tarot_05_Hierophant.jpg" },
    { name: "The Lovers", file: "RWS_Tarot_06_Lovers.jpg" },
    { name: "The Chariot", file: "RWS_Tarot_07_Chariot.jpg" },
    { name: "Strength", file: "RWS_Tarot_08_Strength.jpg" },
    { name: "The Hermit", file: "RWS_Tarot_09_Hermit.jpg" },
    { name: "Wheel of Fortune", file: "RWS_Tarot_10_Wheel_of_Fortune.jpg" },
    { name: "Justice", file: "RWS_Tarot_11_Justice.jpg" },
    { name: "The Hanged Man", file: "RWS_Tarot_12_Hanged_Man.jpg" },
    { name: "Death", file: "RWS_Tarot_13_Death.jpg" },
    { name: "Temperance", file: "RWS_Tarot_14_Temperance.jpg" },
    { name: "The Devil", file: "RWS_Tarot_15_Devil.jpg" },
    { name: "The Tower", file: "RWS_Tarot_16_Tower.jpg" },
    { name: "The Star", file: "RWS_Tarot_17_Star.jpg" },
    { name: "The Moon", file: "RWS_Tarot_18_Moon.jpg" },
    { name: "The Sun", file: "RWS_Tarot_19_Sun.jpg" },
    { name: "Judgement", file: "RWS_Tarot_20_Judgement.jpg" },
    { name: "The World", file: "RWS_Tarot_21_World.jpg" }
  ];

  majorArcana.forEach((card) => {
    deck.push({
      id: idCounter++,
      name: card.name,
      arcana: 'Major',
      meaningUpright: "",
      meaningReversed: "",
      isReversed: false,
      imageUrl: `${BASE_URL}/${card.file}`
    });
  });

  // Minor Arcana
  const suits = [
    { name: 'Wands', fileKey: 'Wands' }, 
    { name: 'Cups', fileKey: 'Cups' }, 
    { name: 'Swords', fileKey: 'Swords' }, 
    { name: 'Pentacles', fileKey: 'Pentacles' }
  ] as const;
  
  const ranks = [
    { name: 'Ace', val: '01' }, 
    { name: 'Two', val: '02' }, 
    { name: 'Three', val: '03' }, 
    { name: 'Four', val: '04' }, 
    { name: 'Five', val: '05' }, 
    { name: 'Six', val: '06' }, 
    { name: 'Seven', val: '07' }, 
    { name: 'Eight', val: '08' }, 
    { name: 'Nine', val: '09' }, 
    { name: 'Ten', val: '10' }, 
    { name: 'Page', val: '11' }, 
    { name: 'Knight', val: '12' }, 
    { name: 'Queen', val: '13' }, 
    { name: 'King', val: '14' }
  ];

  suits.forEach(suit => {
    ranks.forEach(rank => {
      deck.push({
        id: idCounter++,
        name: `${rank.name} of ${suit.name}`,
        arcana: 'Minor',
        suit: suit.name,
        number: rank.name,
        meaningUpright: "",
        meaningReversed: "",
        isReversed: false,
        imageUrl: `${BASE_URL}/${suit.fileKey}${rank.val}.jpg`
      });
    });
  });

  return deck;
};

export const FULL_DECK = generateDeck();

export const DECK_STYLES: DeckStyle[] = [
  { 
    id: 1, 
    name: 'Waite-Smith Tarot', 
    description: 'Bộ bài chuẩn RWS, màu sắc nguyên bản.',
    // Using a reliable pattern for the back
    backImageUrl: 'https://www.transparenttextures.com/patterns/stardust.png',
    aiTone: 'Cổ điển, minh triết, hướng dẫn cụ thể.'
  },
  { 
    id: 2, 
    name: 'Thoth Tarot', 
    description: 'Bộ bài chứa đựng tri thức huyền bí Ai Cập cổ đại.',
    backImageUrl: 'https://www.transparenttextures.com/patterns/black-scales.png', 
    aiTone: 'Sâu sắc, tâm linh, phân tích tâm lý phức tạp.'
  },
  { 
    id: 3, 
    name: 'Tarot of Marseilles', 
    description: 'Phong cách cổ điển Châu Âu thế kỷ 18.',
    backImageUrl: 'https://www.transparenttextures.com/patterns/wood-pattern.png',
    aiTone: 'Thẳng thắn, thực tế, tập trung vào sự kiện.'
  },
  { 
    id: 4, 
    name: 'Wildwood Tarot', 
    description: 'Kết nối với năng lượng nguyên thủy của khu rừng.',
    backImageUrl: 'https://www.transparenttextures.com/patterns/dark-wood.png',
    aiTone: 'Nguyên thủy, bản năng, kết nối thiên nhiên.'
  },
  { 
    id: 5, 
    name: 'Cosmos Tarot', 
    description: 'Giải mã các chòm sao và vũ trụ bao la.',
    backImageUrl: 'https://www.transparenttextures.com/patterns/stars.png',
    aiTone: 'Vĩ mô, số phận, các chu kỳ vũ trụ.'
  },
  { 
    id: 6, 
    name: 'Tarot of New Vision', 
    description: 'Góc nhìn mới mẻ từ phía sau các lá bài.',
    backImageUrl: 'https://www.transparenttextures.com/patterns/cubes.png',
    aiTone: 'Khách quan, nhìn nhận vấn đề từ nhiều phía.'
  }
];

export const DEFAULT_BACK_URL = "https://www.transparenttextures.com/patterns/stardust.png";
export const DONATION_QR_URL = "https://img.vietqr.io/image/BIDV-2610112271-print.png?addInfo=Tarrot&accountName=LE%20KHAC%20TU";

