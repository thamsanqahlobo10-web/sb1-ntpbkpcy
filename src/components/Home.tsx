import { RecipeCategory } from '../lib/supabase';
import { Milk, Droplet, Coffee, IceCream } from 'lucide-react';

const iconMap: Record<string, typeof Milk> = {
  milk: Milk,
  droplet: Droplet,
  coffee: Coffee,
  icecream: IceCream,
};

type HomeProps = {
  categories: RecipeCategory[];
  onCategorySelect: (categoryId: string) => void;
};

export function Home({ categories, onCategorySelect }: HomeProps) {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Master the Art of Yogurt Making
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Learn professional techniques to create delicious homemade yogurt and build your own yogurt business
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {categories.map((category) => {
          const Icon = iconMap[category.icon] || Milk;
          return (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center group hover:scale-105"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-4 group-hover:from-amber-500 group-hover:to-orange-600 transition-all">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-gray-600">{category.description}</p>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Make Your Own Yogurt?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Save Money</h3>
            <p className="text-gray-600">
              Homemade yogurt costs a fraction of store-bought premium brands while delivering superior quality
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Control Ingredients</h3>
            <p className="text-gray-600">
              Know exactly what goes into your yogurt with no artificial additives or preservatives
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Start a Business</h3>
            <p className="text-gray-600">
              Turn your passion into profit with our comprehensive business guides and marketing strategies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
