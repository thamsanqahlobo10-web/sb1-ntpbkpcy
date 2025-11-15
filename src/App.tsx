import { useState, useEffect } from 'react';
import { supabase, RecipeCategory } from './lib/supabase';
import { Home } from './components/Home';
import { RecipeList } from './components/RecipeList';
import { RecipeDetail } from './components/RecipeDetail';
import { TechniquesPage } from './components/TechniquesPage';
import { BusinessGuidesPage } from './components/BusinessGuidesPage';
import { ChefHat, BookOpen, Briefcase } from 'lucide-react';

type View = 'home' | 'recipes' | 'recipe-detail' | 'techniques' | 'business';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [categories, setCategories] = useState<RecipeCategory[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('recipe_categories')
      .select('*')
      .order('order_index');

    if (data) {
      setCategories(data);
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentView('recipes');
  };

  const handleRecipeSelect = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    setCurrentView('recipe-detail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setSelectedRecipeId(null);
  };

  const handleBackToRecipes = () => {
    setCurrentView('recipes');
    setSelectedRecipeId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <nav className="bg-white shadow-sm border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={handleBackToHome}
              className="flex items-center space-x-2 text-amber-700 hover:text-amber-900 transition-colors"
            >
              <ChefHat className="w-8 h-8" />
              <span className="text-xl font-bold">Yogurt Maker Pro</span>
            </button>

            <div className="flex space-x-6">
              <button
                onClick={handleBackToHome}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  currentView === 'home'
                    ? 'bg-amber-100 text-amber-900'
                    : 'text-gray-600 hover:text-amber-900 hover:bg-amber-50'
                }`}
              >
                <ChefHat className="w-5 h-5" />
                <span className="font-medium">Recipes</span>
              </button>

              <button
                onClick={() => setCurrentView('techniques')}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  currentView === 'techniques'
                    ? 'bg-amber-100 text-amber-900'
                    : 'text-gray-600 hover:text-amber-900 hover:bg-amber-50'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">Techniques</span>
              </button>

              <button
                onClick={() => setCurrentView('business')}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  currentView === 'business'
                    ? 'bg-amber-100 text-amber-900'
                    : 'text-gray-600 hover:text-amber-900 hover:bg-amber-50'
                }`}
              >
                <Briefcase className="w-5 h-5" />
                <span className="font-medium">Business</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <Home
            categories={categories}
            onCategorySelect={handleCategorySelect}
          />
        )}

        {currentView === 'recipes' && selectedCategory && (
          <RecipeList
            categoryId={selectedCategory}
            categories={categories}
            onRecipeSelect={handleRecipeSelect}
            onBack={handleBackToHome}
          />
        )}

        {currentView === 'recipe-detail' && selectedRecipeId && (
          <RecipeDetail
            recipeId={selectedRecipeId}
            onBack={handleBackToRecipes}
          />
        )}

        {currentView === 'techniques' && <TechniquesPage />}

        {currentView === 'business' && <BusinessGuidesPage />}
      </main>
    </div>
  );
}

export default App;
