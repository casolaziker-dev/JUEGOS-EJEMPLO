
import { Game, GameType } from './types';

export const GAMES: Game[] = [
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe',
    description: 'The classic 3-in-a-row challenge.',
    type: GameType.TWO_PLAYER,
    color: 'bg-blue-500',
    icon: '❌'
  },
  {
    id: 'snake',
    name: 'Snake',
    description: 'Eat, grow, and don\'t hit the walls!',
    type: GameType.SOLO,
    color: 'bg-emerald-500',
    icon: '🐍'
  },
  {
    id: 'memory',
    name: 'Memory Match',
    description: 'Find all the matching pairs.',
    type: GameType.SOLO,
    color: 'bg-purple-500',
    icon: '🧩'
  },
  {
    id: 'reaction',
    name: 'Reaction Duel',
    description: 'Be the fastest to tap when it turns red!',
    type: GameType.TWO_PLAYER,
    color: 'bg-amber-500',
    icon: '⚡'
  }
];
