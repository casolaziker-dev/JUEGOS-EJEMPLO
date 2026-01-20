
import React, { useState, useEffect, useCallback } from 'react';

interface ReactionDuelProps {
  onComplete: (winner: string) => void;
}

const ReactionDuel: React.FC<ReactionDuelProps> = ({ onComplete }) => {
  const [gameState, setGameState] = useState<'idle' | 'waiting' | 'active' | 'finished'>('idle');
  const [winner, setWinner] = useState<number | null>(null);
  const [startTime, setStartTime] = useState(0);

  const startGame = () => {
    setGameState('waiting');
    setWinner(null);
    const delay = 2000 + Math.random() * 3000;
    setTimeout(() => {
      setGameState('active');
      setStartTime(Date.now());
    }, delay);
  };

  const handleTap = (player: number) => {
    if (gameState === 'waiting') {
      // Early tap penalty
      setWinner(player === 1 ? 2 : 1);
      setGameState('finished');
      onComplete(`Jugador ${player === 1 ? 2 : 1} (por falta)`);
      return;
    }
    if (gameState === 'active') {
      const time = Date.now() - startTime;
      setWinner(player);
      setGameState('finished');
      onComplete(`Jugador ${player} (${time}ms)`);
    }
  };

  return (
    <div className="w-full h-[500px] flex flex-col rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
      <div 
        className={`flex-1 flex items-center justify-center transition-colors cursor-pointer select-none active:opacity-90 ${
          gameState === 'active' ? 'bg-red-500' : 'bg-blue-500'
        }`}
        onClick={() => handleTap(1)}
      >
        <div className="text-white text-center transform -rotate-180">
          <p className="text-sm font-bold opacity-50 mb-2 uppercase">Jugador 1</p>
          <p className="text-3xl font-black">
            {gameState === 'idle' ? 'TOCA PARA EMPEZAR' : gameState === 'waiting' ? '¡ESPERA!' : gameState === 'active' ? '¡YA!' : winner === 1 ? '¡GANASTE!' : 'PERDISTE'}
          </p>
        </div>
      </div>

      {gameState === 'idle' && (
        <div className="h-16 bg-white flex items-center justify-center border-y border-slate-100">
           <button onClick={startGame} className="font-black text-slate-800 tracking-widest uppercase hover:scale-105 transition-transform">INICIAR DUELO</button>
        </div>
      )}

      <div 
        className={`flex-1 flex items-center justify-center transition-colors cursor-pointer select-none active:opacity-90 ${
          gameState === 'active' ? 'bg-red-500' : 'bg-orange-500'
        }`}
        onClick={() => handleTap(2)}
      >
        <div className="text-white text-center">
          <p className="text-sm font-bold opacity-50 mb-2 uppercase">Jugador 2</p>
          <p className="text-3xl font-black">
             {gameState === 'idle' ? 'TOCA PARA EMPEZAR' : gameState === 'waiting' ? '¡ESPERA!' : gameState === 'active' ? '¡YA!' : winner === 2 ? '¡GANASTE!' : 'PERDISTE'}
          </p>
        </div>
      </div>
      
      {gameState === 'finished' && (
        <button 
          onClick={startGame}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-3 rounded-full shadow-2xl font-bold text-slate-800 hover:scale-110 transition-transform"
        >
          REINTENTAR
        </button>
      )}
    </div>
  );
};

export default ReactionDuel;
