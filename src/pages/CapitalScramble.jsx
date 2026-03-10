import React, { useState, useEffect } from "react";
import { 
  Globe, 
  MapPin, 
  Clock, 
  Trophy, 
  RotateCcw, 
  Lightbulb, 
  Play, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  ChevronRight
} from "lucide-react";
import { Sidebar } from "../components/ui/sidebar";
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const nigeriaData = [
  { place: "Lagos", capital: "Ikeja" },
  { place: "Kano", capital: "Kano" },
  { place: "Rivers", capital: "Port Harcourt" },
  { place: "Kaduna", capital: "Kaduna" },
  { place: "Oyo", capital: "Ibadan" },
  { place: "Abuja (FCT)", capital: "Abuja" },
  { place: "Enugu", capital: "Enugu" },
  { place: "Borno", capital: "Maiduguri" },
  { place: "Plateau", capital: "Jos" },
  { place: "Katsina", capital: "Katsina" }
];

const africaData = [
  { place: "Ghana", capital: "Accra" },
  { place: "Kenya", capital: "Nairobi" },
  { place: "Egypt", capital: "Cairo" },
  { place: "South Africa", capital: "Pretoria" },
  { place: "Ethiopia", capital: "Addis Ababa" },
  { place: "Morocco", capital: "Rabat" },
  { place: "Senegal", capital: "Dakar" },
  { place: "Uganda", capital: "Kampala" }
];

const worldData = [
  { place: "France", capital: "Paris" },
  { place: "Japan", capital: "Tokyo" },
  { place: "Canada", capital: "Ottawa" },
  { place: "Brazil", capital: "Brasilia" },
  { place: "India", capital: "New Delhi" },
  { place: "Australia", capital: "Canberra" },
  { place: "Germany", capital: "Berlin" },
  { place: "United States", capital: "Washington" }
];

const scrambleWord = (word) =>
  word.split("").sort(() => Math.random() - 0.5).join("").toUpperCase();

