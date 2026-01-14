import React, { useState } from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';
import { ChefHat } from 'lucide-react';

interface RecipeListProps {
    recipes: Recipe[];
    onCook: (recipe: Recipe) => void;
    onReset: () => void;
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, onCook, onReset }) => {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const toggleExpand = (id: string) => {
        setExpandedId(prev => (prev === id ? null : id));
    };

    return (
        <div className="w-full h-full flex flex-col pb-20 overflow-y-auto scrollbar-hide px-1">
            <div className="flex justify-between items-center mb-6 mt-2">
                <div>
                    <h2 className="text-2xl font-serif font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-orange-200 to-amber-100">
                        Chef Suggestions
                    </h2>
                    <p className="text-sm text-slate-400">Found {recipes.length} recipes for you</p>
                </div>
            </div>

            <div className="flex flex-col gap-6 pb-24">
                {recipes.map((recipe) => (
                    <div key={recipe.id} className="w-full">
                        <RecipeCard
                            recipe={recipe}
                            onCook={onCook}
                            expanded={expandedId === recipe.id}
                            onToggle={() => toggleExpand(recipe.id)}
                        />
                    </div>
                ))}
            </div>

            <button
                onClick={onReset}
                className="mt-auto mx-auto text-slate-400 text-sm hover:text-white flex items-center gap-2 pb-8 mb-8"
            >
                <ChefHat size={14} /> Scan Different Ingredients
            </button>
        </div>
    );
};

export default RecipeList;
