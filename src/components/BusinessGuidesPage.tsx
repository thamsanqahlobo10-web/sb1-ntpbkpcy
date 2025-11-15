import { useState, useEffect } from 'react';
import { supabase, BusinessGuide } from '../lib/supabase';
import { Briefcase, TrendingUp, Package } from 'lucide-react';

const categoryConfig = {
  branding: {
    icon: Briefcase,
    title: 'Branding',
    color: 'from-blue-400 to-blue-600',
  },
  marketing: {
    icon: TrendingUp,
    title: 'Marketing',
    color: 'from-green-400 to-green-600',
  },
  operations: {
    icon: Package,
    title: 'Operations',
    color: 'from-purple-400 to-purple-600',
  },
};

export function BusinessGuidesPage() {
  const [guides, setGuides] = useState<BusinessGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadGuides();
  }, []);

  const loadGuides = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('business_guides')
      .select('*')
      .order('order_index');

    if (data) {
      setGuides(data);
    }
    setLoading(false);
  };

  const categories = ['all', 'branding', 'marketing', 'operations'];
  const filteredGuides = selectedCategory === 'all'
    ? guides
    : guides.filter(g => g.category === selectedCategory);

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
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Start Your Yogurt Business</h1>
        <p className="text-lg text-gray-600">Everything you need to turn your passion into a profitable business</p>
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

      <div className="space-y-6">
        {filteredGuides.map((guide) => {
          const config = categoryConfig[guide.category as keyof typeof categoryConfig];
          const Icon = config?.icon || Briefcase;
          const colorClass = config?.color || 'from-amber-400 to-orange-500';

          return (
            <div
              key={guide.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${colorClass} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">{guide.title}</h3>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                        {config?.title || guide.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="prose max-w-none">
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {guide.content}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredGuides.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No business guides available yet.</p>
        </div>
      )}
    </div>
  );
}
