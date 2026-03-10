import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Beaker, RefreshCw, Zap, Award, Info, AlertCircle, X, HelpCircle, Timer, Play, ChevronRight, FlaskConical, LogOut } from 'lucide-react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

/**
 * COMPOUND CONNECTOR – LITE V2.1
 * Added: Mid-game Restart/Quit functionality
 */

// --- Game Data & Recipes ---
const RECIPES = {
  H2O: { formula: ["H", "H", "O"], name: "Water", info: "The universal solvent." },
  NaCl: { formula: ["Na", "Cl"], name: "Salt", info: "Common table salt." },
  CO2: { formula: ["C", "O", "O"], name: "Carbon Dioxide", info: "Plants love this." },
  O2: { formula: ["O", "O"], name: "Oxygen Gas", info: "Life-sustaining gas." },
  CH4: { formula: ["C", "H", "H", "H", "H"], name: "Methane", info: "Natural gas." },
  NH3: { formula: ["N", "H", "H", "H"], name: "Ammonia", info: "Used in cleaners." },
  HCl: { formula: ["H", "Cl"], name: "Hydrochloric Acid", info: "Stomach acid." },
  NaOH: { formula: ["Na", "O", "H"], name: "Sodium Hydroxide", info: "Lye/Strong base." },
  H2SO4: { formula: ["H", "H", "S", "O", "O", "O", "O"], name: "Sulfuric Acid", info: "Industrial acid." },
  C6H12O6: { formula: ["C", "C", "C", "C", "C", "C", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "H", "O", "O", "O", "O", "O", "O"], name: "Glucose", info: "Simple sugar/energy source." }
};

const DIFFICULTY_LEVELS = [
  { 
    id: "Novice", 
    recipes: ['H2O', 'NaCl', 'O2'], 
    elements: ['H', 'O', 'Na', 'Cl'], 
    desc: "Basic 2-3 atom molecules.",
    color: "bg-green-500"
  },
  { 
    id: "Researcher", 
    recipes: ['H2O', 'NaCl', 'CO2', 'CH4', 'HCl', 'NH3'], 
    elements: ['H', 'O', 'C', 'Na', 'Cl', 'N'], 
    desc: "Complex organic and acid chains.",
    color: "bg-indigo-500"
  },
  { 
    id: "Master", 
    recipes: Object.keys(RECIPES), 
    elements: ['H', 'O', 'C', 'Na', 'Cl', 'N', 'S'], 
    desc: "The big ones: Sulfuric Acid and Sugar.",
    color: "bg-purple-600"
  }
];

const GRID_SIZE = 6;
const INITIAL_TIME = 180; 

