import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type RecipeCategory = {
  id: string;
  name: string;
  description: string;
  icon: string;
  order_index: number;
  created_at: string;
};

export type Recipe = {
  id: string;
  category_id: string;
  title: string;
  description: string;
  prep_time: number;
  fermentation_time: number;
  difficulty: 'easy' | 'medium' | 'hard';
  yield_amount: string;
  image_url: string;
  created_at: string;
};

export type RecipeIngredient = {
  id: string;
  recipe_id: string;
  ingredient: string;
  order_index: number;
  created_at: string;
};

export type RecipeStep = {
  id: string;
  recipe_id: string;
  step_number: number;
  instruction: string;
  tip: string | null;
  created_at: string;
};

export type Technique = {
  id: string;
  title: string;
  description: string;
  category: string;
  created_at: string;
};

export type BusinessGuide = {
  id: string;
  title: string;
  category: 'branding' | 'marketing' | 'operations';
  content: string;
  order_index: number;
  created_at: string;
};

export type UserProgress = {
  id: string;
  user_id: string;
  recipe_id: string;
  completed: boolean;
  notes: string | null;
  completed_at: string | null;
  created_at: string;
};
