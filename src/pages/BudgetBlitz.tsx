import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Utensils,
  Watch,
  Coffee,
  RefreshCw,
  Timer,
  Zap,
  Info,
  Play,
  TrendingUp,
  AlertCircle,
  GraduationCap,
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import { Sidebar } from "@/components/ui/sidebar";
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const GAME_WIDTH = 480;
const GAME_HEIGHT = 640;
const PLAYER_WIDTH = 100;

const LEVELS = [
  { name: "Foundation", budget: 1000, speedMultiplier: 0.8, spawnRate: 1500, costOfLiving: 0.1 },
  { name: "Intermediate", budget: 1500, speedMultiplier: 1.0, spawnRate: 1200, costOfLiving: 0.2 },
  { name: "Advanced", budget: 2000, speedMultiplier: 1.3, spawnRate: 1000, costOfLiving: 0.3 },
  { name: "Professional", budget: 2500, speedMultiplier: 1.6, spawnRate: 800, costOfLiving: 0.5 },
];

const ECONOMIC_INSIGHTS = [
  "Opportunity Cost is the value of the next best alternative foregone.",
  "Inflation reduces the purchasing power of your money over time.",
  "Assets put money in your pocket; Liabilities take money out.",
  "A Scale of Preference helps you rank needs over wants.",
  "Emergency funds act as a financial buffer against unexpected shocks."
];

const ITEMS = [
  {
    name: "Tuition Fees",
    type: "asset",
    value: 50,
    icon: GraduationCap,
    description: "Educational investment. Increases score multiplier.",
    color: "text-blue-600"
  },
  {
    name: "Nutritious Diet",
    type: "asset",
    value: 30,
    icon: Utensils,
    description: "Health is wealth. Sustains your productivity.",
    color: "text-emerald-600"
  },
  {
    name: "Technical Book",
    type: "asset",
    value: 20,
    icon: BookOpen,
    description: "Skill acquisition. Increases base score.",
    color: "text-indigo-600"
  },
  {
    name: "Impulse Gadget",
    type: "liability",
    value: -200,
    icon: Watch,
    description: "Depreciating asset. Significant budget drain.",
    color: "text-rose-500"
  },
  {
    name: "Luxury Treat",
    type: "liability",
    value: -100,
    icon: Coffee,
    description: "Non-essential expense. Lowers financial liquidity.",
    color: "text-orange-500"
  },
];

