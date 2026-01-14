import React from 'react';
import { UserStats } from '../types';
import { Leaf, IndianRupee, Trophy, TrendingUp, ChefHat } from 'lucide-react';

interface GreenScoreProps {
    stats: UserStats;
}

const GreenScore: React.FC<GreenScoreProps> = ({ stats }) => {
    return (
        <div className="w-full glass-panel rounded-3xl p-5 mb-8 relative overflow-hidden border border-white/5 shadow-2xl shadow-primary-900/20 group">
            {/* Background Decorative Blob */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-primary-500/20 transition-all duration-1000"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-green-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-green-500/20 transition-all duration-1000"></div>

            <div className="flex items-center justify-between mb-5 relative z-10">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                        <Trophy className="text-yellow-400 w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-white text-base font-serif tracking-wide">Green Score</h3>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-green-400 font-mono bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20 animate-pulse">
                    <TrendingUp size={10} />
                    <span>TOP 10% SAVER</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                {/* Waste Stats */}
                <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center hover:border-green-500/30 transition-colors">
                    <div className="mb-2 p-2 rounded-full bg-green-500/10">
                        <Leaf className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="text-2xl font-black text-white tracking-tight">
                        {stats.totalWasteSavedGrams >= 1000
                            ? `${(stats.totalWasteSavedGrams / 1000).toFixed(1)}kg`
                            : `${stats.totalWasteSavedGrams}g`
                        }
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Food Saved</span>
                </div>

                {/* Money Stats */}
                <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center hover:border-amber-500/30 transition-colors">
                    <div className="mb-2 p-2 rounded-full bg-amber-500/10">
                        <IndianRupee className="w-5 h-5 text-amber-400" />
                    </div>
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-300 to-orange-500 tracking-tight">
                        ₹{stats.totalMoneySavedRupees}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Money Saved</span>
                </div>
            </div>

            <div className="mt-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 shadow-sm transition-transform hover:scale-105">
                    <ChefHat size={14} className="text-primary-400" />
                    <span>Total Impact: <span className="text-white font-bold">{stats.recipesCooked}</span> Meals Cooked</span>
                </div>
            </div>
        </div>
    );
};

export default GreenScore;