import React, { useState, useEffect } from 'react';
import { AppView, Ingredient, Recipe, UserStats, HealthFilter, ChefPersona } from './types';
import CameraInput from './components/CameraInput';
import IngredientEditor from './components/IngredientEditor';
import RecipeList from './components/RecipeList';
import GreenScore from './components/GreenScore';
import CookingMode from './components/CookingMode';
import ScanningOverlay from './components/ScanningOverlay';
import Confetti from './components/Confetti';
import { analyzeImageForIngredients, generateRecipesFromIngredients } from './services/geminiService';
import { ChefHat, ArrowLeft, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [view, setView] = useState<AppView>('LANDING');
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string>('');
  const [healthFilter, setHealthFilter] = useState<HealthFilter>('None');
  const [persona, setPersona] = useState<ChefPersona>('Professional');
  const [scannedImage, setScannedImage] = useState<string>('');
  const [showConfetti, setShowConfetti] = useState(false);

  // Persist stats in local storage with error handling
  const [stats, setStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem('smartChefStats');
      return saved ? JSON.parse(saved) : { totalWasteSavedGrams: 0, totalMoneySavedRupees: 0, recipesCooked: 0, donationsMade: 0 };
    } catch (e) {
      console.error("Failed to parse saved stats:", e);
      return { totalWasteSavedGrams: 0, totalMoneySavedRupees: 0, recipesCooked: 0, donationsMade: 0 };
    }
  });

  useEffect(() => {
    localStorage.setItem('smartChefStats', JSON.stringify(stats));
  }, [stats]);

  // Handlers
  const handleImageSelected = async (base64: string) => {
    setScannedImage(base64);
    setView('ANALYZING');
    setLoadingMsg('Initializing JARVIS Vision...');

    try {
      // Artificial delay to show off the JARVIS animation (UX trick)
      const minTime = new Promise(resolve => setTimeout(resolve, 3000));
      const analysis = analyzeImageForIngredients(base64);

      const [_, detected] = await Promise.all([minTime, analysis]);

      setIngredients(detected);
      setView('INGREDIENT_EDIT');
    } catch (error) {
      alert("Failed to analyze image. Please try again.");
      setView('LANDING');
    }
  };

  const handleConfirmIngredients = async () => {
    setView('GENERATING');
    setLoadingMsg('');

    try {
      const generatedRecipes = await generateRecipesFromIngredients(ingredients, healthFilter, persona);
      setRecipes(generatedRecipes);
      setView('RECIPES');
    } catch (error) {
      alert("Failed to generate recipes. Please try again.");
      setView('INGREDIENT_EDIT');
    }
  };

  const handleDonate = () => {
    alert("Thank you! Connecting you to local NGOs (Feeding India/Robin Hood Army). Map view opening...");
    setStats(prev => ({
      ...prev,
      donationsMade: prev.donationsMade + 1
    }));
  };

  const handleCook = (recipe: Recipe) => {
    setActiveRecipe(recipe);
    setView('COOKING_MODE');
  };

  const finishCooking = () => {
    setShowConfetti(true);
    if (activeRecipe) {
      setStats(prev => ({
        ...prev,
        totalWasteSavedGrams: prev.totalWasteSavedGrams + activeRecipe.wasteSavedGrams,
        totalMoneySavedRupees: prev.totalMoneySavedRupees + activeRecipe.moneySavedRupees,
        recipesCooked: prev.recipesCooked + 1
      }));
    }
    setView('LANDING');
    setRecipes([]);
    setIngredients([]);
    setActiveRecipe(null);
    setScannedImage('');

    // Stop confetti after 5 seconds
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const resetApp = () => {
    setIngredients([]);
    setRecipes([]);
    setActiveRecipe(null);
    setView('LANDING');
    setScannedImage('');
  };

  // Render Views
  const renderContent = () => {
    switch (view) {
      case 'LANDING':
        return (
          <>
            <GreenScore stats={stats} />
            <div className="flex-1 flex flex-col items-center justify-center min-h-[40vh]">
              <h1 className="text-4xl font-serif font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-200 mb-2">
                SmartChef AI
              </h1>
              <p className="text-slate-400 text-center max-w-xs mb-10">
                Turn your fridge chaos into delicious Indian meals.
              </p>
              <CameraInput
                onImageSelected={handleImageSelected}
                isProcessing={false}
              />
            </div>
          </>
        );

      case 'ANALYZING':
        return <ScanningOverlay imageSrc={scannedImage} stage="ANALYZING" />;

      case 'GENERATING':
        return <ScanningOverlay imageSrc={scannedImage} stage="GENERATING" />;

      case 'INGREDIENT_EDIT':
        return (
          <IngredientEditor
            ingredients={ingredients}
            setIngredients={setIngredients}
            healthFilter={healthFilter}
            setHealthFilter={setHealthFilter}
            persona={persona}
            setPersona={setPersona}
            onConfirm={handleConfirmIngredients}
            onCancel={resetApp}
            onDonate={handleDonate}
          />
        );

      case 'RECIPES':
        return (
          <div className="pb-20 h-full flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <button onClick={() => setView('INGREDIENT_EDIT')} className="p-2 -ml-2 text-slate-400 hover:text-white">
                <ArrowLeft size={20} />
              </button>
            </div>

            {/* Scrollable List View */}
            <RecipeList
              recipes={recipes}
              onCook={handleCook}
              onReset={resetApp}
            />
          </div>
        );

      case 'COOKING_MODE':
        if (!activeRecipe) return null;
        return (
          <CookingMode
            recipe={activeRecipe}
            onClose={finishCooking}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-primary-500/30 overflow-hidden">
      {showConfetti && <Confetti />}

      <div className="max-w-md mx-auto min-h-screen p-6 flex flex-col relative z-10 glass-panel border-x border-white/5 shadow-2xl">
        {/* Ambient Background Blobs */}
        <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-spin-slow"></div>
        <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/20 rounded-full blur-[120px] -z-10 animate-spin-reverse-slow"></div>
        <div className="fixed top-[40%] left-[30%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>

        {renderContent()}
      </div>
    </div>
  );
};

export default App;