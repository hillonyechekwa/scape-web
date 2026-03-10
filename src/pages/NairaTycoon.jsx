import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

const EVENTS = {
  easy: [
    {
      product: "Bag of Rice",
      inventory: 50,
      costPrice: 45000,
      news: "Oh no! Floods blocked the roads. No new rice is coming to town!",
      optimalPrice: 65000,
      priceOptions: [40000, 50000, 65000, 95000],
      explanation: "Since there is less rice available, you can charge a bit more! But if you go to 95,000, it's just too expensive."
    },
    {
      product: "Cold Pure Water",
      inventory: 200,
      costPrice: 50,
      news: "Phew! It is a super hot day and everyone is very thirsty!",
      optimalPrice: 150,
      priceOptions: [50, 100, 150, 500],
      explanation: "Everyone wants water! You can raise the price, but 500 is way too much for a small bag."
    }
  ],
  medium: [
    {
      product: "Cement Bag",
      inventory: 100,
      costPrice: 8000,
      news: "The government is building a new big school nearby and needs cement!",
      optimalPrice: 12000,
      priceOptions: [7000, 9000, 12000, 20000],
      explanation: "Big projects mean big demand! You can raise your price because they need it fast."
    }
  ],
  hard: [
    {
      product: "New Smartphone",
      inventory: 20,
      costPrice: 200000,
      news: "Bringing phones from overseas now costs much more money due to new taxes!",
      optimalPrice: 280000,
      priceOptions: [200000, 240000, 280000, 400000],
      explanation: "When your own costs go up, you must raise your price to survive. But don't double it!"
    }
  ],
  extreme: [
    {
      product: "Industrial Generator",
      inventory: 10,
      costPrice: 1500000,
      news: "The national power grid is down indefinitely. Factories are desperate!",
      optimalPrice: 2200000,
      priceOptions: [1400000, 1800000, 2200000, 3500000],
      explanation: "Extreme demand allows for high margins, but high entry costs make a mistake fatal!"
    }
  ]
};

const TWISTS = [
  { 
    name: "Fuel Hike!", 
    msg: "Petrol prices doubled! Your delivery costs are higher today.", 
    effect: (item) => ({ ...item, costPrice: item.costPrice * 1.3, news: "TRANSPORT COSTS UP: " + item.news }) 
  },
  { 
    name: "Copycat Shop!", 
    msg: "A new shop opened next door! You have to lower prices to keep customers.", 
    effect: (item) => ({ ...item, optimalPrice: item.optimalPrice * 0.8, news: "COMPETITION ALERT: " + item.news }) 
  },
  { 
    name: "Star Power!", 
    msg: "A celebrity used your product! People will pay anything for it now.", 
    effect: (item) => ({ ...item, optimalPrice: item.optimalPrice * 1.5, news: "TRENDING NOW: " + item.news }) 
  }
];

