import { useState, useEffect } from 'react';
import { supabase, Recipe, RecipeCategory } from '../lib/supabase';
import { ArrowLeft, Clock, Timer, TrendingUp } from 'lucide-react';

type RecipeListProps = {
  categoryId: string;
  categories: RecipeCategory[];
  onRecipeSelect: (recipeId: string) => void;
  onBack: () => void;
};

export function RecipeList({ categoryId, categories, onRecipeSelect, onBack }: RecipeListProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  const category = categories.find(c => c.id === categoryId);

  useEffect(() => {
    loadRecipes();
  }, [categoryId]);

  const loadRecipes = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('category_id', categoryId)
      .order('title');

    if (data) {
      setRecipes(data);
    }
    setLoading(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-amber-100 text-amber-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-amber-700 hover:text-amber-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Home</span>
      </button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{category?.name}</h1>
        <p className="text-lg text-gray-600">{category?.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <button
            key={recipe.id}
            onClick={() => onRecipeSelect(recipe.id)}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left group hover:scale-105"
          >
            <div className="h-48 bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
              <span className="text-6xl">🥛</span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
                  {recipe.difficulty.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">{recipe.yield_amount}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                {recipe.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.prep_time} min prep</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Timer className="w-4 h-4" />
                  <span>{recipe.fermentation_time} min ferment</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {recipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No recipes available in this category yet.</p>
        </div>
      )}
    </div>
  );
}
