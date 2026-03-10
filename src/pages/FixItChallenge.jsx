import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const SYSTEMS_DATA = {
  easy: [
    {
      id: "pc-build",
      name: "Computer Assembly",
      steps: ["Install Motherboard", "Insert CPU", "Add RAM", "Connect Power Supply"],
      options: [
        ["Install Motherboard", "Plug in Monitor", "Buy a Mouse"],
        ["Insert CPU", "Install Fans", "Close Case"],
        ["Add RAM", "Clean Desk", "Update Software"],
        ["Connect Power Supply", "Turn on PC", "Install Games"]
      ],
      explanations: [
        "The Motherboard is the foundation where everything sits.",
        "The CPU is the brain! It must be seated before other parts block it.",
        "RAM needs to click into the motherboard slots next.",
        "The Power Supply gives juice to all the components you just installed."
      ]
    }
  ],
  medium: [
    {
      id: "solar-install",
      name: "Solar Power Setup",
      steps: ["Mount Roof Rails", "Secure Solar Panels", "Wire the Inverter", "Connect to Battery"],
      options: [
        ["Mount Roof Rails", "Paint the Roof", "Check the Weather"],
        ["Secure Solar Panels", "Clean the Windows", "Call the Utility Co"],
        ["Wire the Inverter", "Turn on Lights", "Plug in Toaster"],
        ["Connect to Battery", "Sell Extra Power", "Take a Nap"]
      ],
      explanations: [
        "Rails provide the structural support for the heavy panels.",
        "Panels go on the rails to start capturing that sunlight!",
        "The Inverter is needed to turn DC sun power into AC home power.",
        "The Battery stores the power so you have electricity at night."
      ]
    }
  ],
  hard: [
    {
      id: "ev-charger",
      name: "EV Charger Station",
      steps: ["Run Conduit", "Mount Charging Unit", "Hardwire Circuit", "Test Grounding"],
      options: [
        ["Run Conduit", "Buy Electric Car", "Dig a Hole"],
        ["Mount Charging Unit", "Wash the Car", "Paint the Wall"],
        ["Hardwire Circuit", "Charge Phone", "Check Mail"],
        ["Test Grounding", "Drive Away", "Label the Box"]
      ],
      explanations: [
        "Conduit protects the heavy-duty wires from the elements.",
        "The main unit needs a solid mount before final wiring.",
        "The circuit provides the high-voltage path for fast charging.",
        "Testing the ground is a vital safety step before the first charge!"
      ]
    }
  ]
};