export default function BudgetBlitz() {
  const [screen, setScreen] = useState("onboarding");
  const [showHelp, setShowHelp] = useState(false);
  const [levelIndex, setLevelIndex] = useState(1);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [budget, setBudget] = useState(LEVELS[1].budget);
  const [playerX, setPlayerX] = useState(GAME_WIDTH / 2 - PLAYER_WIDTH / 2);
  const [gameOver, setGameOver] = useState(false);
  const [insight, setInsight] = useState("");
  
  const requestRef = useRef();
  const gameAreaRef = useRef(null);
  const mouse = useRef({ x: null, active: false });

  const level = LEVELS[levelIndex];

  // Game Logic: Spawn items
  useEffect(() => {
    if (screen !== "game" || gameOver) return;
    const interval = setInterval(() => {
      const newItem = {
        ...ITEMS[Math.floor(Math.random() * ITEMS.length)],
        id: Math.random().toString(36).substring(2),
        x: Math.random() * (GAME_WIDTH - 40),
        y: -50,
        speed: (3 + Math.random() * 2) * level.speedMultiplier,
      };
      setItems((prev) => [...prev, newItem]);
    }, level.spawnRate);
    return () => clearInterval(interval);
  }, [screen, gameOver, level]);

  // Game Logic: Inflation / Cost of Living
  useEffect(() => {
    if (screen !== "game" || gameOver) return;
    const inflation = setInterval(() => {
      setBudget(prev => {
        const next = prev - level.costOfLiving;
        if (next <= 0) {
          setGameOver(true);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(inflation);
  }, [screen, gameOver, level]);

  const updateGame = () => {
    if (gameOver || screen !== "game") return;

    if (mouse.current.active) {
      setPlayerX((prev) => {
        const target = mouse.current.x - PLAYER_WIDTH / 2;
        const diff = target - prev;
        return Math.max(0, Math.min(prev + diff * 0.15, GAME_WIDTH - PLAYER_WIDTH));
      });
    }

    setItems((prevItems) =>
      prevItems
        .map((item) => ({ ...item, y: item.y + item.speed }))
        .filter((item) => {
          const caught = 
            item.y > GAME_HEIGHT - 80 &&
            item.x < playerX + PLAYER_WIDTH &&
            item.x + 40 > playerX;

          if (caught) {
            if (item.type === "asset") {
              setScore((s) => s + Math.floor(item.value * multiplier));
              if (item.name === "Tuition Fees") setMultiplier(m => m + 0.1);
            } else {
              setBudget((b) => Math.max(0, b + item.value));
              setInsight(ECONOMIC_INSIGHTS[Math.floor(Math.random() * ECONOMIC_INSIGHTS.length)]);
              setTimeout(() => setInsight(""), 3000);
              if (budget + item.value <= 0) setGameOver(true);
            }
            return false;
          }
          return item.y < GAME_HEIGHT;
        })
    );
    requestRef.current = requestAnimationFrame(updateGame);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateGame);
    return () => cancelAnimationFrame(requestRef.current);
  }, [playerX, gameOver, screen, multiplier]);

  const handleMouseMove = (e) => {
    const rect = gameAreaRef.current.getBoundingClientRect();
    mouse.current.x = e.clientX - rect.left;
    mouse.current.active = true;
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar />
      <UniversalSearch /> 
      <AIChatBox />
      
      <main className="flex-1 flex flex-col items-center justify-center p-8 overflow-hidden">
        {screen === "onboarding" ? (
          <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-12 shadow-sm text-center">
            <div className="inline-flex p-4 bg-emerald-50 rounded-2xl mb-6">
              <ShieldCheck className="text-emerald-600" size={48} />
            </div>
            <h1 className="text-4xl font-light tracking-tight mb-4">Budget <span className="font-semibold text-emerald-600">Blitz</span></h1>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Master the art of financial decision-making. Balance your budget, invest in assets, 
              and navigate the rising cost of living.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl text-left border border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Strategy</span>
                <p className="text-sm font-medium mt-1">Invest in Tuition for Score Multipliers.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl text-left border border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Risk</span>
                <p className="text-sm font-medium mt-1">Avoid Liabilities to protect your Budget.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setScreen("game")}
                className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                Initiate Session <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => setShowHelp(true)}
                className="px-8 border border-slate-200 py-4 rounded-2xl font-medium hover:bg-slate-50 transition-all"
              >
                Manual
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-8 items-start">
            {/* Game UI Left: Metrics */}
            <div className="w-48 space-y-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-200">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Financial Score</p>
                <p className="text-3xl font-semibold">{score}</p>
                <div className="mt-2 flex items-center gap-1 text-emerald-600 text-xs font-bold">
                  <TrendingUp size={14} /> x{multiplier.toFixed(1)}
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-3xl border border-slate-200">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Available Budget</p>
                <p className={`text-2xl font-semibold ${budget < 300 ? 'text-rose-600' : 'text-slate-900'}`}>
                  ₦{Math.floor(budget)}
                </p>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-300" 
                    style={{ width: `${(budget / level.budget) * 100}%` }}
                  />
                </div>
              </div>

              <select
                value={levelIndex}
                onChange={(e) => {
                  setLevelIndex(Number(e.target.value));
                  setBudget(LEVELS[e.target.value].budget);
                  setScore(0);
                  setItems([]);
                }}
                className="w-full p-4 rounded-2xl border border-slate-200 bg-white text-sm font-medium focus:outline-none"
              >
                {LEVELS.map((lvl, i) => <option key={i} value={i}>{lvl.name}</option>)}
              </select>
            </div>

            {/* Central Game Area */}
            <div className="relative">
              <div
                ref={gameAreaRef}
                onMouseMove={handleMouseMove}
                className="relative bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-xl cursor-none"
                style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
              >
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
                />

                {insight && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4/5 z-20 animate-in fade-in slide-in-from-top-4">
                    <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-start gap-3 shadow-2xl">
                      <AlertCircle className="text-emerald-400 shrink-0" size={20} />
                      <p className="text-xs leading-relaxed font-medium">{insight}</p>
                    </div>
                  </div>
                )}

                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="absolute flex flex-col items-center gap-1 transition-transform"
                      style={{ left: item.x, top: item.y }}
                    >
                      <div className={`p-3 bg-white border border-slate-100 rounded-2xl shadow-sm ${item.color}`}>
                        <Icon size={24} />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-tighter text-slate-400">{item.name}</span>
                    </div>
                  );
                })}

                {/* Player Basket */}
                <div
                  className="absolute bottom-6 h-4 bg-slate-900 rounded-full transition-all duration-75 flex items-center justify-center"
                  style={{ left: playerX, width: PLAYER_WIDTH }}
                >
                  <div className="w-1/2 h-1 bg-white/20 rounded-full" />
                </div>

                {gameOver && (
                  <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center text-white z-50 p-12 text-center">
                    <h2 className="text-4xl font-light mb-2">Session <span className="font-semibold text-rose-500">Terminated</span></h2>
                    <p className="text-slate-400 mb-8 text-sm">Your budget has been depleted by inflation and liabilities.</p>
                    
                    <div className="grid grid-cols-2 gap-8 w-full mb-10">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Final Score</p>
                        <p className="text-3xl font-medium">{score}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Competency</p>
                        <p className="text-3xl font-medium">{Math.floor((score/level.budget)*100)}%</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setGameOver(false);
                        setScore(0);
                        setBudget(level.budget);
                        setItems([]);
                        setMultiplier(1);
                      }}
                      className="w-full bg-white text-slate-900 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
                    >
                      <RefreshCw size={18} /> Re-evaluate Budget
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Game UI Right: Help/Info */}
            <div className="w-64 bg-white border border-slate-200 rounded-3xl p-6 hidden xl:block">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Legend</h3>
              <div className="space-y-6">
                {ITEMS.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`p-2 rounded-lg bg-slate-50 ${item.color}`}>
                      <item.icon size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold">{item.name}</p>
                      <p className="text-[10px] text-slate-500 leading-tight mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}