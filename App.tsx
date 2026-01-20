
import React, { useState, useCallback, useEffect } from 'react';
import { GAMES } from './constants';
import { Game, GameType, GameResult, HighScoresMap } from './types';
import GameCard from './components/GameCard';
import TicTacToe from './components/games/TicTacToe';
import SnakeGame from './components/games/SnakeGame';
import MemoryMatch from './components/games/MemoryMatch';
import ReactionDuel from './components/games/ReactionDuel';
import { getGeminiCommentary } from './services/geminiService';
import { scoreService } from './services/scoreService';

const App: React.FC = () => {
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [commentary, setCommentary] = useState<string>('');
  const [isLoadingCommentary, setIsLoadingCommentary] = useState(false);
  const [highScores, setHighScores] = useState<HighScoresMap>(scoreService.getHighScores());

  const selectedGame = GAMES.find(g => g.id === selectedGameId);

  const handleGameComplete = useCallback(async (winner: string, score?: number) => {
    if (!selectedGame) return;
    
    let isNewRecord = false;
    if (score !== undefined) {
      isNewRecord = scoreService.saveScore(selectedGame.id, score);
      // Refresh local state
      setHighScores(scoreService.getHighScores());
    }

    setIsLoadingCommentary(true);
    const result: GameResult = {
      gameName: selectedGame.name,
      winner,
      score,
      isNewRecord
    };
    
    const text = await getGeminiCommentary(result);
    setCommentary(text);
    setIsLoadingCommentary(false);
  }, [selectedGame]);

  const renderGame = () => {
    switch (selectedGameId) {
      case 'tic-tac-toe': return <TicTacToe onComplete={handleGameComplete} />;
      case 'snake': return <SnakeGame onComplete={handleGameComplete} />;
      case 'memory': return <MemoryMatch onComplete={handleGameComplete} />;
      case 'reaction': return <ReactionDuel onComplete={handleGameComplete} />;
      default: return null;
    }
  };

  const resetSelection = () => {
    setSelectedGameId(null);
    setCommentary('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-4 py-3 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetSelection}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-xl">🕹️</div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Arcade<span className="text-indigo-600">Mini</span></h1>
          </div>
          <nav className="hidden sm:flex items-center gap-6">
            <button onClick={resetSelection} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Inicio</button>
            <div className="flex items-center gap-1 text-xs font-bold text-indigo-500 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
               <span className="animate-pulse">●</span> AI ACTIVE
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-8">
        {!selectedGameId ? (
          <>
            <div className="mb-10 text-center sm:text-left">
              <h2 className="text-3xl font-black text-slate-800 mb-2">¡Bienvenido al Arcade!</h2>
              <p className="text-slate-500 max-w-xl">Supera tus récords personales y conviértete en una leyenda local.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {GAMES.map(game => (
                <GameCard key={game.id} game={game} onSelect={setSelectedGameId} />
              ))}
            </div>
            
            {/* Leaderboard Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                    <span className="text-2xl">🏆</span> Salón de la Fama
                  </h3>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tus Mejores Puntuaciones</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {GAMES.filter(g => g.type === GameType.SOLO).map(game => {
                     const scoreData = highScores[game.id];
                     return (
                       <div key={game.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                         <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 ${game.color} rounded-xl flex items-center justify-center text-2xl`}>
                              {game.icon}
                            </div>
                            <div>
                               <p className="font-bold text-slate-800">{game.name}</p>
                               <p className="text-xs text-slate-400">{scoreData ? `Logrado el ${scoreData.date}` : 'Aún sin récord'}</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-2xl font-black text-indigo-600">{scoreData?.score || 0}</p>
                            <p className="text-[10px] font-bold text-indigo-300 uppercase">PTS</p>
                         </div>
                       </div>
                     );
                   })}
                </div>
                
                {Object.keys(highScores).length === 0 && (
                  <p className="text-center py-8 text-slate-400 italic">Juega una partida para empezar a llenar tu Salón de la Fama.</p>
                )}
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
              <button 
                onClick={resetSelection}
                className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold text-sm transition-colors group"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span> Volver al menú
              </button>
              <div className="text-right">
                <h2 className="text-2xl font-black text-slate-800">{selectedGame?.name}</h2>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedGame?.type}</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-10 mb-8 min-h-[400px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              {renderGame()}
            </div>

            {(isLoadingCommentary || commentary) && (
              <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl relative overflow-hidden transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                <div className="absolute top-0 right-0 p-3 opacity-10 text-6xl">🤖</div>
                <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                   {isLoadingCommentary ? 'El comentarista está analizando...' : 'Comentario Pro'}
                   {isLoadingCommentary && <div className="w-3 h-3 bg-indigo-400 rounded-full animate-ping"></div>}
                </h4>
                {commentary && (
                  <p className="text-indigo-900 font-medium italic leading-relaxed">
                    "{commentary}"
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-20 text-center text-slate-400 text-xs px-4">
        <p>&copy; {new Date().getFullYear()} ArcadeMini. Tus datos se guardan en este navegador.</p>
      </footer>
    </div>
  );
};

export default App;
