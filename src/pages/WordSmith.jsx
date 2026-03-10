import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const QUOTES = {
  easy: [
    {
      text: "Her smile was like the morning sun.",
      device: "Simile",
      options: ["Simile", "Metaphor", "Hyperbole", "Personification"],
      explanation: "A simile compares two things using 'like' or 'as'.",
      source: "Common Expression"
    },
    {
      text: "The wind whispered through the trees.",
      device: "Personification",
      options: ["Simile", "Metaphor", "Onomatopoeia", "Personification"],
      explanation: "Personification gives human qualities (whispering) to non-human things.",
      source: "Nature Poetry"
    },
    {
      text: "I have told you a thousand times.",
      device: "Hyperbole",
      options: ["Hyperbole", "Alliteration", "Simile", "Metaphor"],
      explanation: "Hyperbole is an intentional exaggeration for emphasis.",
      source: "Everyday Speech"
    }
  ],
  medium: [
    {
      text: "Life is a broken-winged bird that cannot fly.",
      device: "Metaphor",
      options: ["Simile", "Metaphor", "Irony", "Oxymoron"],
      explanation: "A metaphor describes an object as being something else to imply a comparison without 'like' or 'as'.",
      source: "Langston Hughes"
    },
    {
      text: "The burning ice chilled my very soul.",
      device: "Oxymoron",
      options: ["Pun", "Paradox", "Oxymoron", "Simile"],
      explanation: "An oxymoron combines two contradictory terms (burning/ice).",
      source: "Classic Literature"
    }
  ],
  hard: [
    {
      text: "The fair breeze blew, the white foam flew, / The furrow followed free.",
      device: "Alliteration",
      options: ["Assonance", "Alliteration", "Consonance", "Onomatopoeia"],
      explanation: "Alliteration is the repetition of initial consonant sounds (b, f).",
      source: "Samuel Taylor Coleridge"
    },
    {
      text: "The grave's a fine and private place, / But none, I think, do there embrace.",
      device: "Irony",
      options: ["Irony", "Synecdoche", "Litotes", "Anaphora"],
      explanation: "This is situational irony, describing the grave as a 'fine place' to contrast its grim reality.",
      source: "Andrew Marvell"
    }
  ]
};

