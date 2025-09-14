-- Focus Maze Database Schema
-- Run this in your Supabase SQL Editor

-- Create mazes table
CREATE TABLE IF NOT EXISTS mazes (
  id SERIAL PRIMARY KEY,
  level_number INTEGER UNIQUE NOT NULL,
  maze_data JSONB NOT NULL,
  distractions JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create rewards table  
CREATE TABLE IF NOT EXISTS rewards (
  id SERIAL PRIMARY KEY,
  unlocks_at_level INTEGER NOT NULL,
  type TEXT CHECK (type IN ('quote', 'puzzle_piece')) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(unlocks_at_level, type, content)
);

-- Create podcasts table
CREATE TABLE IF NOT EXISTS podcasts (
  id SERIAL PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  description TEXT,
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert seed data for mazes table
INSERT INTO mazes (level_number, maze_data, distractions) VALUES
  (1, '["[2,0,0,1,3]", "[1,1,0,1,0]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,1,0]"]', '[]'),
  (2, '["[2,0,1,0,0]", "[0,1,1,1,0]", "[0,0,0,0,0]", "[1,1,0,1,1]", "[0,0,0,0,3]"]', '[]'),
  (3, '["[2,0,0,0,1]", "[1,1,1,0,1]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,0,3]"]', '[]')
ON CONFLICT (level_number) DO NOTHING;

-- Insert seed data for rewards table
INSERT INTO rewards (unlocks_at_level, type, content) VALUES
  (2, 'quote', 'The quieter you become, the more you can hear.'),
  (3, 'quote', 'Patience is the calm acceptance that things can happen in a different order than the one you have in your mind.'),
  (4, 'quote', 'Peace comes from within. Do not seek it without.'),  
  (5, 'quote', 'The present moment is the only time over which we have dominion.')
ON CONFLICT (unlocks_at_level, type, content) DO NOTHING;

-- Insert seed data for podcasts table
INSERT INTO podcasts (title, description, youtube_url, thumbnail_url, "order") VALUES
  ('10-Minute Mindfulness Meditation', 'A short, guided meditation to help you calm your mind and focus on the present moment.', 'https://www.youtube.com/watch?v=O-6f5wQXSu8', 'https://i.ytimg.com/vi/O-6f5wQXSu8/hqdefault.jpg', 1),
  ('Calming Music for Stress Relief', 'Beautiful ambient music to help you relax, study, or sleep. Let the calming sounds wash over you.', 'https://www.youtube.com/watch?v=lFcOqY9b5PA', 'https://i.ytimg.com/vi/lFcOqY9b5PA/hqdefault.jpg', 2),
  ('A Podcast on Stoicism', 'Learn about ancient wisdom for modern times. This talk explores how to find tranquility in everyday life.', 'https://www.youtube.com/watch?v=R9OCA6UFE-0', 'https://i.ytimg.com/vi/R9OCA6UFE-0/hqdefault.jpg', 3)
ON CONFLICT (title) DO NOTHING;

-- Verify the data was inserted
SELECT 'Mazes' as table_name, COUNT(*) as row_count FROM mazes
UNION ALL
SELECT 'Rewards' as table_name, COUNT(*) as row_count FROM rewards  
UNION ALL
SELECT 'Podcasts' as table_name, COUNT(*) as row_count FROM podcasts;