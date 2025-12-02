import React, { useEffect, useState } from 'react';
import { GameStats } from '../types';
import { getGeminiAnalysis } from '../services/geminiService';

interface ResultScreenProps {
  stats: GameStats;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ stats, onRestart }) => {
  const [aiResult, setAiResult] = useState<{ title: string; description: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const result = await getGeminiAnalysis(stats.score, stats.itemsUnwrapped);
      setAiResult(result);
      setLoading(false);
    };

    fetchAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center bg-white space-y-6 overflow-y-auto">
      <div className="w-full max-w-md space-y-6">
        
        {/* Score Card */}
        <div className="bg-orange-50 rounded-3xl p-8 shadow-lg border-4 border-orange-100">
            <h2 className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Final Score</h2>
            <div className="text-7xl font-black text-orange-600 mb-2">
                {stats.score}
            </div>
            <p className="text-gray-400 text-sm">Items Unwrapped</p>
        </div>

        {/* AI Analysis Section */}
        <div className="min-h-[160px] flex items-center justify-center">
            {loading ? (
                <div className="flex flex-col items-center space-y-3">
                    <div className="w-8 h-8 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                    <p className="text-sm text-gray-400 font-medium animate-pulse">Consulting the Packaging Gods...</p>
                </div>
            ) : (
                <div className="space-y-3 pop-in">
                    <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-1">
                        AI Analysis
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 leading-tight">
                        {aiResult?.title}
                    </h3>
                    <p className="text-gray-600 font-medium leading-relaxed italic">
                        "{aiResult?.description}"
                    </p>
                </div>
            )}
        </div>

        {/* Item Grid (Mini) */}
        <div className="flex flex-wrap gap-2 justify-center opacity-50">
           {stats.itemsUnwrapped.slice(0, 10).map((item, i) => (
             <span key={i} className="bg-gray-100 px-2 py-1 rounded-md text-xs text-gray-600">
               {item}
             </span>
           ))}
           {stats.itemsUnwrapped.length > 10 && (
             <span className="text-xs text-gray-400 py-1">+{stats.itemsUnwrapped.length - 10} more</span>
           )}
        </div>

        {/* Action Button */}
        <button
            onClick={onRestart}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white text-xl font-bold py-4 rounded-2xl shadow-lg transform transition active:scale-95"
        >
            Play Again 🔄
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;