const WordSmith = () => {
  const [gamePhase, setGamePhase] = useState('onboarding'); 
  const [difficulty, setDifficulty] = useState('easy');
  const [score, setScore] = useState(10);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180);
  const [currentQuote, setCurrentQuote] = useState(null);
  const [feedback, setFeedback] = useState(null); 
  const [showQuitModal, setShowQuitModal] = useState(false);
  
  const timerRef = useRef(null);

  const loadNewQuote = useCallback((level) => {
    const pool = QUOTES[level] || QUOTES.easy;
    const randomIndex = Math.floor(Math.random() * pool.length);
    setCurrentQuote(pool[randomIndex]);
    setFeedback(null);
  }, []);

  useEffect(() => {
    if (gamePhase === 'playing' && !showQuitModal && !feedback) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gamePhase, showQuitModal, feedback]);

  useEffect(() => {
    if (timeLeft <= 0 || score <= 0) {
      setGamePhase('gameOver');
    }
  }, [timeLeft, score]);

  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setGamePhase('confirmation');
  };

  const startGame = () => {
    setScore(20);
    setStreak(0);
    setTimeLeft(180);
    loadNewQuote(difficulty);
    setGamePhase('playing');
  };

  const handleAnswer = (selected) => {
    if (feedback) return;

    const isCorrect = selected === currentQuote.device;
    if (isCorrect) {
      setScore(s => s + 10);
      setStreak(st => st + 1);
      setFeedback({ isCorrect: true, msg: "Excellent! " + currentQuote.explanation });
    } else {
      setScore(s => Math.max(0, s - 5));
      setStreak(0);
      setFeedback({ isCorrect: false, msg: "Oops! " + currentQuote.explanation });
    }

    setTimeout(() => {
      if (gamePhase === 'playing') loadNewQuote(difficulty);
    }, 3000);
  };

  const quitGame = () => {
    setShowQuitModal(false);
    setGamePhase('onboarding');
  };

  // --- New "Neon Grape" Theme ---
  const colors = {
    primary: '#8B5CF6',    // Electric Purple
    primaryDark: '#6D28D9',
    secondary: '#06B6D4',  // Cyan Fizz
    secondaryDark: '#0891B2',
    accent: '#F472B6',     // Neon Pink
    accentDark: '#DB2777',
    success: '#10B981',    // Emerald Pop
    successDark: '#059669',
    text: '#402E32',
    white: '#FFFFFF',
    bg: '#F5F3FF',         // Soft Purple Tint
    shadow: '#C4B5FD',
    red: '#F87171'
  };

  const styles = {
    container: {
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: colors.bg, fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif', color: colors.text, overflow: 'hidden', margin: 0
    },
    card: {
      width: '90%', maxWidth: '550px', backgroundColor: colors.white, padding: '2rem', borderRadius: '32px',
      boxShadow: `0 12px 0px ${colors.shadow}`, border: `4px solid ${colors.text}`, textAlign: 'center', position: 'relative'
    },
    modalOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      backgroundColor: 'rgba(109, 40, 217, 0.2)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    btn: (bg, shadow, txtColor = colors.text) => ({
      padding: '14px 24px', margin: '8px', borderRadius: '18px', border: `3px solid ${colors.text}`,
      backgroundColor: bg, color: txtColor, fontWeight: 'bold', cursor: 'pointer',
      fontSize: '1.1rem', boxShadow: `0 6px 0px ${shadow}`, transition: 'all 0.1s', position: 'relative'
    }),
    quoteBox: {
      fontSize: '1.3rem', fontWeight: 'bold', margin: '1.5rem 0', padding: '1.5rem', 
      backgroundColor: '#EDE9FE', borderRadius: '24px', border: `3px dashed ${colors.primary}`, lineHeight: '1.4'
    },
    timerBar: {
      width: '100%', height: '16px', backgroundColor: '#E5E7EB', borderRadius: '100px', border: `2px solid ${colors.text}`, overflow: 'hidden', margin: '10px 0'
    },
    timerFill: {
      height: '100%', backgroundColor: timeLeft < 30 ? colors.red : colors.secondary,
      width: `${(timeLeft / 180) * 100}%`, transition: 'width 1s linear'
    }
  };

  return (
    <div style={styles.container}>

        <Sidebar />
        <UniversalSearch />
        <AIChatBox />

      <style>{`
        .btn-press:active { transform: translateY(4px); box-shadow: 0 2px 0px transparent !important; }
        .animate-pop { animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes pop { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .shake-ui { animation: shake 0.4s; }
        @keyframes shake { 0%, 100% {transform: translateX(0);} 25% {transform: translateX(-10px);} 75% {transform: translateX(10px);} }
      `}</style>

      {gamePhase === 'onboarding' && (
        <div style={styles.card} className="animate-pop">
          <div style={{ backgroundColor: colors.accent, color: 'white', display: 'inline-block', padding: '5px 20px', borderRadius: '100px', border: `3px solid ${colors.text}`, marginBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', opacity: 0.8 }}>WORD SMITH</span><br />
              <span style={{ fontWeight: '' }}>The Literary Lab</span>
          </div>
          <h1 style={{ fontSize: '2.5rem', margin: '0 0 1rem 0', color: colors.primaryDark }}>Word Smith</h1>
          <p style={{ fontWeight: 'bold', color: colors.primaryDark }}>Master the art of language!</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '20px' }}>
            <button className="btn-press" style={styles.btn(colors.secondary, colors.secondaryDark, 'white')} onClick={() => handleDifficultySelect('easy')}>Easy Quest</button>
            <button className="btn-press" style={styles.btn(colors.primary, colors.primaryDark, 'white')} onClick={() => handleDifficultySelect('medium')}>Expert Quest</button>
            <button className="btn-press" style={styles.btn(colors.accent, colors.accentDark, 'white')} onClick={() => handleDifficultySelect('hard')}>Legend Quest</button>
          </div>
        </div>
      )}

      {gamePhase === 'confirmation' && (
        <div style={styles.modalOverlay}>
          <div style={styles.card} className="animate-pop">
            <h2 style={{ fontSize: '1.8rem', color: colors.primary }}>Are you ready?</h2>
            <p>You've chosen the <b>{difficulty.toUpperCase()}</b> path.</p>
            <button className="btn-press" style={styles.btn(colors.success, colors.successDark, 'white')} onClick={startGame}>Start Adventure!</button>
            <button className="btn-press" style={styles.btn(colors.white, '#CBD5E1')} onClick={() => setGamePhase('onboarding')}>Wait, go back!</button>
          </div>
        </div>
      )}

      {gamePhase === 'playing' && (
        <div style={styles.card} className="animate-pop">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ textAlign: 'left', backgroundColor: colors.text, color: 'white', padding: '5px 15px', borderRadius: '12px' }}>
               Score: {score}
            </div>
            <div style={{ fontWeight: 'bold', color: colors.accent }}>
               💎 {streak} Combo
            </div>
          </div>

          <div style={styles.timerBar}>
            <div style={styles.timerFill}></div>
          </div>

          <div style={styles.quoteBox}>
            "{currentQuote?.text}"
            <div style={{ fontSize: '0.9rem', marginTop: '10px', color: colors.primaryDark, opacity: 0.7 }}>— {currentQuote?.source}</div>
          </div>

          {!feedback ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {currentQuote?.options.map((option) => (
                <button 
                  key={option} 
                  className="btn-press" 
                  style={styles.btn(colors.white, '#CBD5E1')} 
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <div className={feedback.isCorrect ? "animate-pop" : "shake-ui"} style={{ 
              padding: '1.2rem', borderRadius: '24px', border: `3px solid ${colors.text}`,
              backgroundColor: feedback.isCorrect ? colors.success : colors.red,
              color: 'white'
            }}>
              <h3 style={{ margin: 0 }}>{feedback.isCorrect ? "✨ SPOT ON!" : "⚡ NOT QUITE!"}</h3>
              <p style={{ fontSize: '0.9rem', margin: '5px 0 0 0', fontWeight: 'bold' }}>{feedback.msg}</p>
            </div>
          )}
          
          <button 
            onClick={() => setShowQuitModal(true)} 
            style={{ marginTop: '1.5rem', background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}
          >
            End Session
          </button>
        </div>
      )}

      {showQuitModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.card}>
            <h2>Abandon Quest?</h2>
            <p>Your current score will be lost to the void!</p>
            <button className="btn-press" style={styles.btn(colors.red, '#D14747', 'white')} onClick={quitGame}>Quit Now</button>
            <button className="btn-press" style={styles.btn(colors.white, '#CBD5E1')} onClick={() => setShowQuitModal(false)}>Keep Going</button>
          </div>
        </div>
      )}

      {gamePhase === 'gameOver' && (
        <div style={styles.card} className="animate-pop">
          <h1 style={{ fontSize: '2.5rem', color: colors.primaryDark }}>Time's Up!</h1>
          <div style={{ margin: '1.5rem 0', padding: '1.5rem', backgroundColor: colors.accent, borderRadius: '24px', border: `3px solid ${colors.text}`, color: 'white' }}>
            <div style={{ fontSize: '1.2rem' }}>Final Score:</div>
            <div style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>{score}</div>
          </div>
          <button className="btn-press" style={styles.btn(colors.primary, colors.primaryDark, 'white')} onClick={() => setGamePhase('onboarding')}>Try Again!</button>
        </div>
      )}
    </div>
  );
};

export default WordSmith;