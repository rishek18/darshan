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

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  console.log('API Route Debug:', { path, route, method, params })

  try {
    // Root endpoint
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: "Focus Maze API" }))
    }

    // Game/Maze endpoints
    if (route.startsWith('/game/maze/') && method === 'GET') {
      const levelNumber = parseInt(route.split('/')[3])
      
      const { data, error } = await supabase
        .from('mazes')
        .select('*')
        .eq('level_number', levelNumber)
        .single()

      if (error) {
        return handleCORS(NextResponse.json({ error: error.message }, { status: 404 }))
      }

      return handleCORS(NextResponse.json(data))
    }

    // Rewards endpoints
    if (route === '/rewards' && method === 'GET') {
      const { data, error } = await supabase
        .from('rewards')
        .select('*')
        .order('unlocks_at_level', { ascending: true })

      if (error) {
        return handleCORS(NextResponse.json({ error: error.message }, { status: 500 }))
      }

      return handleCORS(NextResponse.json(data))
    }

    // Podcasts endpoints
    if (route === '/podcasts' && method === 'GET') {
      const { data, error } = await supabase
        .from('podcasts')
        .select('*')
        .order('order', { ascending: true })

      if (error) {
        return handleCORS(NextResponse.json({ error: error.message }, { status: 500 }))
      }

      return handleCORS(NextResponse.json(data))
    }

    // Route not found
    return handleCORS(NextResponse.json(
      { error: `Route ${route} not found` }, 
      { status: 404 }
    ))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    ))
  }
}

// Export all HTTP methods
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute