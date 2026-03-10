import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Trophy, 
  Timer, 
  Lightbulb, 
  Zap, 
  User, 
  XCircle, 
  Play, 
  RotateCcw, 
  ChevronRight,
  Target,
  Home
} from 'lucide-react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

/**
 * EquationEscape.jsx
 * A self-contained, high-energy math mini-game.
 * Includes Algebra, Logs, Calculus, and more for SS1-SS3 levels.
 */

const QUESTIONS = {
  easy: [
    { q: "Solve for x: 2x + 4 = 10", o: ["2", "3", "4", "5"], a: "3", e: "2x = 6, so x = 3" },
    { q: "Find 20% of 150", o: ["20", "25", "30", "35"], a: "30", e: "0.2 * 150 = 30" },
    { q: "If A = {1, 2} and B = {2, 3}, find A ∩ B", o: ["{1}", "{2}", "{1, 2, 3}", "Ø"], a: "{2}", e: "Intersection is the shared element: 2" },
    { q: "Simplify: log₁₀100", o: ["1", "2", "3", "10"], a: "2", e: "10 squared is 100" }
  ],
  medium: [
    { q: "Find dy/dx if y = 3x² + 2x", o: ["6x", "6x + 2", "3x + 2", "6x²"], a: "6x + 2", e: "Power rule: 2*3x + 1*2" },
    { q: "Solve: 2^(x+1) = 8", o: ["1", "2", "3", "4"], a: "2", e: "2³=8, so x+1=3, x=2" },
    { q: "In a triangle, sin(30°) is:", o: ["0.5", "0.866", "1", "0"], a: "0.5", e: "Standard trig ratio: 1/2" },
    { q: "Mean of 4, 7, 10?", o: ["6", "7", "8", "21"], a: "7", e: "(4+7+10)/3 = 7" }
  ],
  hard: [
    { q: "Evaluate ∫ (2x + 1) dx", o: ["x² + c", "2x² + x + c", "x² + x + c", "x² + 2 + c"], a: "x² + x + c", e: "Reverse power rule" },
    { q: "If log x + log 5 = log 20, x is:", o: ["2", "4", "15", "100"], a: "4", e: "log(5x) = log 20, so 5x = 20" },
    { q: "Derivative of sin(x):", o: ["cos(x)", "-cos(x)", "tan(x)", "sec(x)"], a: "cos(x)", e: "Standard calculus derivative" },
    { q: "Difference in Longitude between 15°E and 10°W?", o: ["5°", "25°", "150°", "10°"], a: "25°", e: "Opposite hemispheres: 15 + 10 = 25" }
  ]
};

const EquationScape = () => {
  // --- State ---
  const [gamePhase, setGamePhase] = useState('onboarding'); // onboarding, confirmation, playing, gameOver
  const [difficulty, setDifficulty] = useState('easy');
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentQ, setCurrentQ] = useState(null);
  const [isFrozen, setIsFrozen] = useState(false);
  const [feedback, setFeedback] = useState(null); // { isCorrect: bool, msg: string }
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);

  const timerRef = useRef(null);
  const totalSteps = 10; // Questions needed to "Escape"

  // --- Logic: Timer ---
  useEffect(() => {
    if (gamePhase === 'playing' && !showQuitModal && !isFrozen) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGamePhase('gameOver');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gamePhase, showQuitModal, isFrozen]);

  // --- Handlers ---
  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setGamePhase('confirmation');
  };

  const loadQuestion = useCallback((level) => {
    const pool = QUESTIONS[level];
    const q = pool[Math.floor(Math.random() * pool.length)];
    setCurrentQ(q);
    setFeedback(null);
    setHintUsed(false);
  }, []);

  const startGame = () => {
    setScore(0);
    setProgress(0);
    setStreak(0);
    setTimeLeft(60);
    loadQuestion(difficulty);
    setGamePhase('playing');
  };

  const useHint = () => {
    if (hintUsed || timeLeft <= 5) return;
    setHintUsed(true);
    setTimeLeft(prev => prev - 5);
    setFeedback({ isCorrect: true, msg: `Hint: ${currentQ.e.split(',')[0]}` });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleAnswer = (option) => {
    if (isFrozen || feedback) return;

    if (option === currentQ.a) {
      const points = streak >= 3 ? 20 : 10;
      setScore(s => s + points);
      setStreak(st => st + 1);
      setProgress(p => Math.min(100, p + (100 / totalSteps)));
      setFeedback({ isCorrect: true, msg: `Correct! ${currentQ.e}` });
      
      setTimeout(() => {
        if (progress + (100 / totalSteps) >= 100) {
          setGamePhase('gameOver');
        } else {
          loadQuestion(difficulty);
        }
      }, 1500);
    } else {
      setStreak(0);
      setIsFrozen(true);
      setFeedback({ isCorrect: false, msg: `Incorrect! Freezing for 2s...` });
      setTimeout(() => {
        setIsFrozen(false);
        setFeedback(null);
        loadQuestion(difficulty);
      }, 2000);
    }
  };

  // --- Styles ---
  const colors = {
    primary: '#6366F1', // Indigo
    secondary: '#EC4899', // Pink
    accent: '#F59E0B', // Amber
    success: '#10B981', // Emerald
    error: '#EF4444', // Red
    bg: '#F8FAFC',
    text: '#1E293B'
  };

  const styles = {
    wrapper: {
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: colors.bg, color: colors.text, fontFamily: 'sans-serif', overflow: 'hidden', margin: 0
    },
    card: {
      width: '90%', maxWidth: '450px', backgroundColor: 'white', padding: '2rem', borderRadius: '2rem',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: `4px solid ${colors.text}`, textAlign: 'center', position: 'relative'
    },
    btn: (bg) => ({
      padding: '12px 24px', borderRadius: '1rem', border: `3px solid ${colors.text}`,
      backgroundColor: bg, color: 'white', fontWeight: 'bold', cursor: 'pointer',
      boxShadow: `0 4px 0 ${colors.text}`, transition: 'all 0.1s', position: 'relative'
    }),
    mazeTrack: {
      width: '100%', height: '12px', backgroundColor: '#E2E8F0', borderRadius: '1rem',
      position: 'relative', margin: '2rem 0', border: `2px solid ${colors.text}`
    },
    avatar: {
      position: 'absolute', left: `${progress}%`, top: '-14px', transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      backgroundColor: colors.secondary, padding: '4px', borderRadius: '50%', border: `2px solid ${colors.text}`
    }
  };

  return (
    <div style={styles.wrapper}>
        <Sidebar />
        <UniversalSearch />
        <AIChatBox />
        
      <style>{`
        .btn-active:active { transform: translateY(4px); box-shadow: 0 0 0 transparent !important; }
        .pop-in { animation: pop 0.4s ease-out; }
        @keyframes pop { 0% { transform: scale(0.8); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        .shake { animation: shake 0.4s; }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        .glow { box-shadow: 0 0 15px ${colors.success}; }
      `}</style>

      {/* --- ONBOARDING --- */}
      {gamePhase === 'onboarding' && (
        <div style={styles.card} className="pop-in">
          <Target size={48} color={colors.primary} style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Equation Escape</h1>
          <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Answer fast to escape the math maze! SS1–SS3 level prep.</p>
          
          <div style={{ textAlign: 'left', background: '#F1F5F9', padding: '1rem', borderRadius: '1rem', marginBottom: '2rem' }}>
             <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>RULES:</p>
             <ul style={{ fontSize: '0.8rem', paddingLeft: '1.2rem' }}>
               <li>60 seconds to finish.</li>
               <li>Streak of 3 = <Zap size={12} inline /> Double Points!</li>
               <li>Wrong answer freezes you for 2s.</li>
             </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <button className="btn-active" style={styles.btn(colors.success)} onClick={() => handleDifficultySelect('easy')}>Easy Quest</button>
            <button className="btn-active" style={styles.btn(colors.accent)} onClick={() => handleDifficultySelect('medium')}>Medium Quest</button>
            <button className="btn-active" style={styles.btn(colors.error)} onClick={() => handleDifficultySelect('hard')}>Hard Quest</button>
          </div>
        </div>
      )}

      {/* --- START CONFIRMATION --- */}
      {gamePhase === 'confirmation' && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
          <div style={styles.card} className="pop-in">
            <Play size={40} color={colors.primary} style={{ marginBottom: '1rem' }} />
            <h2>Ready to Run?</h2>
            <p>Difficulty: <b>{difficulty.toUpperCase()}</b></p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'center' }}>
              <button className="btn-active" style={styles.btn(colors.primary)} onClick={startGame}>Start!</button>
              <button className="btn-active" style={styles.btn('#64748B')} onClick={() => setGamePhase('onboarding')}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* --- GAMEPLAY --- */}
      {gamePhase === 'playing' && (
        <div style={styles.card} className={`pop-in ${feedback?.isCorrect === false ? 'shake' : ''}`}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Timer size={20} color={timeLeft < 10 ? colors.error : colors.text} />
              <span style={{ fontWeight: 'bold', color: timeLeft < 10 ? colors.error : colors.text }}>{timeLeft}s</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>SCORE</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: colors.primary }}>{score}</div>
            </div>
          </div>

          {/* Progress Maze */}
          <div style={styles.mazeTrack}>
            <div style={{ position: 'absolute', right: 0, top: '-20px' }}><Trophy size={20} color={colors.accent} /></div>
            <div style={styles.avatar}>
              <User size={20} color="white" />
            </div>
          </div>

          {/* Question */}
          <div style={{ minHeight: '80px', margin: '1rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1.2rem' }}>{currentQ?.q}</h3>
          </div>

          {/* Options */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '1.5rem' }}>
            {currentQ?.o.map((opt, i) => (
              <button 
                key={i} 
                className="btn-active" 
                style={styles.btn(isFrozen ? '#CBD5E1' : colors.primary)} 
                onClick={() => handleAnswer(opt)}
                disabled={isFrozen}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Actions & Streak */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button 
              className="btn-active" 
              style={{ ...styles.btn(hintUsed ? '#94A3B8' : colors.accent), padding: '8px 12px' }}
              onClick={useHint}
              disabled={hintUsed || isFrozen}
            >
              <Lightbulb size={18} />
            </button>

            {streak >= 3 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: colors.secondary, fontWeight: 'bold', animation: 'pop 0.3s' }}>
                <Zap size={18} fill={colors.secondary} /> 2X BONUS
              </div>
            )}

            <button 
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setShowQuitModal(true)}
            >
              <RotateCcw size={20} color="#64748B" />
            </button>
          </div>

          {/* Feedback Overlay */}
          {feedback && (
            <div style={{ marginTop: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: feedback.isCorrect ? colors.success : colors.error }}>
              {feedback.msg}
            </div>
          )}
        </div>
      )}

      {/* --- QUIT MODAL --- */}
      {showQuitModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={styles.card}>
            <XCircle size={40} color={colors.error} style={{ marginBottom: '1rem' }} />
            <h3>Stop the Escape?</h3>
            <p>Your current progress will be lost.</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'center' }}>
              <button className="btn-active" style={styles.btn(colors.error)} onClick={() => setGamePhase('onboarding')}>Yes, Quit</button>
              <button className="btn-active" style={styles.btn(colors.success)} onClick={() => setShowQuitModal(false)}>No, Continue</button>
            </div>
          </div>
        </div>
      )}

      {/* --- GAME OVER --- */}
      {gamePhase === 'gameOver' && (
        <div style={styles.card} className="pop-in">
          <Trophy size={60} color={colors.accent} style={{ marginBottom: '1rem' }} />
          <h1>{progress >= 100 ? "Escaped!" : "Caught!"}</h1>
          <div style={{ margin: '2rem 0' }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: colors.primary }}>{score}</div>
            <div style={{ fontWeight: 'bold', opacity: 0.6 }}>FINAL SCORE</div>
          </div>
          <p style={{ marginBottom: '2rem' }}>
            {score > 50 ? "Mathematical Genius! You're ready for the exams." : "Good attempt! Keep practicing those equations."}
          </p>
          <button 
            className="btn-active" 
            style={{ ...styles.btn(colors.primary), width: '100%' }}
            onClick={() => setGamePhase('onboarding')}
          >
            <Home size={18} style={{ marginRight: '8px' }} /> Return Home
          </button>
        </div>
      )}
    </div>
  );
};

export default EquationScape;