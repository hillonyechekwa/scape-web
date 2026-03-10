import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, Flame, Zap, CheckCircle2, XCircle, Play, Info, History, Clock, Fingerprint, ChevronRight, RotateCcw } from 'lucide-react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box"; 

/**
 * EXPANDED GAME DATASET
 */
const LEVELS = {
  1: {
    title: "Backbone Basics",
    categories: ["Vertebrate", "Invertebrate"],
    organisms: [
      { name: "Frog", answer: "Vertebrate", info: "Amphibians possess a spinal column." },
      { name: "Snail", answer: "Invertebrate", info: "Gastropods lack internal skeletal structures." },
      { name: "Spider", answer: "Invertebrate", info: "Arachnids utilize a rigid exoskeleton." },
      { name: "Lion", answer: "Vertebrate", info: "Mammals are defined by internal ossified skeletons." },
      { name: "Butterfly", answer: "Invertebrate", info: "Insects are classified as invertebrates." },
    ]
  },
  2: {
    title: "Microbial Domains",
    categories: ["Fungi", "Bacteria"],
    organisms: [
      { name: "Mushroom", answer: "Fungi", info: "Fungi are eukaryotic saprotrophs." },
      { name: "E. coli", answer: "Bacteria", info: "Escherichia coli is a prokaryotic bacterium." },
      { name: "Yeast", answer: "Fungi", info: "Yeast is a single-celled eukaryotic fungus." },
      { name: "Cyanobacteria", answer: "Bacteria", info: "Prokaryotic organisms capable of photosynthesis." },
      { name: "Mold", answer: "Fungi", info: "Multicellular fungi forming hyphae filaments." },
    ]
  },
  3: {
    title: "Phylum Taxonomy",
    categories: ["Arthropod", "Mollusk"],
    organisms: [
      { name: "Crab", answer: "Arthropod", info: "Arthropods are defined by jointed appendages." },
      { name: "Octopus", answer: "Mollusk", info: "Cephalopods are soft-bodied mollusks." },
      { name: "Scorpion", answer: "Arthropod", info: "Arachnids fall under the Arthropoda phylum." },
      { name: "Squid", answer: "Mollusk", info: "Mollusks often possess specialized mantles." },
      { name: "Bee", answer: "Arthropod", info: "Insects belong to the Phylum Arthropoda." },
    ]
  }
};

