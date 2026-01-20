
import { HighScoresMap, HighScore } from '../types';

const STORAGE_KEY = 'arcade_mini_high_scores';

export const scoreService = {
  getHighScores: (): HighScoresMap => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  },

  getHighScore: (gameId: string): number => {
    const scores = scoreService.getHighScores();
    return scores[gameId]?.score || 0;
  },

  saveScore: (gameId: string, score: number): boolean => {
    const scores = scoreService.getHighScores();
    const currentBest = scores[gameId]?.score || 0;

    if (score > currentBest) {
      scores[gameId] = {
        score,
        date: new Date().toLocaleDateString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
      return true; // New record
    }
    return false;
  }
};