const CompoundConnector = () => {
  const [gameState, setGameState] = useState('onboarding'); 
  const [difficulty, setDifficulty] = useState(DIFFICULTY_LEVELS[0]);
  const [grid, setGrid] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [message, setMessage] = useState({ text: "Connect adjacent atoms!", type: "info" });
  const [isShaking, setIsShaking] = useState(false);
  const [showHandbook, setShowHandbook] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setGameState('gameover');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const generateGrid = useCallback((elements) => {
    const newGrid = Array.from({ length: GRID_SIZE * GRID_SIZE }, () => ({
      element: elements[Math.floor(Math.random() * elements.length)],
      id: Math.random().toString(36).substr(2, 9)
    }));
    setGrid(newGrid);
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(INITIAL_TIME);
    generateGrid(difficulty.elements);
    setGameState('playing');
    setShowQuitConfirm(false);
    setMessage({ text: "Begin Research!", type: "info" });
  };

  const handleQuit = () => {
    setGameState('onboarding');
    setShowQuitConfirm(false);
    setSelectedIndices([]);
  };

  const isAdjacent = (idx1, idx2) => {
    const r1 = Math.floor(idx1 / GRID_SIZE), c1 = idx1 % GRID_SIZE;
    const r2 = Math.floor(idx2 / GRID_SIZE), c2 = idx2 % GRID_SIZE;
    return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
  };

  const handleTileClick = (index) => {
    if (selectedIndices.includes(index)) {
      setSelectedIndices(selectedIndices.filter(i => i !== index));
      return;
    }
    if (selectedIndices.length > 0) {
      const last = selectedIndices[selectedIndices.length - 1];
      if (!isAdjacent(last, index)) {
        setMessage({ text: "Atoms must be adjacent!", type: "error" });
        return;
      }
    }
    setSelectedIndices([...selectedIndices, index]);
  };

  const checkBond = () => {
    const selectedElements = selectedIndices.map(i => grid[i].element).sort();
    let foundKey = null;

    for (const key of difficulty.recipes) {
      const recipeElements = [...RECIPES[key].formula].sort();
      if (JSON.stringify(selectedElements) === JSON.stringify(recipeElements)) {
        foundKey = key;
        break;
      }
    }

    if (foundKey) {
      const compound = RECIPES[foundKey];
      const points = 10 + (selectedIndices.length * 2);
      setScore(s => s + points);
      setMessage({ text: `Created ${compound.name}! +${points} pts`, type: "success" });

      const newGrid = [...grid];
      selectedIndices.forEach(idx => {
        newGrid[idx] = {
          element: difficulty.elements[Math.floor(Math.random() * difficulty.elements.length)],
          id: Math.random().toString(36).substr(2, 9)
        };
      });
      setGrid(newGrid);
      setSelectedIndices([]);
    } else {
      setScore(s => Math.max(0, s - 5));
      setIsShaking(true);
      setMessage({ text: "Invalid Bond! -5 pts", type: "error" });
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (gameState === 'onboarding') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 text-slate-800">
        <Sidebar />
        <UniversalSearch />
        <AIChatBox />

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-indigo-600 p-4 rounded-2xl text-white shadow-lg mb-4">
              <FlaskConical size={48} />
            </div>
            <h1 className="text-3xl font-black text-center text-slate-900 leading-tight">Compound Connector</h1>
            <p className="text-slate-500 font-medium italic">High-Speed Chemistry Lab</p>
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="text-xs uppercase tracking-widest font-black text-slate-400">Select Difficulty</h2>
            {DIFFICULTY_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setDifficulty(lvl)}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                  difficulty.id === lvl.id ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${lvl.color}`}></span>
                    <span className="font-bold text-slate-800">{lvl.id}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{lvl.desc}</p>
                </div>
                {difficulty.id === lvl.id && <ChevronRight className="text-indigo-600" />}
              </button>
            ))}
          </div>

          <button onClick={startGame} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95">
            <Play size={20} fill="currentColor" /> START RESEARCH
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4 font-sans text-slate-800">
        <Sidebar/>
        <UniversalSearch />
        <AIChatBox />
      {/* Game HUD */}
      <div className="w-full max-w-md mb-4 bg-white rounded-2xl shadow-sm p-4 border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-black flex items-center gap-2 text-indigo-600 uppercase tracking-tighter">
            <Beaker size={20} /> Connector
          </h1>
          <button 
            onClick={() => setShowQuitConfirm(true)}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-400 hover:text-red-500 transition-colors"
          >
            <LogOut size={14} /> Quit Research
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Award size={14} /> <span className="text-[10px] font-black uppercase">Score</span>
            </div>
            <div className="text-2xl font-black text-slate-800 tracking-tighter">{score}</div>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Timer size={14} /> <span className="text-[10px] font-black uppercase">Time</span>
            </div>
            <div className={`text-2xl font-black tracking-tighter ${timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Area */}
      <div className={`relative bg-slate-300 p-2 rounded-2xl shadow-inner mb-4 transition-transform ${isShaking ? 'animate-shake' : ''}`}>
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {grid.map((tile, idx) => (
            <button
              key={tile.id}
              onClick={() => handleTileClick(idx)}
              className={`
                w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl text-white font-black text-lg
                transition-all duration-200 transform active:scale-90
                ${difficulty.elements.includes(tile.element) ? {
                  H: 'bg-blue-400', O: 'bg-red-500', C: 'bg-zinc-700', Na: 'bg-violet-500', Cl: 'bg-emerald-500', N: 'bg-indigo-400', S: 'bg-amber-500'
                }[tile.element] : 'bg-slate-400'}
                ${selectedIndices.includes(idx) ? 'ring-4 ring-yellow-400 scale-110 z-10 shadow-lg' : 'hover:brightness-110'}
              `}
            >
              {tile.element}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Bar */}
      <div className={`w-full max-w-md p-3 rounded-xl mb-4 border flex items-center gap-2 font-bold text-xs ${
        message.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' :
        message.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-slate-200 text-slate-500'
      }`}>
        {message.type === 'success' ? <Zap size={16} /> : <Info size={16} />}
        {message.text}
      </div>

      {/* Footer Controls */}
      <div className="w-full max-w-md grid grid-cols-3 gap-2">
        <button onClick={() => setSelectedIndices([])} className="flex flex-col items-center py-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors">
          <RefreshCw size={18} /> <span className="text-[10px] font-bold mt-1 uppercase">Clear</span>
        </button>
        <button onClick={checkBond} disabled={selectedIndices.length < 2} className="col-span-1 flex flex-col items-center py-2 bg-indigo-600 text-white rounded-xl shadow-lg disabled:opacity-50 hover:bg-indigo-700 active:scale-95 transition-all">
          <Zap size={18} /> <span className="text-[10px] font-bold mt-1 uppercase">Bond</span>
        </button>
        <button onClick={() => setShowHandbook(true)} className="flex flex-col items-center py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 hover:bg-amber-100 transition-colors">
          <HelpCircle size={18} /> <span className="text-[10px] font-bold mt-1 uppercase">Handbook</span>
        </button>
      </div>

      {/* Molecular Visualization Guide */}
      <div className="mt-6 flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-help">
        
        
      </div>

      {/* Handbook Modal */}
      {showHandbook && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 bg-indigo-50 flex justify-between items-center border-b">
              <h2 className="text-xl font-black text-indigo-900">Lab Handbook</h2>
              <button onClick={() => setShowHandbook(false)} className="bg-white p-1 rounded-full shadow-sm hover:text-red-500"><X /></button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <h3 className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-4">Target Compounds</h3>
              <div className="space-y-3">
                {difficulty.recipes.map(r => (
                  <div key={r} className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{RECIPES[r].name}</p>
                      <p className="text-[10px] text-slate-400 font-medium italic">{RECIPES[r].info}</p>
                    </div>
                    <div className="flex gap-1">
                      {RECIPES[r].formula.map((el, i) => (
                        <span key={i} className="bg-white px-1.5 py-0.5 rounded text-[10px] font-bold border border-slate-200">{el}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quit Confirmation */}
      {showQuitConfirm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-xs text-center shadow-2xl">
            <AlertCircle className="mx-auto text-red-500 mb-4" size={40} />
            <h3 className="text-lg font-black text-slate-800 mb-2">Cancel Experiment?</h3>
            <p className="text-sm text-slate-500 mb-6">Current progress and score will be lost.</p>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setShowQuitConfirm(false)} className="py-3 bg-slate-100 rounded-xl font-bold text-slate-600 hover:bg-slate-200">Resume</button>
              <button onClick={handleQuit} className="py-3 bg-red-500 rounded-xl font-bold text-white hover:bg-red-600 shadow-lg shadow-red-100">Quit</button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameState === 'gameover' && (
        <div className="fixed inset-0 bg-indigo-900/25 backdrop-blur-md flex items-center justify-center z-[200] p-6 text-center">
          <div className="bg-white rounded-[40px] p-8 max-w-sm w-full shadow-2xl">
            <Award className="mx-auto text-yellow-500 mb-4" size={64} />
            <h2 className="text-3xl font-black text-slate-900 mb-2">Research Ended</h2>
            <div className="text-6xl font-black text-indigo-600 my-6">{score}</div>
            <div className="space-y-3">
              <button onClick={startGame} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg">TRY AGAIN</button>
              <button onClick={() => setGameState('onboarding')} className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-black text-lg">MAIN MENU</button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        .animate-shake { animation: shake 0.15s ease-in-out 0s 2; }
      `}} />
    </div>
  );
};

export default CompoundConnector;