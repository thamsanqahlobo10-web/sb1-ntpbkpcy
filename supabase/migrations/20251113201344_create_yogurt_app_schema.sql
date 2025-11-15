/*
  # Yogurt Maker App Schema

  ## Overview
  This migration creates the complete database schema for the yogurt-making educational app,
  including recipes, techniques, business guides, and user progress tracking.

  ## New Tables

  ### 1. `recipe_categories`
  Categorizes different types of yogurt and products
  - `id` (uuid, primary key)
  - `name` (text) - Category name (e.g., "Greek Yogurt", "Plain Yogurt")
  - `description` (text) - Brief category description
  - `icon` (text) - Icon identifier for UI
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz)

  ### 2. `recipes`
  Main recipes for yogurt and ice cream
  - `id` (uuid, primary key)
  - `category_id` (uuid, foreign key)
  - `title` (text) - Recipe title
  - `description` (text) - Overview
  - `prep_time` (integer) - Preparation time in minutes
  - `fermentation_time` (integer) - Fermentation time in minutes
  - `difficulty` (text) - easy, medium, hard
  - `yield_amount` (text) - How much this makes
  - `image_url` (text) - Recipe image
  - `created_at` (timestamptz)

  ### 3. `recipe_ingredients`
  Ingredients for each recipe
  - `id` (uuid, primary key)
  - `recipe_id` (uuid, foreign key)
  - `ingredient` (text) - Ingredient name and amount
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz)

  ### 4. `recipe_steps`
  Step-by-step instructions
  - `id` (uuid, primary key)
  - `recipe_id` (uuid, foreign key)
  - `step_number` (integer) - Step order
  - `instruction` (text) - Step instructions
  - `tip` (text, nullable) - Optional helpful tip
  - `created_at` (timestamptz)

  ### 5. `techniques`
  Educational content on yogurt-making techniques
  - `id` (uuid, primary key)
  - `title` (text) - Technique title
  - `description` (text) - Detailed explanation
  - `category` (text) - Type of technique
  - `created_at` (timestamptz)

  ### 6. `business_guides`
  Branding and marketing guidance
  - `id` (uuid, primary key)
  - `title` (text) - Guide title
  - `category` (text) - branding, marketing, operations
  - `content` (text) - Guide content
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz)

  ### 7. `user_progress`
  Track which recipes users have completed
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References auth.users
  - `recipe_id` (uuid, foreign key)
  - `completed` (boolean) - Completion status
  - `notes` (text, nullable) - User's personal notes
  - `completed_at` (timestamptz, nullable)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for educational content (recipes, techniques, guides)
  - Authenticated user write access for user_progress only
  - Users can only modify their own progress records
*/

-- Create recipe_categories table
CREATE TABLE IF NOT EXISTS recipe_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recipe_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipe categories"
  ON recipe_categories FOR SELECT
  USING (true);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES recipe_categories(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  prep_time integer NOT NULL DEFAULT 0,
  fermentation_time integer NOT NULL DEFAULT 0,
  difficulty text NOT NULL DEFAULT 'medium',
  yield_amount text NOT NULL,
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipes"
  ON recipes FOR SELECT
  USING (true);

-- Create recipe_ingredients table
CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient text NOT NULL,
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recipe_ingredients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipe ingredients"
  ON recipe_ingredients FOR SELECT
  USING (true);

-- Create recipe_steps table
CREATE TABLE IF NOT EXISTS recipe_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE,
  step_number integer NOT NULL,
  instruction text NOT NULL,
  tip text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recipe_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipe steps"
  ON recipe_steps FOR SELECT
  USING (true);

-- Create techniques table
CREATE TABLE IF NOT EXISTS techniques (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE techniques ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view techniques"
  ON techniques FOR SELECT
  USING (true);

-- Create business_guides table
CREATE TABLE IF NOT EXISTS business_guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  content text NOT NULL,
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE business_guides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view business guides"
  ON business_guides FOR SELECT
  USING (true);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE,
  completed boolean DEFAULT false,
  notes text,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, recipe_id)
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes(category_id);
CREATE INDEX IF NOT EXISTS idx_recipe_ingredients_recipe ON recipe_ingredients(recipe_id);
CREATE INDEX IF NOT EXISTS idx_recipe_steps_recipe ON recipe_steps(recipe_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_recipe ON user_progress(recipe_id);