import { useState, useEffect, useRef } from 'react';
import JumpScare from '../components/JumpScare';

const CARDS = ['🧠', '👁️', '🧬', '🔬', '🧩', '⚡', '💡', '🎯', '🧭', '⚖️'];
const createDeck = () => [...CARDS, ...CARDS].sort(() => Math.random() - 0.5);

type GameState = 'idle' | 'showing' | 'playing';

export default function MemoryGame() {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<GameState>('idle');
  const [scare, setScare] = useState(false);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  
  // New states for realism
  const [showIntro, setShowIntro] = useState(true);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [isHintActive, setIsHintActive] = useState(false);
  const bgmRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setCards(createDeck());
  }, []);

  useEffect(() => {
    if (gameState !== 'playing' || scare) return;
    
    if (timeLeft <= 0) {
      setScare(true);
      return;
    }
    
    // Randomly trigger scare when time is almost up (last 10 seconds)
    if (timeLeft <= 10 && Math.random() > 0.9) {
      setScare(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState, scare]);

  const handleStartIntro = () => {
    setShowIntro(false);
    if (bgmRef.current) {
      bgmRef.current.volume = 0.4;
      bgmRef.current.play().catch(e => console.log("Audio play failed", e));
    }
  };

  const startGame = () => {
    setGameState('showing');
    // Show all cards initially
    setFlipped(cards.map((_, i) => i));
    
    // Hide them after 3 seconds and start the game
    setTimeout(() => {
      setFlipped([]);
      setGameState('playing');
    }, 3000);
  };

  const triggerHint = () => {
    if (hintsLeft > 0 && !isHintActive && gameState === 'playing') {
      setHintsLeft(h => h - 1);
      setIsHintActive(true);
      // Show all unmatched cards for 1.5 seconds
      setTimeout(() => setIsHintActive(false), 1500);
    }
  };

  const handleCardClick = (index: number) => {
    if (gameState !== 'playing' || isHintActive) return;
    if (matched.includes(index)) return;
    if (flipped.includes(index)) return;

    let currentFlipped = flipped;

    // If 2 cards are already flipped, close them immediately to allow fast clicking
    if (currentFlipped.length === 2) {
      if (timeoutId) clearTimeout(timeoutId);
      currentFlipped = [];
      setFlipped([]);
    }

    const newFlipped = [...currentFlipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, ...newFlipped]);
        setScore(s => s + 150); // Add score for correct match
        setFlipped([]);
        
        // If all matched, trigger scare slightly after
        if (matched.length + 2 === cards.length) {
          setTimeout(() => setScare(true), 800);
        }
      } else {
        const id = setTimeout(() => {
          setFlipped(prev => {
            if (prev.length === 2 && prev[0] === newFlipped[0] && prev[1] === newFlipped[1]) {
              return [];
            }
            return prev;
          });
        }, 1000);
        setTimeoutId(id);
      }
    }
  };

  return (
    <div className="flex-grow bg-[#f4f7f6] text-slate-800 flex flex-col items-center py-8 px-4 relative font-sans">
      {/* Background Music - Ambient Coffee Shop / Focus sound */}
      <audio ref={bgmRef} src="https://actions.google.com/sounds/v1/ambiences/coffee_shop.ogg" loop preload="auto" />

      {/* Intro Popup */}
      {showIntro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl text-center animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🧠
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Penilaian Memori Kognitif</h2>
            <p className="text-slate-600 mb-6 leading-relaxed text-sm">
              Ini bukan sekadar game. Penilaian ini dirancang untuk mengukur retensi memori jangka pendek dan kemampuan pengenalan pola Anda.
              <br/><br/>
              Pastikan Anda berada di lingkungan yang tenang. Audio latar akan diputar untuk membantu Anda fokus.
            </p>
            <button 
              onClick={handleStartIntro}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Saya Mengerti, Lanjutkan
            </button>
          </div>
        </div>
      )}

      <div className="max-w-3xl w-full bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 border-b border-slate-100 pb-4 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Tes Memori Kognitif</h1>
            <p className="text-sm text-slate-500">Penilaian retensi visual terstandarisasi</p>
          </div>
          <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-left sm:text-right">
              <div className="text-xs font-medium text-slate-500 mb-1">BANTUAN</div>
              <button 
                onClick={triggerHint}
                disabled={hintsLeft === 0 || gameState !== 'playing' || isHintActive}
                className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-200 transition-colors"
              >
                💡 {hintsLeft} Tersisa
              </button>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-slate-500 mb-1">SKOR</div>
              <div className="text-2xl font-bold text-indigo-600 leading-none">{score}</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center space-x-2">
              <div className="text-sm font-medium text-slate-500">SISA WAKTU</div>
              <div className={`text-xl font-mono font-bold ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-slate-700'}`}>
                00:{timeLeft.toString().padStart(2, '0')}
              </div>
            </div>
            
            {gameState === 'idle' && !showIntro && (
              <button 
                onClick={startGame}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Mulai Penilaian
              </button>
            )}
            {gameState === 'showing' && (
              <div className="text-indigo-600 font-medium animate-pulse text-sm sm:text-base">
                Hafalkan polanya...
              </div>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 10 ? 'bg-red-500' : 'bg-indigo-500'}`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            />
          </div>
        </div>

        {/* 20 Cards Grid (4 cols on mobile, 5 cols on larger screens) */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || matched.includes(index) || (isHintActive && !matched.includes(index));
            return (
              <div 
                key={index}
                onClick={() => handleCardClick(index)}
                className={`aspect-square rounded-xl cursor-pointer transition-all duration-300 transform perspective-1000 ${
                  isFlipped ? 'bg-indigo-50 border-2 border-indigo-200 rotate-y-180' : 'bg-slate-100 border-2 border-slate-200 hover:bg-slate-200'
                } flex items-center justify-center text-2xl sm:text-3xl shadow-sm`}
              >
                <div className={`transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0'}`}>
                  {card}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <JumpScare active={scare} />
    </div>
  );
}
