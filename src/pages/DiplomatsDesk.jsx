import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const SCENARIOS = {
  easy: [
    {
      question: "A bill is passed by the National Assembly and sent to your desk.",
      options: ["Sign into Law", "Ignore the Bill"],
      correct: "Sign into Law",
      explanation: "The Executive branch normally assents to legislation passed by the legislature to enact it."
    },
    {
      question: "The Ministry of Education requests a budget review for new schools.",
      options: ["Approve Review", "Dismiss Request"],
      correct: "Approve Review",
      explanation: "Investing in infrastructure is a core duty of civic leadership."
    }
  ],
  medium: [
    {
      question: "A regional governor refuses to implement a federal environmental mandate.",
      options: ["Seek Judicial Review", "Deploy Military"],
      correct: "Seek Judicial Review",
      explanation: "In a constitutional democracy, legal disputes between tiers of government are settled in court."
    },
    {
      question: "A national emergency is declared. The legislature is out of session.",
      options: ["Issue Executive Order", "Wait for Session"],
      correct: "Issue Executive Order",
      explanation: "Executives often have limited powers to act during immediate emergencies, subject to later review."
    }
  ],
  hard: [
    {
      question: "A treaty is proposed that conflicts with a specific section of the Constitution.",
      options: ["Prioritize Constitution", "Sign Treaty Anyway"],
      correct: "Prioritize Constitution",
      explanation: "The Constitution is the supreme law; any law or treaty in conflict with it is generally void."
    },
    {
      question: "The Supreme Court rules an Executive Action is unconstitutional.",
      options: ["Comply with Ruling", "Publicly Denounce Court"],
      correct: "Comply with Ruling",
      explanation: "The Rule of Law requires the Executive to respect the checks and balances of the Judiciary."
    }
  ]
};

