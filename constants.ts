import { Item } from './types';

export const GAME_DURATION = 15; // seconds

export const ITEMS: Item[] = [
  {
    id: 'banana',
    name: 'Banana',
    emojiWrapped: '🍌',
    emojiUnwrapped: '🥣', // Peeled banana / sliced
    colors: { bg: 'bg-yellow-100', progress: 'bg-yellow-500' },
    tapsRequired: 5,
  },
  {
    id: 'candy',
    name: 'Candy',
    emojiWrapped: '🍬',
    emojiUnwrapped: '🍭',
    colors: { bg: 'bg-pink-100', progress: 'bg-pink-500' },
    tapsRequired: 3,
  },
  {
    id: 'orange',
    name: 'Orange',
    emojiWrapped: '🍊',
    emojiUnwrapped: '🟠', // Peeled section
    colors: { bg: 'bg-orange-100', progress: 'bg-orange-500' },
    tapsRequired: 8,
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    emojiWrapped: '🍫',
    emojiUnwrapped: '🤎',
    colors: { bg: 'bg-amber-100', progress: 'bg-amber-700' },
    tapsRequired: 6,
  },
  {
    id: 'egg',
    name: 'Egg',
    emojiWrapped: '🥚',
    emojiUnwrapped: '🍳',
    colors: { bg: 'bg-gray-100', progress: 'bg-yellow-400' },
    tapsRequired: 4,
  },
  {
    id: 'gift',
    name: 'Gift Box',
    emojiWrapped: '🎁',
    emojiUnwrapped: '🧸',
    colors: { bg: 'bg-red-100', progress: 'bg-red-600' },
    tapsRequired: 10,
  },
  {
    id: 'corn',
    name: 'Corn',
    emojiWrapped: '🌽',
    emojiUnwrapped: '🍿',
    colors: { bg: 'bg-green-100', progress: 'bg-yellow-300' },
    tapsRequired: 7,
  },
  {
    id: 'taco',
    name: 'Burrito',
    emojiWrapped: '🌯',
    emojiUnwrapped: '🌮',
    colors: { bg: 'bg-emerald-100', progress: 'bg-emerald-600' },
    tapsRequired: 6,
  },
];