# Focus Maze - Mental Wellness Toolkit

A mental wellness application featuring a focus-training maze game, guided breathing exercises, and links to calming content. Built with Next.js and Supabase.

## Features

- **Focus Maze Game**: Navigate through mazes to train your concentration
- **Breathing Exercise**: Guided 3-second inhale/exhale cycles with visual feedback
- **Calming Content**: Curated YouTube videos for meditation and relaxation
- **Progress Tracking**: Your maze progress is saved locally (no account required)
- **Rewards System**: Unlock inspirational quotes as you complete levels

## Tech Stack

- **Frontend**: Next.js 14 with App Router, Tailwind CSS
- **Backend**: Next.js API routes
- **Database**: Supabase (PostgreSQL)
- **Storage**: Browser localStorage for user progress

## Supabase Database Setup

### 1. Create the Tables

Run the following SQL commands in your Supabase SQL editor:

```sql
-- Create mazes table
CREATE TABLE mazes (
  id SERIAL PRIMARY KEY,
  level_number INTEGER UNIQUE NOT NULL,
  maze_data JSONB NOT NULL,
  distractions JSONB DEFAULT '[]'::jsonb
);

-- Create rewards table  
CREATE TABLE rewards (
  id SERIAL PRIMARY KEY,
  unlocks_at_level INTEGER NOT NULL,
  type TEXT CHECK (type IN ('quote', 'puzzle_piece')) NOT NULL,
  content TEXT NOT NULL
);

-- Create podcasts table
CREATE TABLE podcasts (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT,
  "order" INTEGER DEFAULT 0
);
```

### 2. Insert Seed Data

```sql
-- Seed data for mazes table (level 1 - simple 5x5 maze)
INSERT INTO mazes (level_number, maze_data, distractions)
VALUES (1, '["[2,0,0,1,3]", "[1,1,0,1,0]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,1,0]"]', '[]');

-- Additional maze levels
INSERT INTO mazes (level_number, maze_data, distractions)
VALUES 
  (2, '["[2,0,1,0,0]", "[0,1,1,1,0]", "[0,0,0,0,0]", "[1,1,0,1,1]", "[0,0,0,0,3]"]', '[]'),
  (3, '["[2,0,0,0,1]", "[1,1,1,0,1]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,0,3]"]', '[]');

-- Seed data for rewards table
INSERT INTO rewards (unlocks_at_level, type, content)
VALUES
  (2, 'quote', 'The quieter you become, the more you can hear.'),
  (3, 'quote', 'Patience is the calm acceptance that things can happen in a different order than the one you have in your mind.'),
  (4, 'quote', 'Peace comes from within. Do not seek it without.'),
  (5, 'quote', 'The present moment is the only time over which we have dominion.');

-- Seed data for podcasts table
INSERT INTO podcasts (title, description, youtube_url, thumbnail_url, "order")
VALUES
  ('10-Minute Mindfulness Meditation', 'A short, guided meditation to help you calm your mind and focus on the present moment.', 'https://www.youtube.com/watch?v=O-6f5wQXSu8', 'https://i.ytimg.com/vi/O-6f5wQXSu8/hqdefault.jpg', 1),
  ('Calming Music for Stress Relief', 'Beautiful ambient music to help you relax, study, or sleep. Let the calming sounds wash over you.', 'https://www.youtube.com/watch?v=lFcOqY9b5PA', 'https://i.ytimg.com/vi/lFcOqY9b5PA/hqdefault.jpg', 2),
  ('A Podcast on Stoicism', 'Learn about ancient wisdom for modern times. This talk explores how to find tranquility in everyday life.', 'https://www.youtube.com/watch?v=R9OCA6UFE-0', 'https://i.ytimg.com/vi/R9OCA6UFE-0/hqdefault.jpg', 3);
```

## Environment Setup

Create a `.env` file in the root directory:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Set up your Supabase database using the SQL commands above
4. Configure your environment variables
5. Start the development server:
   ```bash
   yarn dev
   ```

## Game Instructions

### Maze Game
- Use arrow keys to navigate through the maze
- Start at the green square (S) and reach the red square (E)
- Dark squares are walls - you cannot pass through them
- Complete levels to unlock rewards and advance

### Breathing Exercise  
- Click the circular button to start a guided breathing cycle
- Inhale for 3 seconds when the circle expands
- Exhale for 3 seconds when the circle contracts
- The exercise helps with focus and relaxation

### Progress Tracking
- Your current maze level is saved in your browser's localStorage
- No account or login required
- Progress persists between sessions on the same device

## API Endpoints

- `GET /api/game/maze/:levelNumber` - Fetch maze data for a specific level
- `GET /api/rewards` - Fetch all rewards
- `GET /api/podcasts` - Fetch all podcast/video content

## Maze Data Structure

Maze data is stored as a JSONB array where:
- `0` = Open path
- `1` = Wall (impassable)
- `2` = Start position
- `3` = End position

Example 5x5 maze:
```json
[
  "[2,0,0,1,3]",
  "[1,1,0,1,0]", 
  "[0,0,0,0,0]",
  "[0,1,1,1,0]",
  "[0,0,0,1,0]"
]
```

## Design Philosophy

This app follows a minimalist, calming design with:
- Soft, earthy color palette
- Clean typography
- Gentle animations and transitions
- Focus on immediate usability without barriers

The goal is to provide instant access to mental wellness tools without requiring signup or complex setup.