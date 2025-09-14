'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLocalStorage } from '/app/hooks/useLocalStorage'
import Maze from '/app/components/Maze'

const GamePage = () => {
  const [currentLevel, setCurrentLevel] = useLocalStorage('focusMazeLevel', 1)
  const [mazeData, setMazeData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const router = useRouter()

  // Fetch maze data for current level
  useEffect(() => {
    const fetchMazeData = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/game/maze/${currentLevel}`)
        
        if (!response.ok) {
          throw new Error('Failed to load maze data')
        }
        
        const data = await response.json()
        setMazeData(data.maze_data)
      } catch (err) {
        console.error('Error fetching maze:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMazeData()
  }, [currentLevel])

  const handleMazeComplete = () => {
    // Level up and return to dashboard
    const nextLevel = currentLevel + 1
    setCurrentLevel(nextLevel)
    
    // Show success message
    alert(`Congratulations! You completed level ${currentLevel}!\nMoving to level ${nextLevel}.`)
    
    // Return to dashboard
    router.push('/')
  }

  const handleBackToDashboard = () => {
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading maze level {currentLevel}...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Unable to Load Maze</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleBackToDashboard}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBackToDashboard}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800">Level {currentLevel}</h1>
            <p className="text-sm text-gray-600">Focus and navigate to the end</p>
          </div>
          
          <div className="w-24"></div> {/* Spacer for alignment */}
        </div>

        {/* Game Area */}
        <div className="flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
            {mazeData && (
              <Maze 
                mazeData={mazeData} 
                onComplete={handleMazeComplete}
              />
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 max-w-2xl mx-auto bg-blue-50 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">How to Play</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Use arrow keys to move through the maze</li>
            <li>• Start at the green square (S) and reach the red square (E)</li>
            <li>• Dark squares are walls - you cannot pass through them</li>
            <li>• Stay focused and avoid distractions while navigating</li>
            <li>• Complete the level to unlock rewards and advance</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default GamePage