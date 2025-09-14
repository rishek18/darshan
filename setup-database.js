#!/usr/bin/env node
/**
 * Database Setup Script for Focus Maze
 * Creates tables and inserts seed data into Supabase
 */

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
)

async function setupDatabase() {
  console.log('🚀 Setting up Focus Maze database...')
  
  try {
    // Create tables using RPC calls (since we can't run DDL directly)
    console.log('\n📝 Creating database schema...')
    
    // Note: In a real setup, these tables would be created via Supabase dashboard
    // or using a service role key. The anon key doesn't have DDL permissions.
    // For now, we'll just insert the seed data assuming tables exist.
    
    console.log('⚠️  Note: Tables must be created manually in Supabase dashboard')
    console.log('   Please run the SQL commands from README.md in your Supabase SQL editor')
    
    // Test connection first
    console.log('\n🔌 Testing Supabase connection...')
    const { data, error } = await supabase.from('mazes').select('count', { count: 'exact' })
    
    if (error) {
      if (error.message.includes('relation "public.mazes" does not exist')) {
        console.log('❌ Tables do not exist. Please create them first using the SQL in README.md')
        return false
      }
      throw error
    }
    
    console.log('✅ Supabase connection successful')
    
    // Insert seed data
    await insertSeedData()
    
    console.log('\n🎉 Database setup complete!')
    return true
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    return false
  }
}

async function insertSeedData() {
  console.log('\n🌱 Inserting seed data...')
  
  try {
    // Insert maze data
    console.log('  📍 Inserting maze levels...')
    const mazeData = [
      {
        level_number: 1,
        maze_data: ["[2,0,0,1,3]", "[1,1,0,1,0]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,1,0]"],
        distractions: []
      },
      {
        level_number: 2,
        maze_data: ["[2,0,1,0,0]", "[0,1,1,1,0]", "[0,0,0,0,0]", "[1,1,0,1,1]", "[0,0,0,0,3]"],
        distractions: []
      },
      {
        level_number: 3,
        maze_data: ["[2,0,0,0,1]", "[1,1,1,0,1]", "[0,0,0,0,0]", "[0,1,1,1,0]", "[0,0,0,0,3]"],
        distractions: []
      }
    ]
    
    const { error: mazeError } = await supabase
      .from('mazes')
      .upsert(mazeData, { onConflict: 'level_number' })
    
    if (mazeError) throw mazeError
    console.log('  ✅ Maze levels inserted')
    
    // Insert rewards data
    console.log('  🏆 Inserting rewards...')
    const rewardsData = [
      {
        unlocks_at_level: 2,
        type: 'quote',
        content: 'The quieter you become, the more you can hear.'
      },
      {
        unlocks_at_level: 3,
        type: 'quote',
        content: 'Patience is the calm acceptance that things can happen in a different order than the one you have in your mind.'
      },
      {
        unlocks_at_level: 4,
        type: 'quote',
        content: 'Peace comes from within. Do not seek it without.'
      },
      {
        unlocks_at_level: 5,
        type: 'quote',
        content: 'The present moment is the only time over which we have dominion.'
      }
    ]
    
    const { error: rewardsError } = await supabase
      .from('rewards')
      .upsert(rewardsData, { onConflict: 'unlocks_at_level,type,content' })
    
    if (rewardsError) throw rewardsError
    console.log('  ✅ Rewards inserted')
    
    // Insert podcasts data
    console.log('  🎧 Inserting podcast content...')
    const podcastsData = [
      {
        title: '10-Minute Mindfulness Meditation',
        description: 'A short, guided meditation to help you calm your mind and focus on the present moment.',
        youtube_url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8',
        thumbnail_url: 'https://i.ytimg.com/vi/O-6f5wQXSu8/hqdefault.jpg',
        order: 1
      },
      {
        title: 'Calming Music for Stress Relief',
        description: 'Beautiful ambient music to help you relax, study, or sleep. Let the calming sounds wash over you.',
        youtube_url: 'https://www.youtube.com/watch?v=lFcOqY9b5PA',
        thumbnail_url: 'https://i.ytimg.com/vi/lFcOqY9b5PA/hqdefault.jpg',
        order: 2
      },
      {
        title: 'A Podcast on Stoicism',
        description: 'Learn about ancient wisdom for modern times. This talk explores how to find tranquility in everyday life.',
        youtube_url: 'https://www.youtube.com/watch?v=R9OCA6UFE-0',
        thumbnail_url: 'https://i.ytimg.com/vi/R9OCA6UFE-0/hqdefault.jpg',
        order: 3
      }
    ]
    
    const { error: podcastsError } = await supabase
      .from('podcasts')
      .upsert(podcastsData, { onConflict: 'title' })
    
    if (podcastsError) throw podcastsError
    console.log('  ✅ Podcast content inserted')
    
  } catch (error) {
    console.error('❌ Seed data insertion failed:', error.message)
    throw error
  }
}

async function verifySetup() {
  console.log('\n🔍 Verifying database setup...')
  
  try {
    // Check mazes
    const { data: mazes, error: mazesError } = await supabase
      .from('mazes')
      .select('level_number')
      .order('level_number')
    
    if (mazesError) throw mazesError
    console.log(`  📍 Mazes: ${mazes.length} levels available`)
    
    // Check rewards
    const { data: rewards, error: rewardsError } = await supabase
      .from('rewards')
      .select('unlocks_at_level')
      .order('unlocks_at_level')
    
    if (rewardsError) throw rewardsError
    console.log(`  🏆 Rewards: ${rewards.length} rewards available`)
    
    // Check podcasts
    const { data: podcasts, error: podcastsError } = await supabase
      .from('podcasts')
      .select('title')
      .order('order')
    
    if (podcastsError) throw podcastsError
    console.log(`  🎧 Podcasts: ${podcasts.length} content items available`)
    
    console.log('\n✅ Database verification complete!')
    
  } catch (error) {
    console.error('❌ Database verification failed:', error.message)
    throw error
  }
}

// Run setup
if (import.meta.url === `file://${process.argv[1]}`) {
  setupDatabase()
    .then(success => {
      if (success) {
        return verifySetup()
      }
    })
    .then(() => {
      console.log('\n🎉 Focus Maze database is ready!')
      process.exit(0)
    })
    .catch(error => {
      console.error('\n💥 Setup failed:', error.message)
      process.exit(1)
    })
}

export { setupDatabase, insertSeedData, verifySetup }