const NairaTycoon = () => {
  const [gamePhase, setGamePhase] = useState('onboarding'); 
  const [difficulty, setDifficulty] = useState('easy');
  const [profit, setProfit] = useState(50000); 
  const [day, setDay] = useState(1);
  const [timeLeft, setTimeLeft] = useState(180); // 3 Minutes
  const [currentEvent, setCurrentEvent] = useState(null);
  const [activeTwist, setActiveTwist] = useState(null);
  const [feedback, setFeedback] = useState(null); 
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [helpPage, setHelpPage] = useState(0);
  
  const timerRef = useRef(null);

  const loadNextDay = useCallback((level) => {
    const pool = EVENTS[level] || EVENTS.easy;
    let event = { ...pool[Math.floor(Math.random() * pool.length)] };
    
    if (day > 1 && day % 4 === 0) {
      const twist = TWISTS[Math.floor(Math.random() * TWISTS.length)];
      event = twist.effect(event);
      setActiveTwist(twist);
    } else {
      setActiveTwist(null);
    }

    setCurrentEvent(event);
    setFeedback(null);
  }, [day]);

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
    if (timeLeft <= 0 || profit <= 0) {
      setGamePhase('gameOver');
    }
  }, [timeLeft, profit]);

  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setHelpPage(0);
    setGamePhase('help');
  };

  const startGame = () => {
    setProfit(difficulty === 'extreme' ? 5000000 : 50000);
    setDay(1);
    setTimeLeft(180);
    loadNextDay(difficulty);
    setGamePhase('playing');
  };

  const resetToMenu = () => {
    setShowQuitModal(false);
    setGamePhase('onboarding');
  };

  const handlePricing = (selectedPrice) => {
    if (feedback) return;
    const opt = currentEvent.optimalPrice;
    let salesVolume = 0;
    const costOfGoods = currentEvent.inventory * currentEvent.costPrice;

    if (selectedPrice === opt) salesVolume = 0.95; 
    else if (selectedPrice < opt && selectedPrice > currentEvent.costPrice) salesVolume = 1.0; 
    else if (selectedPrice > opt && selectedPrice <= opt * 1.2) salesVolume = 0.4; 
    else if (selectedPrice > opt * 1.2) salesVolume = 0.05; 
    else salesVolume = 1.0; 

    const revenue = (selectedPrice * (currentEvent.inventory * salesVolume));
    const netDayProfit = Math.round(revenue - costOfGoods);
    setProfit(prev => Math.max(0, prev + netDayProfit));
    
    setFeedback({
      gain: netDayProfit,
      msg: netDayProfit > 0 
           ? `Profit! ${currentEvent.explanation}` 
           : `Loss! You didn't cover the ₦${currentEvent.costPrice.toLocaleString()} cost.`
    });

    setTimeout(() => {
      if (gamePhase === 'playing') {
        setDay(d => d + 1);
        loadNextDay(difficulty);
      }
    }, 3500);
  };

  const styles = {
    container: {
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#FFF9E6', fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif', color: '#402E32', overflow: 'hidden'
    },
    card: {
      width: '90%', maxWidth: '480px', backgroundColor: '#ffffff', padding: '2rem', borderRadius: '32px',
      boxShadow: '0 12px 0px #E6D5A3', border: '4px solid #402E32', textAlign: 'center', position: 'relative'
    },
    btn: (bg, shadow) => ({
      padding: '12px 20px', margin: '5px', borderRadius: '18px', border: '3px solid #402E32',
      backgroundColor: bg || '#FFD93D', color: '#402E32', fontWeight: 'bold', cursor: 'pointer',
      fontSize: '1rem', boxShadow: `0 6px 0px ${shadow || '#D9B700'}`, transition: 'all 0.1s'
    }),
    modalOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      backgroundColor: 'rgba(64, 46, 50, 0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }
  };

  const helpContent = [
    { title: "The Goal", text: "You have 3 minutes to grow your wealth! Survive market shocks and don't go bankrupt." },
    { title: "Cost vs Price", text: "Look at 'Cost Price' first. Sell higher to profit, but keep it fair or customers will leave." },
    { title: "Plot Twists", text: "Every 4 days, a major event happens. Adjust your strategy fast!" }
  ];

  return (
    <div style={styles.container}>
        <Sidebar />
        <UniversalSearch />
        <AIChatBox />
        
      <style>{`.btn-press:active { transform: translateY(4px); box-shadow: 0 2px 0px #D9B700; }`}</style>

      {gamePhase === 'onboarding' && (
        <div style={styles.card}>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Naira Tycoon</h1>
          <p style={{ marginBottom: '1.5rem' }}>Select your business level:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <button className="btn-press" style={styles.btn('#FFD93D', '#D9B700')} onClick={() => handleDifficultySelect('easy')}>Small Stall (Easy)</button>
            <button className="btn-press" style={styles.btn('#6BCBFF', '#47A0D1')} onClick={() => handleDifficultySelect('medium')}>Supermarket (Medium)</button>
            <button className="btn-press" style={styles.btn('#FF6B6B', '#D14747')} onClick={() => handleDifficultySelect('hard')}>Tech Store (Hard)</button>
            <button className="btn-press" style={styles.btn('#A78BFA', '#7C3AED')} onClick={() => handleDifficultySelect('extreme')}>Oil Tycoon (Extreme)</button>
          </div>
        </div>
      )}

      {gamePhase === 'help' && (
        <div style={styles.card}>
          <h2>{helpContent[helpPage].title}</h2>
          <div style={{ padding: '20px', backgroundColor: '#F0FFF4', borderRadius: '20px', border: '2px dashed #402E32', marginBottom: '1.5rem', minHeight: '80px' }}>
            {helpContent[helpPage].text}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {helpPage < helpContent.length - 1 ? (
              <button className="btn-press" style={styles.btn()} onClick={() => setHelpPage(h => h + 1)}>Next</button>
            ) : (
              <button className="btn-press" style={styles.btn('#22C55E', '#166534')} onClick={startGame}>Open Shop!</button>
            )}
          </div>
        </div>
      )}

      {gamePhase === 'playing' && (
        <div style={styles.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
            <span style={{ background: '#402E32', color: 'white', padding: '4px 12px', borderRadius: '10px' }}>Day {day}</span>
            <span style={{ fontWeight: 'bold', color: timeLeft < 30 ? '#EF4444' : '#402E32' }}>⏳ {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            <span style={{ fontWeight: 'bold', color: '#22C55E' }}>₦{profit.toLocaleString()}</span>
          </div>

          {activeTwist && (
            <div style={{ backgroundColor: '#FF6B6B', color: 'white', padding: '8px', borderRadius: '12px', marginBottom: '10px', border: '2px solid #402E32', fontSize: '0.8rem' }}>
              <b>{activeTwist.name}</b> {activeTwist.msg}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '10px' }}>
            <div style={{ background: '#FFF9E6', border: '2px solid #402E32', borderRadius: '15px', padding: '5px' }}>
              <small>Product</small><br/><b style={{fontSize: '0.85rem'}}>{currentEvent?.product}</b>
            </div>
            <div style={{ background: '#FFEDD5', border: '2px solid #402E32', borderRadius: '15px', padding: '5px' }}>
              <small>Cost Price</small><br/><b style={{fontSize: '0.85rem'}}>₦{currentEvent?.costPrice.toLocaleString()}</b>
            </div>
          </div>

          <div style={{ background: '#E3F4FF', border: '3px solid #402E32', padding: '12px', borderRadius: '20px', marginBottom: '1rem', textAlign: 'left' }}>
            <small style={{ fontWeight: 'bold', color: '#47A0D1' }}>MARKET NEWS</small>
            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem' }}>{currentEvent?.news}</p>
          </div>

          {!feedback ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {currentEvent?.priceOptions.map(p => (
                <button key={p} className="btn-press" style={styles.btn('#fff', '#ccc')} onClick={() => handlePricing(p)}>₦{p.toLocaleString()}</button>
              ))}
            </div>
          ) : (
            <div style={{ padding: '15px', borderRadius: '20px', border: '3px solid #402E32', background: feedback.gain > 0 ? '#DCFCE7' : '#FEE2E2' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>{feedback.gain > 0 ? "+" : ""}₦{feedback.gain.toLocaleString()}</h3>
              <p style={{ fontSize: '0.75rem', margin: 0 }}>{feedback.msg}</p>
            </div>
          )}

          <button 
            onClick={() => setShowQuitModal(true)} 
            style={{ marginTop: '1.2rem', background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Close Business (Quit)
          </button>
        </div>
      )}

      {showQuitModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.card}>
            <h3>Quit Game?</h3>
            <p>Your current profit will be lost!</p>
            <button className="btn-press" style={styles.btn('#FF6B6B', '#B91C1C')} onClick={resetToMenu}>Quit</button>
            <button className="btn-press" style={styles.btn('#fff', '#ccc')} onClick={() => setShowQuitModal(false)}>Continue</button>
          </div>
        </div>
      )}

      {gamePhase === 'gameOver' && (
        <div style={styles.card}>
          <h1>{profit > 0 ? "Time's Up!" : "Bankrupt!"}</h1>
          <div style={{ background: '#FFD93D', padding: '20px', borderRadius: '24px', border: '3px solid #402E32', marginBottom: '1.5rem' }}>
            <small>Final Profit</small>
            <h2 style={{ fontSize: '2rem' }}>₦{profit.toLocaleString()}</h2>
          </div>
          <button className="btn-press" style={styles.btn()} onClick={() => setGamePhase('onboarding')}>Main Menu</button>
        </div>
      )}
    </div>
  );
};

export default NairaTycoon;