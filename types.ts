
export enum GameType {
  SOLO = 'Solo',
  TWO_PLAYER = '2 Players'
}

export interface Game {
  id: string;
  name: string;
  description: string;
  type: GameType;
  color: string;
  icon: string;
}

export interface GameResult {
  gameName: string;
  winner: string;
  score?: number;
  isNewRecord?: boolean;
}

export interface HighScore {
  score: number;
  date: string;
}

export type HighScoresMap = Record<string, HighScore>;
