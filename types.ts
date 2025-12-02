export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
}

export interface Item {
  id: string;
  name: string;
  emojiWrapped: string;
  emojiUnwrapped: string;
  colors: {
    bg: string;
    progress: string;
  };
  tapsRequired: number; // Difficulty (HP)
}

export interface GameStats {
  score: number;
  itemsUnwrapped: string[]; // List of names
}