const FixItChallenge = () => {
  // --- Game State ---
  const [gamePhase, setGamePhase] = useState('onboarding'); // onboarding, confirmation, playing, gameOver
  const [difficulty, setDifficulty] = useState('easy');
  const [currentSystem, setCurrentSystem] = useState(null);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180); // 3 Minutes
  const [feedback, setFeedback] = useState(null); // { isCorrect: bool, msg: string }
  const [showQuitModal, setShowQuitModal] = useState(false);

  const timerRef = useRef(null);

  // --- Logic: Timer ---
  useEffect(() => {
    if (gamePhase === 'playing' && !showQuitModal && !feedback) {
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
  }, [gamePhase, showQuitModal, feedback]);

  // --- Logic: Game Management ---
  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setGamePhase('confirmation');
  };

  const startGame = () => {
    const systems = SYSTEMS_DATA[difficulty];
    const randomSystem = systems[Math.floor(Math.random() * systems.length)];
    setCurrentSystem(randomSystem);
    setCurrentStepIdx(0);
    setScore(0);
    setTimeLeft(180);
    setFeedback(null);
    setGamePhase('playing');
  };

  const handleStepSelection = (selectedOption) => {
    if (feedback) return; // Prevent double clicking during feedback

    const isCorrect = selectedOption === currentSystem.steps[currentStepIdx];
    
    if (isCorrect) {
      setScore(s => s + 25);
      setFeedback({ 
        isCorrect: true, 
        msg: `Correct! ${currentSystem.explanations[currentStepIdx]}` 
      });

      // Auto-advance
      setTimeout(() => {
        if (currentStepIdx + 1 < currentSystem.steps.length) {
          setCurrentStepIdx(prev => prev + 1);
          setFeedback(null);
        } else {
          setGamePhase('gameOver');
        }
      }, 2500);
    } else {
      setFeedback({ 
        isCorrect: false, 
        msg: "Not quite the right order! Think about what must happen first." 
      });
      // Clear incorrect feedback after a moment so user can try again
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  const quitToMenu = () => {
    setShowQuitModal(false);
    setGamePhase('onboarding');
  };

  // --- Styling Constants ---
  const colors = {
    yellow: '#FFD700',
    yellowDark: '#D9B700',
    blue: '#87CEEB',
    blueDark: '#5EB5D6',
    mint: '#AAF0D1',
    mintDark: '#85D9B5',
    charcoal: '#402E32',
    white: '#FFFFFF'
  };

  const styles = {
    container: {
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#F0F9FF', fontFamily: 'system-ui, -apple-system, sans-serif', color: colors.charcoal,
      overflow: 'hidden', margin: 0, padding: '20px', boxSizing: 'border-box'
    },
    card: {
      width: '100%', maxWidth: '500px', backgroundColor: colors.white, padding: '2.5rem', borderRadius: '32px',
      boxShadow: `0 8px 0px ${colors.yellowDark}`, border: `4px solid ${colors.charcoal}`,
      textAlign: 'center', position: 'relative', transition: 'all 0.3s ease'
    },
    btn: (bg, shadow) => ({
      padding: '16px 24px', margin: '8px', borderRadius: '18px', border: `3px solid ${colors.charcoal}`,
      backgroundColor: bg, color: colors.charcoal, fontWeight: '800', cursor: 'pointer',
      fontSize: '1rem', boxShadow: `0 6px 0px ${shadow}`, transition: 'all 0.1s',
      display: 'inline-block', minWidth: '140px'
    }),
    modalOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zSelf: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(5px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, borderRadius: '28px'
    },
    systemVisual: {
      backgroundColor: colors.blue, height: '120px', borderRadius: '24px', marginBottom: '20px',
      display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${colors.charcoal}`,
      fontSize: '3rem'
    }
  };

  return (
    <div style={styles.container}>
        <Sidebar />
        <UniversalSearch />
        <AIChatBox />
        
      <style>{`
        .btn-press:active { transform: translateY(4px); box-shadow: 0 2px 0px transparent !important; }
        .pop-in { animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes pop { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .shake { animation: shake 0.4s; }
        @keyframes shake { 0%, 100% {transform: translateX(0);} 25% {transform: translateX(-8px);} 75% {transform: translateX(8px);} }
        .glow-correct { box-shadow: 0 0 20px ${colors.mint}; border-color: ${colors.mintDark}; }
      `}</style>

      {/* 1. ONBOARDING SCREEN */}
      {gamePhase === 'onboarding' && (
        <div style={styles.card} className="pop-in">
          <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>The Fix-It Challenge</h1>
          <p style={{ fontWeight: '600', marginBottom: '20px' }}>Master the trade! Assemble systems in the correct order to win.</p>
          <div style={{ textAlign: 'left', backgroundColor: '#F3F4F6', padding: '15px', borderRadius: '20px', marginBottom: '25px', border: `2px solid ${colors.charcoal}` }}>
            <small style={{ fontWeight: 'bold' }}>RULES:</small>
            <ul style={{ paddingLeft: '20px', margin: '5px 0', fontSize: '0.9rem' }}>
              <li>Select the next logical step in the assembly.</li>
              <li>Incorrect steps don't end the game, but they cost time!</li>
              <li>Complete the project before the 3-minute timer runs out.</li>
            </ul>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <button className="btn-press" style={styles.btn(colors.mint, colors.mintDark)} onClick={() => handleDifficultySelect('easy')}>Easy (PC Build)</button>
            <button className="btn-press" style={styles.btn(colors.yellow, colors.yellowDark)} onClick={() => handleDifficultySelect('medium')}>Medium (Solar)</button>
            <button className="btn-press" style={styles.btn(colors.blue, colors.blueDark)} onClick={() => handleDifficultySelect('hard')}>Hard (EV Station)</button>
          </div>
        </div>
      )}

      {/* 2. START CONFIRMATION MODAL */}
      {gamePhase === 'confirmation' && (
        <div style={styles.modalOverlay}>
          <div style={styles.card} className="pop-in">
            <h2>Ready to Start?</h2>
            <p>You have 3 minutes to complete the <b>{difficulty.toUpperCase()}</b> challenge.</p>
            <div style={{ marginTop: '20px' }}>
              <button className="btn-press" style={styles.btn(colors.mint, colors.mintDark)} onClick={startGame}>Start Game</button>
              <button className="btn-press" style={styles.btn(colors.white, '#CBD5E1')} onClick={() => setGamePhase('onboarding')}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* 3. GAMEPLAY UI */}
      {gamePhase === 'playing' && (
        <div style={{ ...styles.card, borderColor: feedback?.isCorrect ? colors.mintDark : colors.charcoal }} className={`pop-in ${feedback?.isCorrect === false ? 'shake' : ''}`}>
          
          {/* HEADER */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <span style={{ backgroundColor: colors.charcoal, color: 'white', padding: '4px 12px', borderRadius: '10px', fontSize: '0.8rem' }}>
              {difficulty.toUpperCase()}
            </span>
            <span style={{ fontWeight: 'bold', color: timeLeft < 30 ? 'red' : colors.charcoal }}>
              ⏳ {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
            <button 
              onClick={() => setShowQuitModal(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.8rem' }}
            >
              Quit
            </button>
          </div>

          <div style={{ width: '100%', backgroundColor: '#E5E7EB', height: '10px', borderRadius: '10px', marginBottom: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${((currentStepIdx) / currentSystem.steps.length) * 100}%`, backgroundColor: colors.mintDark, height: '100%', transition: 'width 0.5s ease' }}></div>
          </div>

          {/* SYSTEM CARD */}
          <div style={styles.systemVisual}>
             {difficulty === 'easy' ? '💻' : difficulty === 'medium' ? '☀️' : '⚡'}
          </div>
          <h3 style={{ margin: '0 0 10px 0' }}>{currentSystem.name}</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: '20px', minHeight: '3em' }}>
            <b>Step {currentStepIdx + 1}:</b> What is the next correct step?
          </p>

          {/* STEP SELECTION */}
          {!feedback ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentSystem.options[currentStepIdx].map((opt, i) => (
                <button 
                  key={i} 
                  className="btn-press" 
                  style={{ ...styles.btn(colors.white, '#CBD5E1'), width: '100%', margin: '0' }}
                  onClick={() => handleStepSelection(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            /* FEEDBACK AREA */
            <div style={{ 
              padding: '20px', borderRadius: '20px', border: `3px solid ${colors.charcoal}`,
              backgroundColor: feedback.isCorrect ? colors.mint : '#FEE2E2',
              animation: 'pop 0.3s ease'
            }}>
              <h4 style={{ margin: '0 0 5px 0' }}>{feedback.isCorrect ? '✅ GREAT JOB!' : '❌ NOT YET'}</h4>
              <p style={{ fontSize: '0.85rem', margin: 0 }}>{feedback.msg}</p>
            </div>
          )}

          {/* QUIT MODAL */}
          {showQuitModal && (
            <div style={styles.modalOverlay}>
              <div style={{ ...styles.card, maxWidth: '300px' }}>
                <h3>Pause Game?</h3>
                <p>Return to the main menu?</p>
                <button className="btn-press" style={styles.btn(colors.red || '#F87171', '#DC2626')} onClick={quitToMenu}>Yes, Quit</button>
                <button className="btn-press" style={styles.btn(colors.white, '#CBD5E1')} onClick={() => setShowQuitModal(false)}>No, Resume</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. GAME OVER SCREEN */}
      {gamePhase === 'gameOver' && (
        <div style={styles.card} className="pop-in">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            {timeLeft <= 0 ? 'Time\'s Up!' : 'System Fixed!'}
          </h1>
          <div style={{ backgroundColor: colors.yellow, padding: '20px', borderRadius: '24px', border: `3px solid ${colors.charcoal}`, marginBottom: '20px' }}>
            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold' }}>Final Score</p>
            <h2 style={{ fontSize: '3rem', margin: '10px 0' }}>{score}</h2>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              {score >= 100 ? "You're a master technician!" : "Great effort! Practice makes perfect."}
            </p>
          </div>
          <button className="btn-press" style={styles.btn(colors.yellow, colors.yellowDark)} onClick={() => setGamePhase('onboarding')}>
            Back to Start
          </button>
        </div>
      )}
    </div>
  );
};

export default FixItChallenge;