import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, Star, Trophy, Award, Clock, Check, X, ChevronRight } from "lucide-react";
import Confetti from "react-confetti";
import { Sidebar } from "../components/ui/sidebar";
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

// Expanded Categories & Questions
const categories = [
  { name: "Constitution", color: "#065f46" }, // Emerald 800
  { name: "Flag", color: "#059669" },         // Emerald 600
  { name: "Heroes", color: "#10b981" },       // Emerald 500
  { name: "Geography", color: "#34d399" },    // Emerald 400
  { name: "Government", color: "#6ee7b7" },   // Emerald 300
  { name: "History", color: "#a7f3d0" },      // Emerald 200
];

const questionsBank = {
  Constitution: [
    { question: "What year was Nigeria's current constitution adopted?", options: ["1990", "1999", "1983", "2003"], answer: "1999" },
    { question: "Which document is the supreme law of Nigeria?", options: ["Criminal Code", "Constitution", "Customary Law", "Civil Code"], answer: "Constitution" },
    { question: "How many branches of government does the Constitution recognize?", options: ["2", "3", "4", "5"], answer: "3" }
  ],
  Flag: [
    { question: "What colors are on the Nigerian flag?", options: ["Green & White", "Green & Red", "Blue & White", "Green & Yellow"], answer: "Green & White" },
    { question: "Who designed the Nigerian national flag?", options: ["Taiwo Akinkunmi", "Ben Enwonwu", "Herbert Macaulay", "Nnamdi Azikiwe"], answer: "Taiwo Akinkunmi" },
    { question: "What does the white color on the flag represent?", options: ["Agriculture", "Peace", "Wealth", "Strength"], answer: "Peace" }
  ],
  Heroes: [
    { question: "Who is considered the father of modern Nigeria?", options: ["Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "Jaja of Opobo"], answer: "Nnamdi Azikiwe" },
    { question: "Whose face is on the 1000 Naira note?", options: ["Alvan Ikoku", "Murtala Muhammed", "Aliyu Mai-Bornu & Clement Isong", "Herbert Macaulay"], answer: "Aliyu Mai-Bornu & Clement Isong" },
    { question: "Who was Nigeria's first Prime Minister?", options: ["Tafawa Balewa", "Obafemi Awolowo", "Ahmadu Bello", "Nnamdi Azikiwe"], answer: "Tafawa Balewa" }
  ],
  Geography: [
    { question: "Which is the longest river in Nigeria?", options: ["River Benue", "River Niger", "River Kaduna", "River Ogun"], answer: "River Niger" },
    { question: "What is the capital city of Nigeria?", options: ["Lagos", "Kano", "Abuja", "Ibadan"], answer: "Abuja" },
    { question: "Nigeria is located in which part of Africa?", options: ["North", "East", "Central", "West"], answer: "West" }
  ],
  Government: [
    { question: "How many local government areas are in Nigeria?", options: ["774", "360", "500", "800"], answer: "774" },
    { question: "Who is the head of the Executive branch in a State?", options: ["Senator", "Governor", "Mayor", "Speaker"], answer: "Governor" },
    { question: "What is the minimum age to vote in Nigeria?", options: ["16", "18", "21", "25"], answer: "18" }
  ],
  History: [
    { question: "In what year did Nigeria become a Republic?", options: ["1960", "1963", "1970", "1999"], answer: "1963" },
    { question: "Which empire existed in Northern Nigeria before colonial rule?", options: ["Oyo Empire", "Benin Empire", "Sokoto Caliphate", "Igbo-Ukwu"], answer: "Sokoto Caliphate" },
    { question: "When did Nigeria gain independence?", options: ["Oct 1, 1960", "Oct 1, 1963", "May 29, 1999", "Jan 1, 1914"], answer: "Oct 1, 1960" }
  ]
};

const CivicSpin = () => {
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [helpOpen, setHelpOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [resultData, setResultData] = useState(null); // Stores the answered question result
  const [score, setScore] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180); // 3 Minutes in seconds
  const [gameOver, setGameOver] = useState(false);

  const wheelRef = useRef(null);

  // Timer Logic
  useEffect(() => {
    if (!isOnboarding && !gameOver && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setGameOver(true);
    }
  }, [isOnboarding, gameOver, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const spinWheel = () => {
    if (spinning || currentQuestion || resultData || gameOver) return;

    setSpinning(true);
    const extraDegrees = Math.floor(Math.random() * 360);
    const newRotation = rotation + 1440 + extraDegrees; // 4 spins min
    setRotation(newRotation);

    wheelRef.current.style.transition = "transform 4s cubic-bezier(0.15, 0, 0.15, 1)";
    wheelRef.current.style.transform = `rotate(${newRotation}deg)`;

    setTimeout(() => {
      const segmentSize = 360 / categories.length;
      const normalizedAngle = (360 - (newRotation % 360)) % 360;
      const index = Math.floor(normalizedAngle / segmentSize);
      const categoryName = categories[index].name;
      
      const catQuestions = questionsBank[categoryName];
      const randomQ = catQuestions[Math.floor(Math.random() * catQuestions.length)];
      
      setCurrentQuestion(randomQ);
      setSpinning(false);
    }, 4000);
  };

  const handleAnswer = (option) => {
    const isCorrect = option === currentQuestion.answer;
    if (isCorrect) setScore((prev) => prev + 10);
    else setScore((prev) => Math.max(0, prev - 5));

    setResultData({
      ...currentQuestion,
      userAnswer: option,
      isCorrect: isCorrect
    });
    setCurrentQuestion(null);
  };

  const continueGame = () => {
    setResultData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4 font-sans">
      <Sidebar />
      <UniversalSearch />
      <AIChatBox />
      {gameOver && <Confetti numberOfPieces={score > 50 ? 400 : 0} recycle={false} />}

      {/* Onboarding Overlay */}
      {isOnboarding && (
        <div className="fixed inset-0 bg-emerald-950/35 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-10 max-w-md w-full text-center shadow-2xl">
            <Award className="w-20 h-20 text-emerald-600 mx-auto mb-6" />
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">CIVIC SPIN</h1>
            <div className="space-y-3 text-slate-600 mb-10 text-lg">
              <p>Welcome to the National Knowledge Challenge.</p>
              <p>You have 3 minutes to score as high as possible.</p>
            </div>
            <button
              onClick={() => setIsOnboarding(false)}
              className="w-full py-5 bg-emerald-600 text-white rounded-xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              Begin Session
            </button>
          </div>
        </div>
      )}

      {/* Game Header */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-12">
        <div className="flex gap-4">
          <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="font-bold text-2xl">{score}</span>
          </div>
          <div className={`px-5 py-3 rounded-xl shadow-sm border flex items-center gap-3 transition-colors ${timeLeft < 30 ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-slate-200'}`}>
            <Clock className="w-5 h-5" />
            <span className="font-mono font-bold text-2xl">{formatTime(timeLeft)}</span>
          </div>
        </div>
        <button onClick={() => setHelpOpen(true)} className="p-3 bg-white rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors">
          <HelpCircle className="w-6 h-6 text-slate-400" />
        </button>
      </div>

      {/* Main Play Area */}
      <div className="relative flex flex-col items-center w-full max-w-md">
        
        {!resultData && !gameOver && (
            <>
            <div className="absolute -top-6 z-20 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[35px] border-t-emerald-900 drop-shadow-md"></div>
            <div
                ref={wheelRef}
                className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full border-[12px] border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden transition-transform"
                style={{
                background: `conic-gradient(from 0deg, ${categories
                    .map((c, i) => `${c.color} ${i * (360 / categories.length)}deg ${(i + 1) * (360 / categories.length)}deg`)
                    .join(", ")})`,
                }}
            >
                {categories.map((cat, i) => (
                <div
                    key={cat.name}
                    className="absolute inset-0 flex items-start justify-center pt-12"
                    style={{ transform: `rotate(${i * (360/categories.length) + (360/categories.length/2)}deg)` }}
                >
                    <span className="text-white font-bold uppercase text-[10px] tracking-widest vertical-text" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
                    {cat.name}
                    </span>
                </div>
                ))}
                <div className="absolute inset-0 m-auto w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center z-10">
                <Star className={`w-8 h-8 text-emerald-600 ${spinning ? "animate-spin" : ""}`} />
                </div>
            </div>

            <button
                onClick={spinWheel}
                disabled={spinning || !!currentQuestion || !!resultData}
                className={`mt-12 px-16 py-5 rounded-2xl font-black text-2xl tracking-widest shadow-xl transition-all ${
                spinning || currentQuestion
                    ? "bg-slate-200 text-slate-400 scale-95"
                    : "bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95"
                }`}
            >
                {spinning ? "SPINNING" : "SPIN WHEEL"}
            </button>
            </>
        )}

        {/* Result Card (Main Page Display) */}
        {resultData && !gameOver && (
          <div className="w-full bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-300">
             <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${resultData.isCorrect ? 'bg-emerald-100' : 'bg-red-100'}`}>
                {resultData.isCorrect ? <Check className="w-10 h-10 text-emerald-600" /> : <X className="w-10 h-10 text-red-600" />}
             </div>
             <h2 className="text-center text-2xl font-black mb-2">{resultData.isCorrect ? "Correct Response" : "Incorrect Response"}</h2>
             <p className="text-center text-slate-500 mb-8">{resultData.question}</p>
             
             <div className="space-y-3 mb-8">
                <div className="p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 flex justify-between items-center">
                    <span className="font-bold text-emerald-900">{resultData.answer}</span>
                    <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-200 px-2 py-1 rounded">Correct Answer</span>
                </div>
                {!resultData.isCorrect && (
                   <div className="p-4 rounded-xl border-2 border-red-200 bg-red-50 flex justify-between items-center">
                        <span className="font-bold text-red-900">{resultData.userAnswer}</span>
                        <span className="text-[10px] font-black uppercase text-red-600 bg-red-200 px-2 py-1 rounded">Your Choice</span>
                   </div>
                )}
             </div>

             <button 
                onClick={continueGame}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
             >
                Continue to Wheel <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        )}

        {/* Game Over Screen */}
        {gameOver && (
            <div className="w-full bg-white rounded-3xl p-10 shadow-2xl text-center border-4 border-emerald-100">
                <h2 className="text-3xl font-black mb-2">Session Complete</h2>
                <p className="text-slate-500 mb-8">Final Knowledge Score</p>
                <div className="text-7xl font-black text-emerald-600 mb-10">{score}</div>
                <button 
                    onClick={() => window.location.reload()}
                    className="w-full py-5 bg-emerald-600 text-white rounded-xl font-bold text-xl shadow-lg"
                >
                    Restart Challenge
                </button>
            </div>
        )}
      </div>

      {/* MCQ Modal (Pop-up) */}
      {currentQuestion && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl border border-white/20 overflow-hidden relative">
            <div className="h-1 w-full bg-slate-100 absolute top-0 left-0">
                <div className="h-full bg-emerald-500 animate-[shimmer_2s_infinite]" style={{ width: '30%' }}></div>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-8 leading-tight">{currentQuestion.question}</h2>
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="w-full p-5 rounded-2xl text-left font-bold border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all active:scale-95 text-slate-700"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white p-10 rounded-3xl w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-black mb-6 border-b pb-4">Operational Guidelines</h2>
            <div className="space-y-4 text-slate-600 text-lg">
              <div className="flex gap-4">
                <span className="font-black text-emerald-600">01</span>
                <p>Spin the wheel to initiate a category selection.</p>
              </div>
              <div className="flex gap-4">
                <span className="font-black text-emerald-600">02</span>
                <p>Answer the prompt within the 3-minute mission window.</p>
              </div>
              <div className="flex gap-4">
                <span className="font-black text-emerald-600">03</span>
                <p>Correct responses award +10 points. Errors deduct 5 points.</p>
              </div>
            </div>
            <button
              onClick={() => setHelpOpen(false)}
              className="mt-10 w-full py-4 bg-slate-100 text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          transform: rotate(180deg);
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

export default CivicSpin;