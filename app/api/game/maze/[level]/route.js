import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
)

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// GET handler for maze endpoint
export async function GET(request, { params }) {
  try {
    const { level } = params
    const levelNumber = parseInt(level)

    if (isNaN(levelNumber) || levelNumber < 1) {
      return handleCORS(NextResponse.json({ error: 'Invalid level number' }, { status: 400 }))
    }

    const { data, error } = await supabase
      .from('mazes')
      .select('*')
      .eq('level_number', levelNumber)
      .single()

    if (error) {
      console.error('Supabase error:', error)
      if (error.code === 'PGRST116') {
        return handleCORS(NextResponse.json({ error: `Maze level ${levelNumber} not found` }, { status: 404 }))
      }
      return handleCORS(NextResponse.json({ error: error.message }, { status: 500 }))
    }

    return handleCORS(NextResponse.json(data))
  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    ))
  }
}