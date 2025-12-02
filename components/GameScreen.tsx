import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Item, GameStats } from '../types';
import { ITEMS, GAME_DURATION } from '../constants';

interface GameScreenProps {
  onGameOver: (stats: GameStats) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onGameOver }) => {
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [currentHp, setCurrentHp] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [unwrappedItems, setUnwrappedItems] = useState<string[]>([]);
  
  // Track the current item
  const currentItem = ITEMS[currentItemIndex];
  
  // Refs for timer to avoid dependency loops
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize first item HP
  useEffect(() => {
    setCurrentHp(ITEMS[0].tapsRequired);
  }, []);

  // Timer Logic
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Check Game Over
  useEffect(() => {
    if (timeLeft === 0) {
      onGameOver({ score, itemsUnwrapped: unwrappedItems });
    }
  }, [timeLeft, onGameOver, score, unwrappedItems]);

  const handleTap = useCallback(() => {
    if (timeLeft === 0 || isAnimating) return;

    // Trigger visual shake
    const element = document.getElementById('game-item');
    if (element) {
      element.classList.remove('animate-shake');
      void element.offsetWidth; // trigger reflow
      element.classList.add('animate-shake');
    }

    // Reduce HP
    const newHp = currentHp - 1;
    setCurrentHp(newHp);

    if (newHp <= 0) {
      // Item Unwrapped!
      setIsAnimating(true);
      setScore((s) => s + 1);
      setUnwrappedItems((prev) => [...prev, currentItem.name]);

      // Small delay to show the unwrapped state
      setTimeout(() => {
        // Pick next random item
        const nextIndex = Math.floor(Math.random() * ITEMS.length);
        setCurrentItemIndex(nextIndex);
        setCurrentHp(ITEMS[nextIndex].tapsRequired);
        setIsAnimating(false);
      }, 300);
    }
  }, [timeLeft, isAnimating, currentHp, currentItem, unwrappedItems]);

  // Calculate progress percentage
  const progress = Math.max(0, ((currentItem.tapsRequired - currentHp) / currentItem.tapsRequired) * 100);

  return (
    <div className={`flex flex-col h-full w-full ${currentItem.colors.bg} transition-colors duration-300 relative overflow-hidden`}>
      {/* HUD */}
      <div className="flex justify-between items-center p-6 pt-10">
        <div className="flex flex-col">
          <span className="text-sm font-bold opacity-60 uppercase tracking-wider">Time</span>
          <span className={`text-4xl font-black ${timeLeft <= 5 ? 'text-red-600 animate-pulse' : 'text-gray-800'}`}>
            {timeLeft}s
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold opacity-60 uppercase tracking-wider">Score</span>
          <span className="text-4xl font-black text-gray-800">{score}</span>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        
        {/* Item Interaction Zone */}
        <button
          onClick={handleTap}
          className="relative group w-64 h-64 flex items-center justify-center focus:outline-none touch-manipulation"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <div 
            id="game-item"
            className={`text-[150px] transition-transform duration-100 ease-out cursor-pointer select-none
              ${currentHp <= 0 ? 'scale-110' : 'group-active:scale-90'}
            `}
          >
             {/* Show wrapped if HP > 0, else show unwrapped */}
            {currentHp > 0 ? currentItem.emojiWrapped : currentItem.emojiUnwrapped}
          </div>
          
          {/* Confetti effect when done (simplified via CSS bubbles) */}
          {currentHp <= 0 && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="absolute animate-ping text-4xl -top-10 left-0">✨</span>
                <span className="absolute animate-ping text-4xl top-0 -right-10 delay-75">✨</span>
                <span className="absolute animate-ping text-4xl -bottom-5 left-10 delay-150">✨</span>
             </div>
          )}
        </button>

        {/* Tap Prompt */}
        <div className="h-8 mt-4">
            {currentHp > 0 && (
                <p className="text-gray-400 font-bold animate-bounce text-sm uppercase tracking-widest">
                    Tap to Open!
                </p>
            )}
        </div>

      </div>

      {/* Progress Bar Footer */}
      <div className="w-full p-8 pb-12">
        <div className="w-full h-6 bg-white/50 rounded-full overflow-hidden shadow-inner border-2 border-white/60">
          <div 
            className={`h-full ${currentItem.colors.progress} transition-all duration-100 ease-out`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-center mt-2 font-bold text-gray-500 opacity-70">
            {currentItem.name}
        </div>
      </div>
    </div>
  );
};

export default GameScreen;