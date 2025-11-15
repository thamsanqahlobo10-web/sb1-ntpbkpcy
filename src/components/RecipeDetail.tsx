import { useState, useEffect } from 'react';
import { supabase, Recipe, RecipeIngredient, RecipeStep } from '../lib/supabase';
import { ArrowLeft, Clock, Timer, CheckCircle2, Lightbulb } from 'lucide-react';

type RecipeDetailProps = {
  recipeId: string;
  onBack: () => void;
};

export function RecipeDetail({ recipeId, onBack }: RecipeDetailProps) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [steps, setSteps] = useState<RecipeStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  useEffect(() => {
    loadRecipeDetails();
  }, [recipeId]);

  const loadRecipeDetails = async () => {
    setLoading(true);

    const [recipeResult, ingredientsResult, stepsResult] = await Promise.all([
      supabase.from('recipes').select('*').eq('id', recipeId).maybeSingle(),
      supabase.from('recipe_ingredients').select('*').eq('recipe_id', recipeId).order('order_index'),
      supabase.from('recipe_steps').select('*').eq('recipe_id', recipeId).order('step_number'),
    ]);

    if (recipeResult.data) setRecipe(recipeResult.data);
    if (ingredientsResult.data) setIngredients(ingredientsResult.data);
    if (stepsResult.data) setSteps(stepsResult.data);

    setLoading(false);
  };

  const toggleStepCompletion = (stepNumber: number) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepNumber)) {
        newSet.delete(stepNumber);
      } else {
        newSet.add(stepNumber);
      }
      return newSet;
    });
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

  if (!recipe) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Recipe not found</p>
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
        <span className="font-medium">Back to Recipes</span>
      </button>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="h-64 bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
          <span className="text-9xl">🥛</span>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getDifficultyColor(recipe.difficulty)}`}>
              {recipe.difficulty.toUpperCase()}
            </span>
            <span className="text-gray-600 font-medium">Yields: {recipe.yield_amount}</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{recipe.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{recipe.description}</p>

          <div className="flex items-center space-x-8 text-gray-700">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-amber-600" />
              <span className="font-medium">{recipe.prep_time} min prep time</span>
            </div>
            <div className="flex items-center space-x-2">
              <Timer className="w-5 h-5 text-amber-600" />
              <span className="font-medium">{recipe.fermentation_time} min fermentation</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {ingredients.map((ingredient) => (
                <li key={ingredient.id} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{ingredient.ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructions</h2>
            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.id} className="relative">
                  <button
                    onClick={() => toggleStepCompletion(step.step_number)}
                    className="w-full text-left"
                  >
                    <div className={`flex items-start space-x-4 p-4 rounded-lg transition-colors ${
                      completedSteps.has(step.step_number)
                        ? 'bg-green-50 border-2 border-green-200'
                        : 'bg-gray-50 border-2 border-gray-200 hover:border-amber-300'
                    }`}>
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        completedSteps.has(step.step_number)
                          ? 'bg-green-500 text-white'
                          : 'bg-amber-500 text-white'
                      }`}>
                        {completedSteps.has(step.step_number) ? '✓' : step.step_number}
                      </div>
                      <div className="flex-1">
                        <p className={`text-gray-800 leading-relaxed ${
                          completedSteps.has(step.step_number) ? 'line-through text-gray-500' : ''
                        }`}>
                          {step.instruction}
                        </p>
                        {step.tip && (
                          <div className="mt-3 flex items-start space-x-2 bg-amber-50 p-3 rounded-lg">
                            <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-amber-900">
                              <span className="font-semibold">Tip:</span> {step.tip}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
