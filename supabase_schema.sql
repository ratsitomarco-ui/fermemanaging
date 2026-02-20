-- SQL Schema for AgriSmart Farm Management
-- Run this in your Supabase SQL Editor

-- 1. Roles Table
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL
);

INSERT INTO roles (name) VALUES ('admin'), ('manager'), ('employee');

-- 2. Profiles Table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name TEXT,
  role_id UUID REFERENCES roles(id),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 3. Species Table
CREATE TABLE species (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 4. Animals Table
CREATE TABLE animals (
  id TEXT PRIMARY KEY, -- Unique ID like V-102
  name TEXT NOT NULL,
  species_id UUID REFERENCES species(id),
  breed TEXT,
  gender CHAR(1) CHECK (gender IN ('M', 'F')),
  birth_date DATE,
  weight NUMERIC,
  health_status TEXT CHECK (health_status IN ('healthy', 'sick', 'treatment', 'quarantine')),
  status TEXT CHECK (status IN ('active', 'sold', 'deceased')),
  photo_url TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 5. Health Records
CREATE TABLE health_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  animal_id TEXT REFERENCES animals(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  description TEXT,
  treatment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 6. Vaccinations
CREATE TABLE vaccinations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  animal_id TEXT REFERENCES animals(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  vaccine_name TEXT NOT NULL,
  next_due_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 7. Expenses
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  animal_id TEXT REFERENCES animals(id) ON DELETE SET NULL,
  category TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 8. Revenues
CREATE TABLE revenues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  animal_id TEXT REFERENCES animals(id) ON DELETE SET NULL,
  category TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 9. Stock Items
CREATE TABLE stock_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT CHECK (category IN ('feed', 'medicine', 'equipment')),
  quantity NUMERIC DEFAULT 0,
  unit TEXT,
  min_stock_level NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 10. Productions
CREATE TABLE productions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  animal_id TEXT REFERENCES animals(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('milk', 'eggs', 'meat', 'wool')),
  quantity NUMERIC NOT NULL,
  unit TEXT,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE animals ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE revenues ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_items ENABLE ROW LEVEL SECURITY;

-- Basic Policies
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Animals are viewable by authenticated users." ON animals FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Only admins and managers can modify animals." ON animals FOR ALL USING (
  EXISTS (
    SELECT 1 FROM profiles 
    JOIN roles ON profiles.role_id = roles.id 
    WHERE profiles.id = auth.uid() AND roles.name IN ('admin', 'manager')
  )
);
