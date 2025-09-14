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

// GET handler for rewards endpoint
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('rewards')
      .select('*')
      .order('unlocks_at_level', { ascending: true })

    if (error) {
      console.error('Supabase error:', error)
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