export default function BiologyKingdom() {
  const [gameState, setGameState] = useState('onboarding'); 
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [currentOrg, setCurrentOrg] = useState(null);
  const [cardTimeLeft, setCardTimeLeft] = useState(100); 
  const [sessionTimeLeft, setSessionTimeLeft] = useState(180); 
  const [feedback, setFeedback] = useState(null);
  const [highScore, setHighScore] = useState(0);
  const [shake, setShake] = useState(false);

  const cardTimerRef = useRef(null);
  const sessionTimerRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('classification_high_score');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  const spawnOrganism = useCallback((lvl) => {
    const pool = LEVELS[lvl].organisms;
    const randomOrg = pool[Math.floor(Math.random() * pool.length)];
    setCurrentOrg(randomOrg);
    setCardTimeLeft(100);
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      sessionTimerRef.current = setInterval(() => {
        setSessionTimeLeft((prev) => {
          if (prev <= 1) { endGame(); return 0; }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(sessionTimerRef.current);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing' && !feedback) {
      cardTimerRef.current = setInterval(() => {
        setCardTimeLeft((prev) => {
          const decay = streak >= 10 ? 1 : (streak >= 5 ? 2 : 3.5);
          if (prev <= 0) { handleAnswer(null); return 0; }
          return prev - decay;
        });
      }, 100);
    }
    return () => clearInterval(cardTimerRef.current);
  }, [gameState, feedback, streak]);

  const handleAnswer = (choice) => {
    if (feedback || gameState !== 'playing') return;
    const isCorrect = choice === currentOrg.answer;
    if (isCorrect) {
      setScore(s => s + 10);
      setStreak(st => st + 1);
      setFeedback({ type: 'correct', msg: `Verified: ${currentOrg.info}` });
    } else {
      setScore(s => Math.max(0, s - 5));
      setStreak(0);
      setShake(true);
      setFeedback({ type: 'wrong', msg: choice === null ? "Timeout" : `Error: ${currentOrg.info}` });
      setTimeout(() => setShake(false), 500);
    }
    setTimeout(() => { setFeedback(null); spawnOrganism(level); }, 1400);
  };

  const endGame = () => {
    setGameState('gameover');
    setFeedback(null);
    if (score > highScore) {
      localStorage.setItem('classification_high_score', score.toString());
      setHighScore(score);
    }
  };

  const startSession = (selectedLevel) => {
    setLevel(selectedLevel);
    setScore(0); setStreak(0); setSessionTimeLeft(180);
    setGameState('playing');
    spawnOrganism(selectedLevel);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- Render Wrapper to Center Content ---
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-4 font-sans antialiased text-slate-900">
      <Sidebar />
        <UniversalSearch />
        <AIChatBox />
      {/* Onboarding UI */}
      {gameState === 'onboarding' && (
        <div className="flex flex-col w-full max-w-2xl bg-slate-50 rounded-[2rem] p-6 shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-500">
          <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-4">
            <div className="p-3 bg-green-600 rounded-2xl">
              <Fingerprint className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">Biology Kingdom</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="md:col-span-2 bg-white p-4 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-black text-green-600 uppercase mb-3 flex items-center gap-2">
                <Info className="w-3 h-3" /> Mission Briefing
              </h3>
              <div className="grid grid-cols-1 gap-y-2 text-[13px] text-slate-600">
                <div className="flex gap-2 leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                  <span>Classify organisms correctly before the card timer depletes.</span>
                </div>
                <div className="flex gap-2 leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                  <span>Points are deducted for incorrect taxonomy.</span>
                </div>
              </div>
            </div>
            <div className="bg-green-600 p-4 rounded-2xl flex flex-col justify-center items-center text-white shadow-lg shadow-green-100">
              <History className="w-5 h-5 opacity-60 mb-1" />
              <span className="text-[10px] font-black uppercase tracking-tighter">High Score</span>
              <span className="text-3xl font-black">{highScore}</span>
            </div>
          </div>

          <div className="space-y-2">
            {Object.entries(LEVELS).map(([key, data]) => (
              <button
                key={key}
                onClick={() => startSession(parseInt(key))}
                className="group w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-green-600 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-green-100 group-hover:text-green-600 transition-colors">
                    0{key}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{data.title}</p>
                    <p className="text-[11px] font-medium text-slate-400">{data.categories.join(' / ')}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-green-600 transition-all" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Game Over UI */}
      {gameState === 'gameover' && (
        <div className="flex flex-col items-center justify-center w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl text-center border border-slate-100 animate-in slide-in-from-bottom-10 duration-500">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <Trophy className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">Session Results</h2>
          <div className="grid grid-cols-2 w-full gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Score</p>
              <p className="text-4xl font-black text-green-600">{score}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Best</p>
              <p className="text-4xl font-black text-slate-300">{highScore}</p>
            </div>
          </div>
          <button 
            onClick={() => setGameState('onboarding')}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-200"
          >
            <RotateCcw className="w-4 h-4" /> Return to Menu
          </button>
        </div>
      )}

      {/* Playing UI */}
      {gameState === 'playing' && (
        <div className={`relative w-full max-w-xl p-6 md:p-8 bg-white rounded-[2.5rem] shadow-2xl transition-all duration-500 overflow-hidden ${streak >= 10 ? 'ring-8 ring-green-500 ring-opacity-10' : 'border border-slate-200'}`}>
          
          <div className="flex justify-between items-center mb-6">
            <button 
              onClick={() => setGameState('onboarding')}
              className="p-2 hover:bg-rose-50 rounded-xl text-slate-300 hover:text-rose-500 transition-all"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Clock</span>
                <div className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1 rounded-lg text-sm font-mono tracking-tighter">
                  <Clock className="w-3.5 h-3.5 text-green-400" />
                  {formatTime(sessionTimeLeft)}
                </div>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${streak >= 5 ? 'bg-orange-500 text-white animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                <Flame className="w-4 h-4" />
                <span className="text-sm font-black tracking-tighter">{streak}</span>
              </div>
            </div>
          </div>

          <div className={`relative h-64 rounded-[2rem] flex flex-col items-center justify-center p-8 border-2 transition-all ${shake ? 'animate-shake' : ''} ${feedback ? 'bg-slate-50 border-slate-100' : 'bg-white border-green-50 shadow-inner'}`}>
            {!feedback ? (
              <>
                <div className="absolute top-6 left-6 flex items-center gap-2">
                   <Zap className="w-3 h-3 text-green-600 fill-current" />
                   <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Level 0{level}</span>
                </div>
                <h2 className="text-5xl font-black text-slate-800 tracking-tighter mb-2">{currentOrg?.name}</h2>
                <p className="text-[10px] font-bold text-green-400 uppercase tracking-[0.3em]">Classification Pending</p>
                <div className="absolute bottom-0 left-0 h-1.5 bg-green-600 transition-all duration-100" style={{ width: `${cardTimeLeft}%` }} />
              </>
            ) : (
              <div className="text-center animate-in zoom-in duration-300">
                <div className="mb-4 flex justify-center">
                  {feedback.type === 'correct' ? <CheckCircle2 className="w-12 h-12 text-emerald-500" /> : <XCircle className="w-12 h-12 text-rose-500" />}
                </div>
                <p className={`text-sm font-bold max-w-xs ${feedback.type === 'correct' ? 'text-emerald-700' : 'text-rose-700'}`}>{feedback.msg}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            {LEVELS[level].categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleAnswer(cat)}
                disabled={!!feedback}
                className="py-6 rounded-2xl text-xl font-black transition-all bg-white border-2 border-slate-100 text-slate-700 hover:border-green-600 hover:text-green-600 active:scale-95 disabled:opacity-20 shadow-sm"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both; }
      `}} />
    </div>
  );
}