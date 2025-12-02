import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h1 className="text-5xl font-black text-orange-500 tracking-tight drop-shadow-sm">
          PEEL<br />RUSH
        </h1>
        <p className="text-gray-500 font-medium">Unwrap everything in 15 seconds!</p>
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-yellow-200 rounded-full animate-ping opacity-20"></div>
        <div className="text-9xl filter drop-shadow-xl animate-bounce">
          🍌
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-xs bg-orange-500 hover:bg-orange-600 text-white text-2xl font-bold py-4 rounded-2xl shadow-[0_6px_0_rgb(194,65,12)] active:shadow-[0_2px_0_rgb(194,65,12)] active:translate-y-1 transition-all"
      >
        START
      </button>
      
      <p className="text-xs text-gray-400 max-w-[200px]">
        Tap as fast as you can to unwrap the items!
      </p>
    </div>
  );
};

export default StartScreen;