import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';
import { GameState, GameStats } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [finalStats, setFinalStats] = useState<GameStats>({ score: 0, itemsUnwrapped: [] });

  const handleStartGame = () => {
    setGameState(GameState.PLAYING);
  };

  const handleGameOver = (stats: GameStats) => {
    setFinalStats(stats);
    setGameState(GameState.GAME_OVER);
  };

  const handleRestart = () => {
    setGameState(GameState.START);
    // Short delay before showing start screen reset if needed, but direct transition is snappier
  };

  return (
    <div className="w-full h-screen max-w-lg mx-auto bg-white sm:shadow-2xl sm:rounded-xl overflow-hidden relative">
      {gameState === GameState.START && (
        <StartScreen onStart={handleStartGame} />
      )}
      
      {gameState === GameState.PLAYING && (
        <GameScreen onGameOver={handleGameOver} />
      )}
      
      {gameState === GameState.GAME_OVER && (
        <ResultScreen stats={finalStats} onRestart={handleRestart} />
      )}
    </div>
  );
};

export default App;