export default function CapitalsScramble() {
  const [difficulty, setDifficulty] = useState("");
  const [mode, setMode] = useState("");
  const [timeLimit, setTimeLimit] = useState(60);
  const [timeLeft, setTimeLeft] = useState(0);
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [scrambled, setScrambled] = useState("");
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(20);
  const [status, setStatus] = useState({ type: "", text: "" }); // Replaces message string
  const [showHint, setShowHint] = useState(false);

  const getDataSet = () => {
    if (difficulty === "nigeria") return nigeriaData;
    if (difficulty === "africa") return africaData;
    if (difficulty === "world") return worldData;
    return [];
  };

  const pickRandom = () => {
    const data = getDataSet();
    const random = data[Math.floor(Math.random() * data.length)];
    setCurrentItem(random);
    setScrambled(scrambleWord(random.capital));
    setGuess("");
    setShowHint(false);
  };

  useEffect(() => {
    if (started) pickRandom();
  }, [started]);

  useEffect(() => {
    if (mode === "timer" && started) {
      setTimeLeft(timeLimit);
      const interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [started, mode]);

  const handleSubmit = (e) => {
    if(e) e.preventDefault();
    if (!currentItem || !guess) return;

    if (guess.trim().toLowerCase() === currentItem.capital.toLowerCase()) {
      setScore((prev) => prev + 10);
      setStatus({ type: "success", text: "Correct! +10 Points" });
      setTimeout(() => {
        setStatus({ type: "", text: "" });
        pickRandom();
      }, 1000);
    } else {
      setScore((prev) => {
        const newScore = prev - 5;
        if (newScore <= 0) {
          setGameOver(true);
          return 0;
        }
        return newScore;
      });
      setStatus({ type: "error", text: "Wrong! -5 Points" });
      setTimeout(() => setStatus({ type: "", text: "" }), 1000);
    }
  };

  const resetGame = () => {
    setStarted(false);
    setGameOver(false);
    setScore(20);
    setDifficulty("");
    setMode("");
    setStatus({ type: "", text: "" });
  };

  // UI Components
  const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-slate-100 ${className}`}>
      {children}
    </div>
  );

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-800">
        <Sidebar />
          <UniversalSearch />
          <AIChatBox />
        <Card>
          <div className="flex justify-center mb-6">
            <div className="bg-indigo-100 p-4 rounded-full">
              <Globe className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-center mb-2 tracking-tight">Capital Scramble</h1>
          <p className="text-slate-500 text-center mb-8 text-sm">
            Unscramble the cities. Correct answers earn points, but mistakes cost you. Reach zero and it's over.
          </p>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Region</label>
              <select
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) => setDifficulty(e.target.value)}
                value={difficulty}
              >
                <option value="">Select Difficulty</option>
                <option value="nigeria">Nigeria</option>
                <option value="africa">Africa</option>
                <option value="world">World</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Game Mode</label>
              <select
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) => setMode(e.target.value)}
                value={mode}
              >
                <option value="">Select Mode</option>
                <option value="survival">Survival</option>
                <option value="timer">Time Attack</option>
              </select>
            </div>

            {mode === "timer" && (
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Duration</label>
                <div className="flex gap-2">
                  {[30, 60, 120].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTimeLimit(t)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${timeLimit === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    >
                      {t}s
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              disabled={!difficulty || !mode}
              onClick={() => setStarted(true)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-4 shadow-lg shadow-indigo-200 transition-all"
            >
              <Play className="w-5 h-5 fill-current" /> Start Game
            </button>
          </div>
        </Card>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <Sidebar />
        <Card className="text-center border-none">
          <div className="flex justify-center mb-6">
            <div className="bg-rose-100 p-4 rounded-full">
              <AlertCircle className="w-12 h-12 text-rose-600" />
            </div>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">Game Over</h1>
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 mt-4">
            <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-1">Final Score</p>
            <span className="text-5xl font-black text-indigo-600">{score}</span>
          </div>
          <button
            onClick={resetGame}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
          >
            <RotateCcw className="w-5 h-5" /> Try Again
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-6">
        <Sidebar />
      <div className="w-full max-w-md">
        {/* Header Stats */}
        <div className="flex justify-between items-center mb-6 px-2">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-slate-700">{score}</span>
          </div>
          {mode === "timer" && (
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm border transition-colors ${timeLeft < 10 ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-white border-slate-100 text-slate-700'}`}>
              <Clock className={`w-4 h-4 ${timeLeft < 10 ? 'animate-pulse' : ''}`} />
              <span className="font-bold">{timeLeft}s</span>
            </div>
          )}
        </div>

        <Card>
          <div className="text-center">
            <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-tighter mb-6">
              Unscramble This Capital
            </div>
            
            <div className="text-4xl font-black tracking-[0.2em] text-slate-800 mb-8 font-mono break-all px-4">
              {scrambled}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input
                  autoFocus
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-center text-xl font-bold focus:border-indigo-500 focus:ring-0 outline-none transition-all placeholder:text-slate-300"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="Type answer..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
                >
                  <Lightbulb className="w-4 h-4" /> Hint
                </button>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
                >
                  Submit <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Hint Display */}
            <div className="h-12 mt-4 flex items-center justify-center">
              {showHint && (
                <div className="flex items-center gap-2 text-slate-500 text-sm bg-amber-50 px-4 py-2 rounded-lg border border-amber-100 animate-in fade-in slide-in-from-top-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span>Located in: <strong className="text-slate-700">{currentItem?.place}</strong></span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Feedback Message Overlay */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-xs pointer-events-none">
          {status.text && (
            <div className={`flex items-center justify-center gap-3 p-4 rounded-2xl shadow-2xl animate-in zoom-in fade-in duration-300 ${status.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
              {status.type === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <span className="font-bold">{status.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}