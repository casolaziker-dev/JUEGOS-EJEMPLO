
import React from 'react';
import { Game, GameType } from '../types';
import { scoreService } from '../services/scoreService';

interface GameCardProps {
  game: Game;
  onSelect: (gameId: string) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onSelect }) => {
  const bestScore = scoreService.getHighScore(game.id);

  return (
    <div 
      onClick={() => onSelect(game.id)}
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden border border-slate-100 flex flex-col"
    >
      <div className={`h-32 ${game.color} flex items-center justify-center text-5xl group-hover:scale-110 transition-transform relative`}>
        {game.icon}
        {bestScore > 0 && (
          <div className="absolute bottom-2 right-2 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-black text-white flex items-center gap-1">
            🏆 {bestScore}
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-slate-800 text-lg leading-tight">{game.name}</h3>
          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${game.type === GameType.SOLO ? 'bg-indigo-100 text-indigo-700' : 'bg-orange-100 text-orange-700'}`}>
            {game.type}
          </span>
        </div>
        <p className="text-sm text-slate-500 line-clamp-2">{game.description}</p>
      </div>
    </div>
  );
};

export default GameCard;
