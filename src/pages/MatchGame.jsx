  import React, { useState, useEffect, useCallback } from 'react';
  import { Sidebar } from '../components/ui/sidebar';
  import ProtectedRoute from '../components/ProtectedRoute';
  import { 
    Trophy, 
    Clock, 
    RotateCcw, 
    Zap, 
    Brain, 
    Layers, 
    Target, 
    Play, 
    Timer,
    CheckCircle2
  } from 'lucide-react';
  import { UniversalSearch } from '../components/ui/universal-search';
  import {AIChatBox} from "../components/ui/ai-chat-box";

  const MatchGame = () => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [moves, setMoves] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);
    const [showReadyModal, setShowReadyModal] = useState(true);
    const [gameMode, setGameMode] = useState('synonyms');
    const [score, setScore] = useState(0);
    const [totalPairs, setTotalPairs] = useState(6);
    const [timeLeft, setTimeLeft] = useState(120);
    const [isActive, setIsActive] = useState(false);

    const gameModes = [
      { id: 'synonyms', name: 'Synonyms', description: 'Similar meanings', icon: <Layers className="w-4 h-4" /> },
      { id: 'antonyms', name: 'Antonyms', description: 'Opposite words', icon: <Target className="w-4 h-4" /> },
      { id: 'word-meaning', name: 'Definitions', description: 'Match definitions', icon: <Brain className="w-4 h-4" /> },
      { id: 'mixed', name: 'Mixed', description: 'Random challenge', icon: <Zap className="w-4 h-4" /> }
    ];

    const wordData = {
      'word-meaning': [
        { word: 'Ephemeral', match: 'Short-lived' },
        { word: 'Ubiquitous', match: 'Everywhere' },
        { word: 'Eloquent', match: 'Fluent speaker' },
        { word: 'Meticulous', match: 'Detailed' },
        { word: 'Resilient', match: 'Bounces back' },
        { word: 'Pragmatic', match: 'Practical' },
        { word: 'Innovative', match: 'New methods' },
        { word: 'Ambiguous', match: 'Unclear' }
      ],
      'antonyms': [
        { word: 'Ancient', match: 'Modern' },
        { word: 'Generous', match: 'Stingy' },
        { word: 'Brave', match: 'Cowardly' },
        { word: 'Complex', match: 'Simple' },
        { word: 'Expand', match: 'Contract' },
        { word: 'Rare', match: 'Common' },
        { word: 'Wealthy', match: 'Poor' },
        { word: 'Noisy', match: 'Quiet' }
      ],
      'synonyms': [
        { word: 'Happy', match: 'Joyful' },
        { word: 'Beautiful', match: 'Gorgeous' },
        { word: 'Intelligent', match: 'Smart' },
        { word: 'Fast', match: 'Quick' },
        { word: 'Cold', match: 'Chilly' },
        { word: 'Big', match: 'Large' },
        { word: 'Difficult', match: 'Hard' },
        { word: 'Tired', match: 'Exhausted' }
      ],
    };

    const initializeGame = useCallback(() => {
      let rawData = gameMode === 'mixed' ? Object.values(wordData).flat() : wordData[gameMode] || wordData['synonyms'];
      const selectedData = [...rawData].sort(() => 0.5 - Math.random()).slice(0, totalPairs);
      
      let cardPairs = [];
      selectedData.forEach((item, index) => {
        cardPairs.push({ id: `a-${index}`, content: item.word, pairId: index });
        cardPairs.push({ id: `b-${index}`, content: item.match, pairId: index });
      });

      setCards(cardPairs.sort(() => Math.random() - 0.5));
      setMatchedCards([]);
      setFlippedCards([]);
      setMoves(0);
      setScore(0);
      setGameComplete(false);
      setShowReadyModal(true);
      setIsActive(false);
      setTimeLeft(totalPairs * 15);
    }, [gameMode, totalPairs]);

    useEffect(() => { initializeGame(); }, [initializeGame]);

    useEffect(() => {
      let timer = null;
      if (isActive && timeLeft > 0) {
        timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
      } else if (timeLeft === 0 && isActive) {
        setGameComplete(true);
        setIsActive(false);
      }
      return () => clearInterval(timer);
    }, [isActive, timeLeft]);

    const handleCardClick = (cardId) => {
      if (!isActive || flippedCards.length === 2 || matchedCards.includes(cardId) || flippedCards.includes(cardId)) return;

      const newFlipped = [...flippedCards, cardId];
      setFlippedCards(newFlipped);

      if (newFlipped.length === 2) {
        setMoves(m => m + 1);
        const firstCard = cards.find(c => c.id === newFlipped[0]);
        const secondCard = cards.find(c => c.id === newFlipped[1]);

        if (firstCard.pairId === secondCard.pairId) {
          setMatchedCards(prev => [...prev, newFlipped[0], newFlipped[1]]);
          setScore(s => s + 20);
          setFlippedCards([]);
          if (matchedCards.length + 2 === cards.length) {
            setTimeout(() => { setGameComplete(true); setIsActive(false); }, 500);
          }
        } else {
          setTimeout(() => setFlippedCards([]), 1000);
          setScore(s => Math.max(0, s - 2));
        }
      }
    };

    // UI Helpers for Dynamic Sizing
    const getGridCols = () => {
      if (totalPairs <= 4) return 'grid-cols-2 md:grid-cols-4';
      if (totalPairs <= 6) return 'grid-cols-3 md:grid-cols-4';
      return 'grid-cols-4 md:grid-cols-4 lg:grid-cols-4';
    };

    const getCardSizeClass = () => {
      if (totalPairs > 6) return 'h-24 md:h-32 text-xs md:text-sm';
      return 'h-32 md:h-44 text-sm md:text-base';
    };

    return (
      <ProtectedRoute>
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
          <Sidebar />
          <UniversalSearch />
          <AIChatBox />
          
          <div className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {/* Header */}
            <header className="flex-none flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <div>
                <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                  MATCH <span className="text-teal-600">&</span> LEARN
                </h1>
                <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">
                  <Target className="w-3 h-3" /> {gameModes.find(m => m.id === gameMode)?.name} Mode
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <div className="leading-none">
                      <p className="text-[10px] uppercase font-black text-slate-400 mb-1">Score</p>
                      <p className="text-xl font-black text-slate-800">{score}</p>
                  </div>
                </div>
                <div className={`bg-white px-6 py-3 rounded-2xl shadow-sm border flex items-center gap-3 transition-colors ${timeLeft < 10 ? 'bg-red-50 border-red-200' : 'border-slate-200'}`}>
                  <Clock className={`w-5 h-5 ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-blue-500'}`} />
                  <div className="leading-none">
                      <p className="text-[10px] uppercase font-black text-slate-400 mb-1">Time</p>
                      <p className={`text-xl font-mono font-black ${timeLeft < 10 ? 'text-red-600' : 'text-slate-800'}`}>
                          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                      </p>
                  </div>
                </div>
              </div>
            </header>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
              {/* Sidebar Controls */}
              <aside className="lg:col-span-3 space-y-4 overflow-y-auto pr-2">
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Select Domain</p>
                  <div className="space-y-2">
                    {gameModes.map(mode => (
                      <button
                        key={mode.id}
                        onClick={() => { setGameMode(mode.id); }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                          gameMode === mode.id ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {mode.icon}
                        <span className="font-bold text-sm">{mode.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Board Intensity</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[4, 6, 8].map(pairs => (
                      <button
                        key={pairs}
                        onClick={() => { setTotalPairs(pairs); }}
                        className={`py-2 rounded-xl font-black text-[10px] border-2 transition-all ${
                          totalPairs === pairs ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-400 hover:border-slate-200'
                        }`}
                      >
                        {pairs * 2} CARDS
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={initializeGame}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-600 font-black py-4 rounded-2xl hover:bg-rose-50 hover:text-rose-600 transition-all border border-transparent hover:border-rose-100"
                >
                  <RotateCcw className="w-4 h-4" /> RESET BOARD
                </button>
              </aside>

              {/* Main Game Board */}
              <main className="lg:col-span-9 flex flex-col min-h-0">
                <div className="mb-4 bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-4">
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-teal-500 transition-all duration-500"
                        style={{ width: `${(matchedCards.length / (totalPairs * 2)) * 100}%` }}
                      />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase whitespace-nowrap">
                    {matchedCards.length / 2} / {totalPairs} Pairs Found
                  </span>
                </div>

                <div className={`grid ${getGridCols()} gap-3 h-full`}>
                  {cards.map((card) => {
                    const isFlipped = flippedCards.includes(card.id) || matchedCards.includes(card.id);
                    const isMatched = matchedCards.includes(card.id);
                    return (
                      <div
                        key={card.id}
                        onClick={() => handleCardClick(card.id)}
                        className={`relative ${getCardSizeClass()} cursor-pointer transition-all duration-300 transform active:scale-95`}
                        style={{ perspective: '1000px' }}
                      >
                        <div className={`relative w-full h-full transition-transform duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                          {/* Front Face */}
                          <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-200 rounded-2xl flex items-center justify-center shadow-sm">
                            <div className="w-6 h-6 rounded-full border-2 border-slate-100 flex items-center justify-center">
                                <span className="text-slate-200 font-black text-xs">?</span>
                            </div>
                          </div>
                          {/* Back Face */}
                          <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl flex items-center justify-center p-3 text-center border-2 transition-colors ${
                            isMatched ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-teal-500'
                          }`}>
                            {isMatched && <CheckCircle2 className="absolute top-2 right-2 w-3 h-3 text-emerald-500" />}
                            <span className={`font-bold leading-tight ${isMatched ? 'text-emerald-700' : 'text-slate-800'}`}>
                              {card.content}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </main>
            </div>
          </div>

          {/* Start Modal */}
          {showReadyModal && (
            <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
              <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3">
                  <Play className="w-10 h-10 text-white fill-current" />
                </div>
                <h2 className="text-3xl font-black text-slate-800 mb-2 tracking-tight uppercase">Ready to Start?</h2>
                <div className="bg-slate-50 rounded-2xl p-5 mb-8 text-sm">
                  <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-1">Mission Strategy</p>
                  <p className="text-slate-700 font-bold">Match {totalPairs} pairs within {totalPairs * 15} seconds.</p>
                </div>
                <button
                  onClick={() => { setShowReadyModal(false); setIsActive(true); }}
                  className="w-full bg-teal-600 text-white font-black py-5 rounded-2xl shadow-lg shadow-teal-200 hover:bg-teal-700 transition-all active:scale-95"
                >
                  INITIATE
                </button>
              </div>
            </div>
          )}

          {/* Completion Modal */}
          {gameComplete && (
            <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[100] p-4">
              <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
                <Trophy className={`w-20 h-20 mx-auto mb-6 ${timeLeft > 0 ? 'text-amber-500' : 'text-slate-300'}`} />
                <h2 className="text-4xl font-black text-slate-800 mb-2">
                  {timeLeft > 0 ? 'VICTORY' : 'TIME UP'}
                </h2>
                <div className="grid grid-cols-2 gap-4 my-8">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Total Score</p>
                      <p className="text-2xl font-black text-teal-600">+{score}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Time Left</p>
                      <p className="text-2xl font-black text-blue-600">{timeLeft}s</p>
                  </div>
                </div>
                <button
                  onClick={initializeGame}
                  className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-slate-800 transition-all active:scale-95"
                >
                  RE-PLAY
                </button>
              </div>
            </div>
          )}

          <style dangerouslySetInnerHTML={{ __html: `
            .rotate-y-180 { transform: rotateY(180deg); }
            .preserve-3d { transform-style: preserve-3d; }
            .backface-hidden { backface-visibility: hidden; }
          `}} />
        </div>
      </ProtectedRoute>
    );
  };

  export default MatchGame;