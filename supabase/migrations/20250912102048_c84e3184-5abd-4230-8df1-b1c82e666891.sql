-- Create app_role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create teams table
CREATE TABLE public.teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  logo_url VARCHAR(255),
  total_matches INT DEFAULT 0,
  wins INT DEFAULT 0,
  losses INT DEFAULT 0,
  draws INT DEFAULT 0,
  total_raids INT DEFAULT 0,
  success_raids INT DEFAULT 0,
  all_outs INT DEFAULT 0,
  unsuccess_raids INT DEFAULT 0,
  empty_raid INT DEFAULT 0,
  super_raids INT DEFAULT 0,
  total_tackles INT DEFAULT 0,
  success_tackles INT DEFAULT 0,
  unsuccessful_tackles INT DEFAULT 0,
  tackle_success_rate FLOAT DEFAULT 0,
  super_tackles INT DEFAULT 0,
  green_cards INT DEFAULT 0,
  yellow_cards INT DEFAULT 0,
  red_cards INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create players table
CREATE TABLE public.players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE,
  name VARCHAR(150) NOT NULL,
  photo_url VARCHAR(255),
  total_matches INT DEFAULT 0,
  total_raids INT DEFAULT 0,
  success_raids INT DEFAULT 0,
  all_outs INT DEFAULT 0,
  unsuccess_raids INT DEFAULT 0,
  empty_raid INT DEFAULT 0,
  super_raids INT DEFAULT 0,
  total_tackles INT DEFAULT 0,
  success_tackles INT DEFAULT 0,
  unsuccessful_tackles INT DEFAULT 0,
  tackle_success_rate FLOAT DEFAULT 0,
  green_cards INT DEFAULT 0,
  yellow_cards INT DEFAULT 0,
  red_cards INT DEFAULT 0,
  role TEXT CHECK (role IN ('raider', 'defender', 'all-rounder')) DEFAULT 'all-rounder',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create profiles table for user role management
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username VARCHAR(100),
  role app_role DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create function to check user role
CREATE OR REPLACE FUNCTION public.get_user_role(user_id UUID)
RETURNS app_role
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = user_id;
$$;

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::app_role, 'user'::app_role)
  );
  RETURN NEW;
END;
$$;

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies for teams
CREATE POLICY "Anyone can view teams" ON public.teams
  FOR SELECT USING (true);

CREATE POLICY "Only admins can insert teams" ON public.teams
  FOR INSERT WITH CHECK (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Only admins can update teams" ON public.teams
  FOR UPDATE USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Only admins can delete teams" ON public.teams
  FOR DELETE USING (public.get_user_role(auth.uid()) = 'admin');

-- RLS Policies for players
CREATE POLICY "Anyone can view players" ON public.players
  FOR SELECT USING (true);

CREATE POLICY "Only admins can insert players" ON public.players
  FOR INSERT WITH CHECK (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Only admins can update players" ON public.players
  FOR UPDATE USING (public.get_user_role(auth.uid()) = 'admin');

CREATE POLICY "Only admins can delete players" ON public.players
  FOR DELETE USING (public.get_user_role(auth.uid()) = 'admin');

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Create update timestamp function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_teams_updated_at
  BEFORE UPDATE ON public.teams
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_players_updated_at
  BEFORE UPDATE ON public.players
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert seed data
-- Create admin user profile (will need manual user creation in Supabase Auth)
-- Teams
INSERT INTO public.teams (name, logo_url, total_matches, wins, losses, draws, total_raids, success_raids, all_outs, unsuccess_raids, empty_raid, super_raids, total_tackles, success_tackles, unsuccessful_tackles, tackle_success_rate, super_tackles, green_cards, yellow_cards, red_cards) VALUES
('Mumbai Tigers', null, 15, 9, 4, 2, 245, 156, 8, 89, 12, 23, 189, 134, 55, 70.9, 18, 2, 5, 1),
('Delhi Warriors', null, 14, 8, 5, 1, 231, 143, 6, 88, 15, 19, 201, 142, 59, 70.6, 15, 1, 4, 0),
('Chennai Champions', null, 16, 7, 7, 2, 267, 167, 9, 100, 18, 21, 195, 128, 67, 65.6, 12, 3, 6, 2);

-- Players for Mumbai Tigers
INSERT INTO public.players (team_id, name, photo_url, total_matches, total_raids, success_raids, all_outs, unsuccess_raids, empty_raid, super_raids, total_tackles, success_tackles, unsuccessful_tackles, tackle_success_rate, green_cards, yellow_cards, red_cards, role) VALUES
((SELECT id FROM public.teams WHERE name = 'Mumbai Tigers'), 'Rajesh Kumar', null, 15, 89, 67, 3, 22, 5, 12, 45, 34, 11, 75.6, 0, 1, 0, 'raider'),
((SELECT id FROM public.teams WHERE name = 'Mumbai Tigers'), 'Amit Singh', null, 14, 12, 8, 1, 4, 2, 2, 78, 56, 22, 71.8, 1, 0, 0, 'defender'),
((SELECT id FROM public.teams WHERE name = 'Mumbai Tigers'), 'Suresh Patel', null, 13, 45, 32, 2, 13, 3, 5, 52, 38, 14, 73.1, 0, 2, 0, 'all-rounder');

-- Players for Delhi Warriors  
INSERT INTO public.players (team_id, name, photo_url, total_matches, total_raids, success_raids, all_outs, unsuccess_raids, empty_raid, super_raids, total_tackles, success_tackles, unsuccessful_tackles, tackle_success_rate, green_cards, yellow_cards, red_cards, role) VALUES
((SELECT id FROM public.teams WHERE name = 'Delhi Warriors'), 'Vikram Yadav', null, 14, 92, 71, 4, 21, 6, 14, 38, 28, 10, 73.7, 0, 0, 0, 'raider'),
((SELECT id FROM public.teams WHERE name = 'Delhi Warriors'), 'Deepak Sharma', null, 13, 8, 5, 0, 3, 1, 1, 82, 61, 21, 74.4, 0, 1, 0, 'defender'),
((SELECT id FROM public.teams WHERE name = 'Delhi Warriors'), 'Rohit Gupta', null, 12, 38, 27, 1, 11, 4, 3, 48, 35, 13, 72.9, 1, 1, 0, 'all-rounder');

-- Players for Chennai Champions
INSERT INTO public.players (team_id, name, photo_url, total_matches, total_raids, success_raids, all_outs, unsuccess_raids, empty_raid, super_raids, total_tackles, success_tackles, unsuccessful_tackles, tackle_success_rate, green_cards, yellow_cards, red_cards, role) VALUES
((SELECT id FROM public.teams WHERE name = 'Chennai Champions'), 'Arjun Nair', null, 16, 98, 72, 5, 26, 8, 16, 42, 30, 12, 71.4, 0, 2, 1, 'raider'),
((SELECT id FROM public.teams WHERE name = 'Chennai Champions'), 'Karthik Raj', null, 15, 6, 4, 0, 2, 1, 0, 76, 52, 24, 68.4, 2, 1, 0, 'defender'),
((SELECT id FROM public.teams WHERE name = 'Chennai Champions'), 'Manoj Kumar', null, 14, 42, 29, 2, 13, 5, 4, 46, 31, 15, 67.4, 0, 1, 1, 'all-rounder');