const DiplomatsDesk = () => {
  // --- Core Game State ---
  const [gamePhase, setGamePhase] = useState('onboarding'); 
  const [difficulty, setDifficulty] = useState('easy');
  const [score, setScore] = useState(20);
  const [stability, setStability] = useState(50);
  const [ruleOfLaw, setRuleOfLaw] = useState(50);
  const [timeLeft, setTimeLeft] = useState(180);
  const [currentScenario, setCurrentScenario] = useState(null);
  const [feedback, setFeedback] = useState(null); 
  const [showQuitModal, setShowQuitModal] = useState(false);
  
  const timerRef = useRef(null);

  // --- Logic: Scenario Management ---
  const loadScenario = useCallback((level) => {
    const list = SCENARIOS[level] || SCENARIOS.easy;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentScenario(random);
    setFeedback(null);
  }, []);

  // --- Logic: Timer & End Conditions ---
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
    if (timeLeft <= 0 || score <= 0 || stability <= 0 || ruleOfLaw <= 0) {
      setGamePhase('gameOver');
    }
  }, [timeLeft, score, stability, ruleOfLaw]);

  // --- Handlers ---
  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setGamePhase('confirmation');
  };

  const startGame = () => {
    setScore(20);
    setStability(50);
    setRuleOfLaw(50);
    setTimeLeft(180);
    loadScenario(difficulty);
    setGamePhase('playing');
  };

  const handleDecision = (choice) => {
    const isCorrect = choice === currentScenario.correct;
    setFeedback({
      isCorrect,
      text: currentScenario.explanation
    });

    if (isCorrect) {
      setScore(s => s + 10);
      setStability(s => Math.min(100, s + 10));
      setRuleOfLaw(s => Math.min(100, s + 10));
    } else {
      setScore(s => Math.max(0, s - 10));
      setStability(s => Math.max(0, s - 15));
      setRuleOfLaw(s => Math.max(0, s - 15));
    }

    setTimeout(() => {
      if (gamePhase === 'playing') loadScenario(difficulty);
    }, 3500);
  };

  const quitToMenu = () => {
    setShowQuitModal(false);
    setGamePhase('onboarding');
  };

  // --- Styles (Light Mode Theme) ---
  const styles = {
    container: {
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', backgroundColor: '#f1f5f9', fontFamily: 'system-ui, -apple-system, sans-serif', 
      color: '#1e293b', margin: 0
    },
    card: {
      width: '90%', maxWidth: '600px', backgroundColor: '#ffffff', borderRadius: '16px',
      padding: '2.5rem', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)', 
      textAlign: 'center', position: 'relative', border: '1px solid #e2e8f0'
    },
    modalOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    btn: {
      padding: '14px 28px', margin: '8px', borderRadius: '8px', border: 'none',
      fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease', fontSize: '1rem'
    },
    statusBarContainer: {
      width: '100%', background: '#f1f5f9', borderRadius: '99px', height: '10px', overflow: 'hidden'
    },
    statusBar: (val, color) => ({
      height: '100%', width: `${val}%`, backgroundColor: color, transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }),
    feedback: (isCorrect) => ({
      marginTop: '1.5rem', padding: '1.5rem', borderRadius: '12px',
      backgroundColor: isCorrect ? '#dcfce7' : '#fee2e2',
      color: isCorrect ? '#166534' : '#991b1b',
      border: `1px solid ${isCorrect ? '#bbf7d0' : '#fecaca'}`,
      animation: isCorrect ? 'none' : 'shake 0.5s'
    })
  };

  return (
    <div style={styles.container}>
        <Sidebar />
        <UniversalSearch />
        <AIChatBox />
      <style>{`
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
        .btn-hover:hover { opacity: 0.9; transform: translateY(-2px); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .btn-hover:active { transform: translateY(0); }
        ul { list-style-position: inside; padding: 0; }
        li { margin-bottom: 0.5rem; }
      `}</style>

      {/* PHASE: ONBOARDING */}
      {gamePhase === 'onboarding' && (
        <div style={styles.card}>
          <h1 style={{ fontSize: '2.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>🏛️ The Diplomat’s Desk</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Protect the Constitution. Balance stability with the Rule of Law.</p>
          <div style={{ margin: '2rem 0', textAlign: 'left', fontSize: '0.95rem', color: '#334155', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <strong style={{ color: '#0f172a' }}>Rules of Governance:</strong>
            <ul style={{ marginTop: '0.75rem' }}>
              <li>Make correct constitutional decisions (+10 Score).</li>
              <li>Wrong choices harm Stability and the Rule of Law.</li>
              <li>Game ends if any meter hits 0 or time runs out.</li>
            </ul>
          </div>
          <h3 style={{ color: '#475569', marginBottom: '1rem' }}>Select Authority Level</h3>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#22c55e', color: 'white' }} onClick={() => handleDifficultySelect('easy')}>Easy</button>
            <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#eab308', color: 'white' }} onClick={() => handleDifficultySelect('medium')}>Medium</button>
            <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#ef4444', color: 'white' }} onClick={() => handleDifficultySelect('hard')}>Hard</button>
          </div>
        </div>
      )}

      {/* PHASE: START CONFIRMATION */}
      {gamePhase === 'confirmation' && (
        <div style={styles.modalOverlay}>
          <div style={styles.card}>
            <h2 style={{ fontSize: '1.75rem', color: '#0f172a' }}>Are you sure you want to begin?</h2>
            <p style={{ color: '#64748b', margin: '1rem 0 2rem' }}>You are entering as: <span style={{ color: '#3b82f6', fontWeight: 'bold', textTransform: 'uppercase' }}>{difficulty}</span></p>
            <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#3b82f6', color: 'white' }} onClick={startGame}>Start Session</button>
            <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0' }} onClick={() => setGamePhase('onboarding')}>Cancel</button>
          </div>
        </div>
      )}

      {/* PHASE: PLAYING */}
      {gamePhase === 'playing' && (
        <div style={styles.card}>
          {/* Header UI */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', letterSpacing: '0.05em' }}>SCORE</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>{score}</div>
            </div>
            <div style={{ textAlign: 'center', backgroundColor: timeLeft < 30 ? '#fee2e2' : '#f1f5f9', padding: '8px 16px', borderRadius: '99px' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: '700', color: timeLeft < 30 ? '#ef4444' : '#475569' }}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
            </div>
            <button 
              className="btn-hover"
              onClick={() => setShowQuitModal(true)}
              style={{ background: 'white', border: '1px solid #e2e8f0', color: '#ef4444', borderRadius: '8px', cursor: 'pointer', padding: '8px 12px', fontWeight: '600', fontSize: '0.85rem' }}
            >
              Restart
            </button>
          </div>

          {/* Status Bars */}
          <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', marginBottom: '6px' }}>
              <span>PUBLIC STABILITY</span>
              <span>{stability}%</span>
            </div>
            <div style={{ ...styles.statusBarContainer, marginBottom: '12px' }}>
              <div style={styles.statusBar(stability, '#0ea5e9')} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', marginBottom: '6px' }}>
              <span>RULE OF LAW</span>
              <span>{ruleOfLaw}%</span>
            </div>
            <div style={styles.statusBarContainer}>
              <div style={styles.statusBar(ruleOfLaw, '#8b5cf6')} />
            </div>
          </div>

          <div style={{ height: '1px', background: '#e2e8f0', margin: '2rem 0' }} />

          {/* Scenario Card */}
          {!feedback ? (
            <div>
              <p style={{ fontSize: '1.25rem', fontWeight: '500', lineHeight: '1.5', color: '#1e293b', marginBottom: '2rem' }}>{currentScenario?.question}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentScenario?.options.map((opt, i) => (
                  <button 
                    key={i} 
                    className="btn-hover"
                    style={{ ...styles.btn, backgroundColor: '#ffffff', color: '#1e293b', border: '2px solid #e2e8f0', textAlign: 'left' }}
                    onClick={() => handleDecision(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={styles.feedback(feedback.isCorrect)}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{feedback.isCorrect ? '✅ Correct Decision' : '❌ Constitutional Breach'}</h3>
              <p style={{ fontSize: '1rem', marginTop: '0.75rem', lineHeight: '1.4' }}>{feedback.text}</p>
              <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', fontWeight: '600', opacity: 0.8 }}>PREPARING NEXT SCENARIO...</div>
            </div>
          )}
        </div>
      )}

      {/* MODAL: QUIT CONFIRMATION */}
      {showQuitModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.card}>
            <h2 style={{ color: '#0f172a' }}>Abandon Office?</h2>
            <p style={{ color: '#64748b', margin: '1rem 0 2rem' }}>Your current progress and score will be lost.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#ef4444', color: 'white' }} onClick={quitToMenu}>Yes, Quit</button>
              <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#f1f5f9', color: '#475569' }} onClick={() => setShowQuitModal(false)}>Continue</button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE: GAME OVER */}
      {gamePhase === 'gameOver' && (
        <div style={styles.card}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{score > 50 ? '🏛️' : '📉'}</div>
          <h1 style={{ color: '#1e293b', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Term Concluded</h1>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>
            {timeLeft <= 0 ? "Your constitutional term has expired." : "Your administration has lost public or legal confidence."}
          </p>
          <div style={{ backgroundColor: '#f8fafc', padding: '2rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
            <div style={{ fontSize: '1rem', color: '#64748b', fontWeight: '600' }}>FINAL LEADERSHIP SCORE</div>
            <div style={{ fontSize: '3.5rem', fontWeight: '900', color: '#3b82f6' }}>{score}</div>
          </div>
          <button className="btn-hover" style={{ ...styles.btn, backgroundColor: '#3b82f6', color: 'white', width: '100%' }} onClick={() => setGamePhase('onboarding')}>
            New Session
          </button>
        </div>
      )}
    </div>
  );
};

export default DiplomatsDesk;