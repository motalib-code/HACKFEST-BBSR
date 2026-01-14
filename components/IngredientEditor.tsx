import React, { useState } from 'react';
import { Ingredient, Category, Freshness, HealthFilter, ChefPersona } from '../types';
import { Check, X, Sparkles, Heart, Gift, Plus, UserCircle2, ChevronDown, Leaf, AlertTriangle, AlertCircle } from 'lucide-react';

interface IngredientEditorProps {
  ingredients: Ingredient[];
  setIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
  healthFilter: HealthFilter;
  setHealthFilter: (filter: HealthFilter) => void;
  persona: ChefPersona;
  setPersona: (p: ChefPersona) => void;
  onConfirm: () => void;
  onCancel: () => void;
  onDonate: () => void;
}

const IngredientEditor: React.FC<IngredientEditorProps> = ({
  ingredients, setIngredients, healthFilter, setHealthFilter, persona, setPersona, onConfirm, onCancel, onDonate
}) => {
  const [newIngName, setNewIngName] = useState('');
  const [openFreshnessDropdown, setOpenFreshnessDropdown] = useState<number | null>(null);

  const toggleSelection = (index: number) => {
    const newIngredients = [...ingredients];
    newIngredients[index].selected = !newIngredients[index].selected;
    setIngredients(newIngredients);
  };

  const updateFreshness = (index: number, freshness: Freshness) => {
    const newIngredients = [...ingredients];
    newIngredients[index].freshness = freshness;
    setIngredients(newIngredients);
    setOpenFreshnessDropdown(null);
  };

  const addIngredient = () => {
    if (!newIngName.trim()) return;
    const newIng: Ingredient = {
      name: newIngName,
      category: Category.PANTRY,
      quantityEstimate: '1 unit',
      freshness: Freshness.FRESH,
      selected: true
    };
    setIngredients([...ingredients, newIng]);
    setNewIngName('');
  };

  const getFreshnessColor = (freshness: Freshness) => {
    switch (freshness) {
      case Freshness.USE_SOON: return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
      case Freshness.SPOILING: return 'text-red-400 border-red-500/30 bg-red-500/10';
      default: return 'text-green-400 border-green-500/30 bg-green-500/10';
    }
  };

  const getFreshnessIcon = (freshness: Freshness) => {
    switch (freshness) {
      case Freshness.USE_SOON: return <AlertTriangle size={10} />;
      case Freshness.SPOILING: return <AlertCircle size={10} />;
      default: return <Leaf size={10} />;
    }
  };

  const freshnessOptions: { value: Freshness; label: string; color: string }[] = [
    { value: Freshness.FRESH, label: 'Fresh', color: 'text-green-400 bg-green-500/20 hover:bg-green-500/30' },
    { value: Freshness.USE_SOON, label: 'Use Soon', color: 'text-yellow-400 bg-yellow-500/20 hover:bg-yellow-500/30' },
    { value: Freshness.SPOILING, label: 'Spoiling', color: 'text-red-400 bg-red-500/20 hover:bg-red-500/30' },
  ];

  const healthOptions: HealthFilter[] = [
    'None', 'Diabetic Friendly', 'Heart Healthy (Low Oil)', 'High Protein', 'Vegan', 'Jain (No Onion/Garlic)'
  ];

  const personas: { id: ChefPersona; icon: string; label: string }[] = [
    { id: 'Professional', icon: '👨‍🍳', label: 'Pro Chef' },
    { id: 'Desi Dadi', icon: '👵', label: 'Desi Dadi' },
    { id: 'Hostel Bro', icon: '🕶️', label: 'Hostel Bro' },
    { id: 'Regional Expert', icon: '🥘', label: 'Regional' },
    { id: 'Budget Cook', icon: '💰', label: 'Budget' },
    { id: 'Ayurvedic Healer', icon: '🌿', label: 'Ayurvedic' },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-white">Kitchen Inventory</h2>
          <p className="text-slate-400 text-sm">Review your items</p>
        </div>
        <button
          onClick={onDonate}
          className="bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-300 p-2 rounded-full transition-colors flex items-center gap-1 px-3 text-xs font-bold"
        >
          <Gift size={14} /> Donate
        </button>
      </div>

      {/* Manual Add Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newIngName}
          onChange={(e) => setNewIngName(e.target.value)}
          placeholder="Add missing item (e.g. 'Paneer')"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
          onKeyDown={(e) => e.key === 'Enter' && addIngredient()}
        />
        <button
          onClick={addIngredient}
          className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg border border-slate-700"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Ingredient List */}
      <div className="flex-1 overflow-y-auto space-y-2 pb-72 pr-1 scrollbar-hide">
        {ingredients.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            No ingredients detected. Add manually or scan again.
          </div>
        ) : (
          ingredients.map((item, idx) => (
            <div
              key={idx}
              onClick={() => toggleSelection(idx)}
              className={`flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer ${item.selected
                ? 'glass-card border-primary-500/50 shadow-md shadow-black/20'
                : 'glass-card border-slate-700/30 opacity-60'
                }`}
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  onClick={() => toggleSelection(idx)}
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${item.selected ? 'bg-primary-500 border-primary-500' : 'border-slate-600'
                    }`}>
                  {item.selected && <Check size={12} className="text-white" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-slate-200 flex items-center gap-2">
                    {item.name}
                  </h3>
                  <div className="flex gap-2 text-xs mt-0.5">
                    <span className="text-slate-500">{item.quantityEstimate}</span>
                  </div>
                </div>

                {/* Freshness Dropdown */}
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenFreshnessDropdown(openFreshnessDropdown === idx ? null : idx);
                    }}
                    className={`flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-lg border uppercase tracking-wider font-bold transition-all ${getFreshnessColor(item.freshness)} hover:opacity-80`}
                  >
                    {getFreshnessIcon(item.freshness)}
                    {item.freshness}
                    <ChevronDown size={10} className={`transition-transform ${openFreshnessDropdown === idx ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {openFreshnessDropdown === idx && (
                    <div className="absolute right-0 top-full mt-1 z-20 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden min-w-[100px]">
                      {freshnessOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={(e) => {
                            e.stopPropagation();
                            updateFreshness(idx, option.value);
                          }}
                          className={`w-full px-3 py-2 text-left text-xs font-medium flex items-center gap-2 transition-colors ${option.color} ${item.freshness === option.value ? 'bg-opacity-40' : ''}`}
                        >
                          {getFreshnessIcon(option.value)}
                          {option.label}
                          {item.freshness === option.value && <Check size={10} className="ml-auto" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {item.selected && (
                  <button
                    className="text-slate-500 hover:text-red-400 ml-1"
                    onClick={(e) => { e.stopPropagation(); toggleSelection(idx); }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Controls Overlay */}
      <div className="fixed bottom-0 left-0 right-0 p-4 pt-6 bg-gradient-to-t from-slate-950 via-slate-950 to-slate-950/0 pointer-events-none z-10">
        <div className="pointer-events-auto max-w-md mx-auto flex flex-col gap-3">

          {/* Persona Selector - Updated to Grid */}
          <div className="glass-card p-2 rounded-xl grid grid-cols-3 gap-2">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                className={`flex flex-col items-center py-2 rounded-lg transition-all border ${persona === p.id
                  ? 'bg-white/10 border-primary-500/50 text-white shadow-lg'
                  : 'border-transparent text-slate-500 hover:bg-white/5'
                  }`}
              >
                <span className="text-lg mb-0.5">{p.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Health Filter Selector */}
          <div className="glass-card p-3 rounded-xl">
            <div className="flex items-center gap-2 text-primary-400 mb-2 text-xs font-bold uppercase tracking-wider">
              <Heart size={12} /> Dietary Preference
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {healthOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setHealthFilter(opt)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${healthFilter === opt
                    ? 'bg-primary-600 text-white border-primary-500'
                    : 'bg-white/5 text-slate-400 border-transparent hover:bg-white/10'
                    }`}
                >
                  {opt === 'None' ? 'Standard' : opt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="w-1/3 py-3.5 rounded-xl bg-slate-800 text-slate-300 font-medium hover:bg-slate-700 transition-colors"
            >
              Retake
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-orange-600 text-white font-semibold hover:from-primary-500 hover:to-orange-500 shadow-lg shadow-orange-900/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              Generate Recipes <Sparkles size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientEditor;