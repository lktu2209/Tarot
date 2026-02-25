import React, { useState, useEffect } from 'react';
import { UserInfo, GameState, Card, DeckStyle } from './types';
import { FULL_DECK, DECK_STYLES } from './constants';
import { getTarotReading } from './services/geminiService';
import CardComponent from './components/CardComponent';
import DonationModal from './components/DonationModal';
import { Sparkles, RefreshCw, ChevronRight, Heart, ArrowLeft } from 'lucide-react';

const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.WELCOME);
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', question: '' });
  const [currentDeckStyle, setCurrentDeckStyle] = useState<DeckStyle>(DECK_STYLES[0]);
  
  const [deck, setDeck] = useState<Card[]>(FULL_DECK);
  const [shufflesCount, setShufflesCount] = useState(0);
  const [isShufflingAnimation, setIsShufflingAnimation] = useState(false);
  
  const [selectedCards, setSelectedCards] = useState<Card[]>([]);
  const [topCard, setTopCard] = useState<Card | null>(null);
  const [bottomCard, setBottomCard] = useState<Card | null>(null);
  
  const [aiResult, setAiResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFinishingLoading, setIsFinishingLoading] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  // --- Handlers ---

  const enterApp = () => {
    setGameState(GameState.INPUT);
  };

  const submitInfo = () => {
    if (userInfo.name && userInfo.question) {
      setGameState(GameState.SHUFFLING);
    }
  };

  const performShuffle = () => {
    if (isShufflingAnimation) return;
    
    setIsShufflingAnimation(true);
    setShufflesCount(prev => prev + 1);

    setTimeout(() => {
      const newDeck = [...deck];
      // Intense Shuffle
      for (let i = newDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
      }
      const shuffled = newDeck.map(c => ({ ...c, isReversed: Math.random() > 0.8 }));
      setDeck(shuffled);
      setIsShufflingAnimation(false);
    }, 1200);
  };

  const handleSpreadDeck = () => {
    // Top and Bottom card snapshot
    setTopCard(deck[0]);
    setBottomCard(deck[deck.length - 1]);
    setGameState(GameState.SELECTING);
  };

  const handleCardSelect = (card: Card) => {
    if (selectedCards.length < 5) {
      if (!selectedCards.find(c => c.id === card.id)) {
        const newSelection = [...selectedCards, card];
        setSelectedCards(newSelection);
        
        if (newSelection.length === 5) {
          setTimeout(() => setGameState(GameState.REVEALING), 1000);
        }
      }
    }
  };

  const fetchReading = async () => {
    if (!topCard || !bottomCard) return;
    
    setIsLoading(true);
    setIsFinishingLoading(false);
    setGameState(GameState.READING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const result = await getTarotReading(userInfo, selectedCards, topCard, bottomCard, currentDeckStyle);
    setAiResult(result);
    
    // Trigger finishing animation (planets converging)
    setIsFinishingLoading(true);
    
    // Wait for convergence animation to complete before showing result
    setTimeout(() => {
      setIsLoading(false);
      setIsFinishingLoading(false);
    }, 1500);
  };

  const resetGame = () => {
    setUserInfo({ name: '', question: '' });
    setSelectedCards([]);
    setAiResult('');
    setShufflesCount(0);
    setDeck(FULL_DECK);
    setGameState(GameState.WELCOME);
  };

  // --- Render Sections ---

  const renderLanding = () => (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden bg-black">
      {/* Vivid Spiritual Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506318137071-a8bcbf6d919d?q=80&w=2940&auto=format&fit=crop')" }}
      ></div>
      
      {/* Spiritual Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-purple-900/20 to-black/80"></div>

      {/* Sacred Geometry / Mandala Effect (CSS) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-white/10 rounded-full animate-[spin_60s_linear_infinite]">
         <div className="absolute inset-0 border-[1px] border-white/5 rounded-full rotate-45 scale-75"></div>
         <div className="absolute inset-0 border-[1px] border-white/5 rounded-full -rotate-45 scale-50"></div>
      </div>
      
      {/* Mystical Portal Ring - Enhanced */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[2px] border-mystic-gold/20 rounded-full animate-portal opacity-50 blur-sm"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[2px] border-mystic-accent/20 rounded-full animate-[portal_15s_linear_infinite_reverse] opacity-60 blur-md"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-6">
         <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-200 mb-8 tracking-widest drop-shadow-[0_0_30px_rgba(255,215,0,0.6)] animate-float font-serif">
            TAROT
         </h1>
         <p className="text-amber-100/80 text-lg md:text-2xl font-light tracking-[0.5em] uppercase mb-16 drop-shadow-lg">
            Định Mệnh Trong Tầm Tay
         </p>

         <button 
           onClick={enterApp}
           className="group relative px-20 py-6 overflow-hidden rounded-full bg-black/40 border border-amber-500/50 hover:border-amber-400 hover:bg-amber-900/30 transition-all duration-500 shadow-[0_0_30px_rgba(217,70,239,0.3)] hover:shadow-[0_0_60px_rgba(217,70,239,0.6)] backdrop-blur-md"
         >
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
           <span className="relative text-xl font-bold text-white tracking-widest uppercase group-hover:text-amber-200 transition-colors">
             Xem Bài Ngay
           </span>
         </button>
      </div>
    </div>
  );

  const renderInput = () => (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-mystic-950 relative">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
       <button onClick={() => setGameState(GameState.WELCOME)} className="absolute top-8 left-8 text-white/40 hover:text-white transition-colors z-20">
          <ArrowLeft className="w-8 h-8" />
       </button>
       
       <div className="w-full max-w-xl bg-black/40 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 shadow-2xl relative z-10 animate-deal">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center uppercase tracking-widest">Kết Nối Năng Lượng</h2>
          
          <div className="space-y-8">
            <div className="group">
              <label className="block text-mystic-gold text-xs font-bold uppercase tracking-widest mb-3 ml-2 group-focus-within:text-white transition-colors">Họ và Tên</label>
              <input 
                type="text" 
                value={userInfo.name}
                onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white text-lg focus:border-mystic-gold/50 focus:bg-white/10 outline-none transition-all placeholder:text-white/20"
                placeholder="Nhập tên của bạn..."
              />
            </div>

            <div className="group">
              <label className="block text-mystic-gold text-xs font-bold uppercase tracking-widest mb-3 ml-2 group-focus-within:text-white transition-colors">Câu Hỏi Của Bạn</label>
              <textarea 
                value={userInfo.question}
                onChange={(e) => setUserInfo({...userInfo, question: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white text-lg h-36 resize-none focus:border-mystic-gold/50 focus:bg-white/10 outline-none transition-all placeholder:text-white/20"
                placeholder="Bạn muốn hỏi gì về Tình yêu, Sự nghiệp?..."
              />
            </div>

            <button 
              onClick={submitInfo}
              disabled={!userInfo.name || !userInfo.question}
              className="w-full bg-white text-black font-extrabold py-5 rounded-2xl hover:bg-mystic-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed mt-4 shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              Tiếp Tục
            </button>
          </div>
       </div>
    </div>
  );

  const renderShuffling = () => (
    <div className="flex flex-col items-center justify-center min-h-screen w-full relative overflow-hidden bg-mystic-950">
      <div className="text-center mb-16 z-10">
         <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-widest">Tráo Bài</h2>
         <p className="text-white/40 text-sm font-medium">Tập trung vào câu hỏi: <br/><span className="text-mystic-gold">"{userInfo.question}"</span></p>
      </div>

      {/* 3D Shuffling Container */}
      <div className="relative w-48 h-72 md:w-56 md:h-80 mb-16 perspective-1000 cursor-pointer group" onClick={performShuffle}>
         
         {/* Base Shadow */}
         <div className="absolute inset-0 bg-black/50 blur-xl rounded-2xl transform translate-y-10 scale-90"></div>

         {/* Left Packet (Bottom Half) */}
         <div 
            className="absolute inset-0 transition-all duration-500 ease-in-out preserve-3d"
            style={{ 
               transform: isShufflingAnimation 
                  ? 'translateX(-60px) rotateY(-15deg) translateZ(0px)' 
                  : 'translateX(0) rotateY(0) translateZ(0)' 
            }}
         >
            {[...Array(6)].map((_, i) => (
               <div 
                  key={`left-${i}`}
                  className="absolute inset-0 rounded-xl border border-white/5 bg-mystic-900 shadow-lg"
                  style={{ 
                     backgroundImage: `url(${currentDeckStyle.backImageUrl})`,
                     backgroundRepeat: 'repeat',
                     backgroundSize: 'auto',
                     transform: `translateZ(${i * 2}px) translateY(${-i * 0.5}px)`,
                     zIndex: i
                  }}
               ></div>
            ))}
         </div>

         {/* Right Packet (Top Half) */}
         <div 
            className="absolute inset-0 transition-all duration-500 ease-in-out preserve-3d"
            style={{ 
               transform: isShufflingAnimation 
                  ? 'translateX(60px) rotateY(15deg) translateZ(20px)' 
                  : 'translateX(0) rotateY(0) translateZ(12px)' // Sits on top of left packet when closed
            }}
         >
            {[...Array(6)].map((_, i) => (
               <div 
                  key={`right-${i}`}
                  className="absolute inset-0 rounded-xl border border-white/5 bg-mystic-900 shadow-lg"
                  style={{ 
                     backgroundImage: `url(${currentDeckStyle.backImageUrl})`,
                     backgroundRepeat: 'repeat',
                     backgroundSize: 'auto',
                     transform: `translateZ(${i * 2}px) translateY(${-i * 0.5}px)`,
                     zIndex: 10 + i
                  }}
               >
                  {/* Sheen effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
               </div>
            ))}
         </div>
      </div>

      <div className="flex flex-col items-center gap-6 z-10">
         <button 
            onClick={performShuffle}
            className="px-10 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
         >
           <RefreshCw className={cn("w-5 h-5", isShufflingAnimation && "animate-spin")} />
           <span>Tráo Bài ({shufflesCount})</span>
         </button>

         {shufflesCount > 0 && (
           <button 
              onClick={handleSpreadDeck}
              className="text-mystic-gold font-bold text-lg hover:text-white transition-colors flex items-center gap-2 animate-pulse"
           >
             Trải Bài <ChevronRight className="w-5 h-5" />
           </button>
         )}
      </div>
    </div>
  );

  const renderSelecting = () => {
    // ... (keep existing renderSelecting)
    // ARC LOGIC
    // We want a perfect arc at the bottom.
    // Origin is key.
    
    return (
      <div className="flex flex-col items-center justify-between min-h-screen w-full bg-mystic-950 overflow-hidden relative">
        <div className="pt-16 text-center z-20 pointer-events-none">
           <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-widest">Rút 5 Lá Bài</h2>
           <div className="flex justify-center gap-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                 <div key={idx} className={`w-3 h-3 rounded-full transition-all duration-300 ${selectedCards.length > idx ? 'bg-mystic-gold scale-125' : 'bg-white/10'}`}></div>
              ))}
           </div>
        </div>
        
        {/* Selected Cards Floating Area */}
        <div className="absolute top-[20%] w-full flex justify-center gap-2 md:gap-4 z-10 pointer-events-none px-4 perspective-1000">
           {selectedCards.map((card, idx) => (
              <div key={card.id} className="w-20 h-32 md:w-28 md:h-44 rounded-lg border border-white/20 animate-deal shadow-2xl" style={{ animationDelay: '0s' }}>
                 <CardComponent deckStyle={currentDeckStyle} isFlipped={false} width="w-full" height="h-full" />
              </div>
           ))}
        </div>

        {/* THE ARC FAN */}
        <div className="relative w-full h-[35vh] flex justify-center items-end z-0">
           {deck.map((card, idx) => {
             const isSelected = selectedCards.find(c => c.id === card.id);
             
             // 78 cards. 
             // Total Arc angle ~ 100 degrees (-50 to +50)
             const totalAngle = 100;
             const angleStep = totalAngle / 78;
             const angle = -50 + (idx * angleStep);
             
             // Radius for transform
             const radius = 600; // Large radius for flatter arc
             
             if (isSelected) return null;

             return (
               <div 
                 key={card.id}
                 onClick={() => handleCardSelect(card)}
                 className="absolute bottom-[-200px] left-1/2 cursor-pointer transition-all duration-200 ease-out hover:z-50 hover:scale-110"
                 style={{
                   marginLeft: '-50px', // Half card width (w-24 = 6rem = 96px, approx 50px offset)
                   width: '100px',
                   height: '300px', // Container height acts as lever
                   transformOrigin: '50% 100%',
                   transform: `rotate(${angle}deg) translateY(-${radius}px)`, // Push out by radius
                 }}
               >
                 {/* The visual card is at the "top" of this lever */}
                 <div className="w-24 h-40 bg-mystic-900 rounded-lg border border-white/20 shadow-lg overflow-hidden relative group" 
                      style={{ 
                          // Counter-rotate if you want them upright, but standard fan rotates them
                      }}>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${currentDeckStyle.backImageUrl})` }}></div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-white/20 transition-colors"></div>
                 </div>
               </div>
             )
           })}
        </div>
        
        <div className="absolute bottom-6 text-white/20 text-xs z-20 pointer-events-none uppercase tracking-widest font-bold">
           Chọn lá bài thu hút năng lượng của bạn
        </div>
      </div>
    );
  };

  const renderRevealing = () => (
    <div className="flex flex-col items-center min-h-screen py-16 px-4 bg-mystic-950">
       <h2 className="text-3xl font-bold text-white mb-16 uppercase tracking-widest">Trải Bài Định Mệnh</h2>
       
       {/* 5 Main Cards */}
       <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20 perspective-1000">
         {selectedCards.map((card, idx) => (
           <div key={card.id} className="flex flex-col items-center gap-4 animate-[deal_0.6s_cubic-bezier(0.2,0.8,0.2,1)_forwards]" style={{ animationDelay: `${idx * 0.15}s`, opacity: 0 }}>
              <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Lá {idx + 1}</span>
              <CardComponent 
                card={card}
                deckStyle={currentDeckStyle}
                isFlipped={true}
                width="w-32 md:w-44"
                height="h-52 md:h-72"
                className="shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 hover:translate-y-[-10px] transition-transform duration-300"
              />
              <span className="text-mystic-gold text-xs font-bold mt-2 uppercase tracking-wide max-w-[150px] text-center">{card.name}</span>
           </div>
         ))}
       </div>

       {/* Extra Cards */}
       <div className="w-full max-w-3xl border-t border-white/5 pt-10 flex justify-center gap-20 mb-16">
          <div className="flex flex-col items-center animate-[deal_0.5s_ease-out_forwards]" style={{ animationDelay: '0.8s', opacity: 0 }}>
             <span className="text-mystic-accent font-bold mb-4 uppercase tracking-widest text-xs">Higher Self</span>
             {topCard && <CardComponent card={topCard} deckStyle={currentDeckStyle} isFlipped={true} width="w-24" height="h-40" />}
          </div>
          <div className="flex flex-col items-center animate-[deal_0.5s_ease-out_forwards]" style={{ animationDelay: '1.0s', opacity: 0 }}>
             <span className="text-mystic-accent font-bold mb-4 uppercase tracking-widest text-xs">Shadow Self</span>
             {bottomCard && <CardComponent card={bottomCard} deckStyle={currentDeckStyle} isFlipped={true} width="w-24" height="h-40" />}
          </div>
       </div>

       <button 
         onClick={fetchReading}
         className="bg-white text-black font-black py-5 px-16 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-105 transition-all flex items-center gap-3 text-lg uppercase tracking-wider"
       >
         <Sparkles className="w-5 h-5" /> Giải Mã
       </button>
    </div>
  );

  const renderReading = () => (
    <div className="min-h-screen w-full bg-mystic-950 p-6 md:p-16 pb-40">
       {isLoading ? (
         <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black w-full h-full overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse"></div>
            
            {/* Minimalist Galaxy Loading */}
            <div className="relative flex items-center justify-center">
               
               {/* Orbits */}
               {[1, 2, 3].map((orbit, i) => (
                  <div 
                     key={i}
                     className={cn(
                        "absolute rounded-full border border-white/10 transition-all duration-1000",
                        isFinishingLoading ? "scale-0 opacity-0" : ""
                     )}
                     style={{
                        width: `${(i + 1) * 120}px`,
                        height: `${(i + 1) * 120}px`,
                        // Rotate the orbit plane to look 3D
                        transform: `rotateX(60deg) rotateZ(${i * 45}deg)`,
                        animation: isFinishingLoading ? 'none' : `spin ${10 + i * 5}s linear infinite`
                     }}
                  >
                     {/* Planet on Orbit */}
                     <div 
                        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"
                        style={{
                           // Counter-rotate to keep planet flat? Or just let it spin with orbit.
                           // Simple dot is fine.
                        }}
                     ></div>
                  </div>
               ))}

               {/* Central Planet (Sun/Core) */}
               <div className={cn(
                  "relative z-20 w-16 h-16 rounded-full bg-gradient-to-br from-amber-200 to-orange-500 shadow-[0_0_60px_rgba(255,165,0,0.6)] flex items-center justify-center transition-all duration-1000",
                  isFinishingLoading ? "scale-[5] opacity-0" : "animate-pulse"
               )}>
                  {/* Texture */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50 mix-blend-overlay rounded-full"></div>
               </div>
               
               {/* Converging particles when finishing */}
               {isFinishingLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-[500px] h-[500px] bg-white rounded-full animate-[ping_1s_cubic-bezier(0,0,0.2,1)_forwards] opacity-10"></div>
                  </div>
               )}

            </div>

            <div className={cn("text-center z-10 relative mt-48 transition-opacity duration-500", isFinishingLoading ? "opacity-0" : "opacity-100")}>
               <h3 className="text-2xl font-light text-white uppercase tracking-[0.5em] animate-pulse">
                  Đang Kết Nối
               </h3>
               <p className="text-white/30 text-xs mt-4 tracking-[0.3em] font-light">
                  Vũ trụ đang sắp xếp các vì sao...
               </p>
            </div>
         </div>
       ) : (
         <div className="max-w-5xl mx-auto opacity-0 animate-[deal_0.8s_ease-out_forwards]">
            <div className="bg-[#0a0510] rounded-[2rem] border border-white/10 p-8 md:p-16 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mystic-gold/5 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row justify-between items-start border-b border-white/10 pb-10 mb-10 gap-6">
                     <div>
                        <h2 className="text-4xl font-black text-mystic-gold mb-3 uppercase tracking-wide">Thông Điệp Vũ Trụ</h2>
                        <p className="text-white/50 font-medium">Người nhận: <span className="text-white ml-2">{userInfo.name}</span></p>
                     </div>
                     <button onClick={resetGame} className="flex items-center gap-2 text-white/40 hover:text-white transition-colors bg-white/5 px-6 py-3 rounded-full">
                        <RefreshCw className="w-4 h-4" /> <span>Trải bài mới</span>
                     </button>
                  </div>

                  <div className="prose prose-invert prose-lg max-w-none text-gray-300 font-light leading-loose">
                     <div className="whitespace-pre-wrap">
                        {aiResult}
                     </div>
                  </div>

                  {/* Donation - Only Visible at End */}
                  <div className="mt-20 pt-16 border-t border-white/10 flex flex-col items-center text-center">
                     <Heart className="w-20 h-20 text-pink-500 fill-pink-500/10 animate-pulse mb-6" />
                     <h3 className="text-3xl font-bold text-white mb-4">Gieo Duyên Lành</h3>
                     <p className="text-white/60 max-w-lg mb-10 text-lg">
                       Nếu bạn cảm thấy thông điệp này mang lại giá trị cho hành trình của mình, hãy cân nhắc ủng hộ để lan tỏa năng lượng tích cực.
                     </p>
                     
                     <button 
                       onClick={() => setIsDonationOpen(true)}
                       className="bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-5 px-16 rounded-full shadow-lg hover:shadow-pink-500/30 hover:scale-105 transition-all flex items-center gap-3 text-lg uppercase tracking-wider"
                     >
                       <Heart className="fill-white w-6 h-6" /> Donate Tùy Tâm
                     </button>
                  </div>
                </div>
            </div>
         </div>
       )}
    </div>
  );

  return (
    <div className="min-h-screen bg-black font-sans text-gray-100 selection:bg-mystic-gold selection:text-black">
      {gameState === GameState.WELCOME && renderLanding()}
      {gameState === GameState.INPUT && renderInput()}
      {gameState === GameState.SHUFFLING && renderShuffling()}
      {gameState === GameState.SPREADING && renderSelecting()} 
      {gameState === GameState.SELECTING && renderSelecting()}
      {gameState === GameState.REVEALING && renderRevealing()}
      {gameState === GameState.READING && renderReading()}

      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
    </div>
  );
};

export default App;