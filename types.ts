export enum UnitType {
  GRAMS = 'g',
  PIECES = 'pcs',
  CUPS = 'cups',
  TBSP = 'tbsp',
  TSP = 'tsp'
}

export enum Category {
  VEGETABLE = 'Vegetable',
  FRUIT = 'Fruit',
  DAIRY = 'Dairy',
  PANTRY = 'Pantry',
  PROTEIN = 'Protein',
  SPICE = 'Spice',
  UNKNOWN = 'Other'
}

export enum Freshness {
  FRESH = 'Fresh',
  USE_SOON = 'Use Soon',
  SPOILING = 'Spoiling'
}

export type HealthFilter = 'None' | 'Diabetic Friendly' | 'Heart Healthy (Low Oil)' | 'High Protein' | 'Vegan' | 'Jain (No Onion/Garlic)';

export type ChefPersona = 'Professional' | 'Desi Dadi' | 'Hostel Bro' | 'Regional Expert' | 'Budget Cook' | 'Ayurvedic Healer';

export interface Ingredient {
  name: string;
  category: string;
  quantityEstimate: string;
  freshness: Freshness; // AR Expiry Feature
  selected: boolean;
}

export interface RecipeStep {
  stepNumber: number;
  instruction: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  cookingTimeMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredientsUsed: string[];
  missingIngredients: string[];
  steps: RecipeStep[];
  calories: number;
  wasteSavedGrams: number;
  moneySavedRupees: number;
  tags: string[];
  healthTip?: string;
  playlistSuggestion: string; // Vibe Feature
  leftoverTip: string; // Sustainability Feature
  sources?: string[]; // Search Grounding Sources
  imageQuery?: string; // For generating/fetching images
}

export interface UserStats {
  totalWasteSavedGrams: number;
  totalMoneySavedRupees: number;
  recipesCooked: number;
  donationsMade: number;
}

export type AppView = 'LANDING' | 'ANALYZING' | 'INGREDIENT_EDIT' | 'GENERATING' | 'RECIPES' | 'COOKING_MODE';