import React, { useState } from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';
import { X, Heart, ArrowRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RecipeSwipeProps {
  recipes: Recipe[];
  onCook: (recipe: Recipe) => void;
  onReset: () => void;
}

const RecipeSwipe: React.FC<RecipeSwipeProps> = ({ recipes, onCook, onReset }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null);

  // Completed State
  if (currentIndex >= recipes.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center p-6 animate-fade-in">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <RotateCcw className="text-slate-400" size={24} />
        </div>
        <h2 className="text-2xl font-serif font-bold text-white mb-2">That's all for now</h2>
        <p className="text-slate-400 mb-6 text-sm">Want to try identifying ingredients again?</p>
        <button 
          onClick={onReset}
          className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white font-medium hover:bg-slate-700 transition-colors flex items-center gap-2"
        >
          Try Different Ingredients
        </button>
      </div>
    );
  }

  const handleSwipe = (dir: 'left' | 'right') => {
    setExitDirection(dir);
    
    // Slight delay for animation to play
    setTimeout(() => {
      if (dir === 'right') {
        onCook(recipes[currentIndex]);
      } else {
        setCurrentIndex(prev => prev + 1);
        setExitDirection(null);
      }
    }, 200);
  };

  const currentRecipe = recipes[currentIndex];
  const nextRecipe = recipes[currentIndex + 1];

  return (
    <div className="relative w-full max-w-md mx-auto h-[650px] flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4 px-2">
         <h2 className="text-xl font-serif font-bold text-white">Suggested for You</h2>
         <span className="text-xs text-slate-400 bg-slate-800/80 px-2 py-1 rounded-full border border-white/5">
            {currentIndex + 1} / {recipes.length}
         </span>
      </div>

      {/* Card Stack */}
      <div className="relative flex-1 px-1">
        
        {/* Next Card (Background) */}
        {nextRecipe && (
            <div className="absolute top-0 left-0 w-full transform scale-[0.96] translate-y-3 opacity-60 z-0 grayscale-[0.5] blur-[1px]">
                <RecipeCard 
                    recipe={nextRecipe} 
                    onCook={() => {}} 
                    expanded={false} 
                    onToggle={() => {}} 
                />
            </div>
        )}

        {/* Active Card (Foreground) */}
        <AnimatePresence>
            <motion.div
                key={currentRecipe.id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, x: 0, rotate: 0 }}
                exit={{ 
                    x: exitDirection === 'left' ? -200 : 200, 
                    rotate: exitDirection === 'left' ? -20 : 20, 
                    opacity: 0 
                }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 w-full z-10"
            >
                <RecipeCard 
                    recipe={currentRecipe} 
                    onCook={() => handleSwipe('right')}
                    expanded={true} 
                    onToggle={() => {}} 
                />
            </motion.div>
        </AnimatePresence>
      </div>

      {/* Tinder Actions */}
      <div className="flex justify-center items-center gap-8 mt-4 pb-4">
        <button 
          onClick={() => handleSwipe('left')}
          className="w-14 h-14 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-red-500 shadow-lg active:scale-95 transition-all hover:bg-red-500/10 hover:border-red-500/50"
        >
          <X size={28} />
        </button>

        <button 
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-green-500 to-emerald-600 flex items-center justify-center text-white shadow-xl shadow-green-900/30 active:scale-95 transition-all hover:scale-105"
        >
            <Heart size={32} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default RecipeSwipe;