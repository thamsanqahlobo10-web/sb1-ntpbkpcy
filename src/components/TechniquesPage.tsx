import { useState, useEffect } from 'react';
import { supabase, Technique } from '../lib/supabase';
import { BookOpen, Thermometer, Clock, Beaker } from 'lucide-react';

const categoryIcons: Record<string, typeof BookOpen> = {
  temperature: Thermometer,
  timing: Clock,
  culture: Beaker,
  general: BookOpen,
};

export function TechniquesPage() {
  const [techniques, setTechniques] = useState<Technique[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadTechniques();
  }, []);

  const loadTechniques = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('techniques')
      .select('*')
      .order('title');

    if (data) {
      setTechniques(data);
    }
    setLoading(false);
  };

  const categories = ['all', ...new Set(techniques.map(t => t.category))];
  const filteredTechniques = selectedCategory === 'all'
    ? techniques
    : techniques.filter(t => t.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Yogurt Making Techniques</h1>
        <p className="text-lg text-gray-600">Master the science and art behind perfect yogurt</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-300'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTechniques.map((technique) => {
          const Icon = categoryIcons[technique.category] || BookOpen;
          return (
            <div
              key={technique.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{technique.title}</h3>
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full">
                      {technique.category}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{technique.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTechniques.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No techniques available yet.</p>
        </div>
      )}
    </div>
  );
}
