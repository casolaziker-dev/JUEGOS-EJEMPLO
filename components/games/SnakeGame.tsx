
import React, { useState, useEffect, useCallback } from 'react';
import { scoreService } from '../../services/scoreService';

interface SnakeGameProps {
  onComplete: (winner: string, score: number) => void;
}

const GRID_SIZE = 15;
const INITIAL_SNAKE = [{ x: 7, y: 7 }];
const INITIAL_DIR = { x: 0, y: -1 };

const SnakeGame: React.FC<SnakeGameProps> = ({ onComplete }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [dir, setDir] = useState(INITIAL_DIR);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);
  
  const bestScore = scoreService.getHighScore('snake');

  const moveSnake = useCallback(() => {
    if (gameOver || paused) return;

    const newHead = {
      x: (snake[0].x + dir.x + GRID_SIZE) % GRID_SIZE,
      y: (snake[0].y + dir.y + GRID_SIZE) % GRID_SIZE
    };

    if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
      setGameOver(true);
      onComplete("Fin del juego", score);
      return;
    }

    const newSnake = [newHead, ...snake];

    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(s => s + 10);
      setFood({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      });
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, dir, food, gameOver, paused, score, onComplete]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (dir.y !== 1) setDir({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (dir.y !== -1) setDir({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (dir.x !== 1) setDir({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (dir.x !== -1) setDir({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dir]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIR);
    setGameOver(false);
    setScore(0);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full max-w-[300px] mb-4 font-bold text-slate-700">
        <div className="flex flex-col">
          <span className="text-xs uppercase text-slate-400">Puntos</span>
          <span className="text-xl">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase text-slate-400">Mejor</span>
          <span className="text-xl text-indigo-600">🏆 {Math.max(score, bestScore)}</span>
        </div>
      </div>

      <div 
        className="relative bg-slate-900 border-4 border-slate-700 rounded-lg overflow-hidden shadow-2xl"
        style={{ width: '300px', height: '300px', display: 'grid', gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i} 
              className={`w-full h-full border-[0.5px] border-slate-800/20 ${isHead ? 'bg-emerald-400' : isSnake ? 'bg-emerald-600/80' : isFood ? 'bg-red-500 rounded-full animate-pulse' : ''}`}
            />
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 md:hidden">
        <div />
        <button onClick={() => dir.y !== 1 && setDir({ x: 0, y: -1 })} className="p-4 bg-slate-200 rounded-xl">▲</button>
        <div />
        <button onClick={() => dir.x !== 1 && setDir({ x: -1, y: 0 })} className="p-4 bg-slate-200 rounded-xl">◀</button>
        <button onClick={() => dir.y !== -1 && setDir({ x: 0, y: 1 })} className="p-4 bg-slate-200 rounded-xl">▼</button>
        <button onClick={() => dir.x !== -1 && setDir({ x: 1, y: 0 })} className="p-4 bg-slate-200 rounded-xl">▶</button>
      </div>

      {gameOver && (
        <button 
          onClick={resetGame}
          className="mt-6 px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 shadow-lg animate-bounce"
        >
          Reintentar
        </button>
      )}
    </div>
  );
};

export default SnakeGame;
