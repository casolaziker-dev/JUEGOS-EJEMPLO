
import React, { useState, useEffect } from 'react';
import { scoreService } from '../../services/scoreService';

interface MemoryMatchProps {
  onComplete: (winner: string, score: number) => void;
}

const EMOJIS = ['🚀', '🍕', '🎸', '🍦', '🦁', '🏀', '🚗', '🥑'];
const SHUFFLED = () => [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);

const MemoryMatch: React.FC<MemoryMatchProps> = ({ onComplete }) => {
  const [cards, setCards] = useState(SHUFFLED());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  
  const bestScore = scoreService.getHighScore('memory');
  const currentScore = Math.max(0, 2000 - (moves * 40));

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || solved.includes(index) || flipped.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setSolved([...solved, ...newFlipped]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0) {
      onComplete("¡Completado!", currentScore);
    }
  }, [solved, cards.length, currentScore, onComplete]);

  const reset = () => {
    setCards(SHUFFLED());
    setFlipped([]);
    setSolved([]);
    setMoves(0);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full max-w-[320px] mb-6 font-bold text-slate-700">
        <div className="flex flex-col">
          <span className="text-xs uppercase text-slate-400">Movimientos</span>
          <span className="text-xl">{moves}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase text-slate-400">Puntos</span>
          <span className="text-xl text-purple-600">{currentScore}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase text-slate-400">Mejor</span>
          <span className="text-xl text-indigo-600">🏆 {Math.max(currentScore, bestScore)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-3 max-w-sm">
        {cards.map((emoji, i) => (
          <button
            key={i}
            onClick={() => handleFlip(i)}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-xl text-3xl flex items-center justify-center transition-all duration-300 transform ${
              flipped.includes(i) || solved.includes(i)
                ? 'bg-white rotate-0 shadow-sm border-2 border-purple-200'
                : 'bg-purple-600 rotate-180 shadow-md border-2 border-purple-700'
            }`}
          >
            {(flipped.includes(i) || solved.includes(i)) ? emoji : '?'}
          </button>
        ))}
      </div>
      {solved.length === cards.length && (
        <button 
          onClick={reset}
          className="mt-8 px-8 py-3 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 shadow-lg"
        >
          Reiniciar
        </button>
      )}
    </div>
  );
};

export default MemoryMatch;
