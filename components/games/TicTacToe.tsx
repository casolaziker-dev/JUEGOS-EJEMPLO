
import React, { useState } from 'react';

interface TicTacToeProps {
  onComplete: (winner: string) => void;
}

const TicTacToe: React.FC<TicTacToeProps> = ({ onComplete }) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return squares.every(sq => sq) ? 'Empate' : null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const newBoard = board.slice();
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
    
    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      onComplete(gameWinner === 'Empate' ? 'Es un empate' : `Jugador ${gameWinner}`);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-center">
        {!winner ? (
          <p className="text-xl font-semibold text-slate-700">
            Turno de: <span className={isXNext ? 'text-blue-500' : 'text-red-500'}>{isXNext ? 'X' : 'O'}</span>
          </p>
        ) : (
          <p className="text-2xl font-bold text-slate-800">
            {winner === 'Empate' ? '¡Empate!' : `¡Ganó ${winner}!`}
          </p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3 bg-slate-200 p-3 rounded-xl shadow-inner">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`w-20 h-20 md:w-24 md:h-24 bg-white rounded-lg flex items-center justify-center text-4xl font-black transition-all hover:bg-slate-50 active:scale-95 ${cell === 'X' ? 'text-blue-500' : 'text-red-500'}`}
          >
            {cell}
          </button>
        ))}
      </div>
      {winner && (
        <button 
          onClick={() => { setBoard(Array(9).fill(null)); setWinner(null); setIsXNext(true); }}
          className="mt-8 px-6 py-2 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors"
        >
          Reiniciar
        </button>
      )}
    </div>
  );
};

export default TicTacToe;
