'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLocalStorage } from '/app/hooks/useLocalStorage'

const RewardsPage = () => {
  const [currentLevel] = useLocalStorage('focusMazeLevel', 1)
  const [rewards, setRewards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const router = useRouter()

  // Fetch rewards data
  useEffect(() => {
    const fetchRewards = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/rewards')
        
        if (!response.ok) {
          throw new Error('Failed to load rewards')
        }
        
        const data = await response.json()
        setRewards(data)
      } catch (err) {
        console.error('Error fetching rewards:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRewards()
  }, [])

  const handleBackToDashboard = () => {
    router.push('/')
  }

  const isRewardUnlocked = (unlockLevel) => {
    return currentLevel >= unlockLevel
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your rewards...</p>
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
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Unable to Load Rewards</h2>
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

  const unlockedRewards = rewards.filter(reward => isRewardUnlocked(reward.unlocks_at_level))
  const lockedRewards = rewards.filter(reward => !isRewardUnlocked(reward.unlocks_at_level))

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
            <h1 className="text-2xl font-bold text-gray-800">Your Rewards</h1>
            <p className="text-sm text-gray-600">Unlocked through focus and progress</p>
          </div>
          
          <div className="w-24"></div> {/* Spacer for alignment */}
        </div>

        {/* Progress Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 mb-8 max-w-2xl mx-auto">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Progress Summary</h2>
            <p className="text-3xl font-bold text-blue-600 mb-1">Level {currentLevel}</p>
            <p className="text-sm text-gray-600">
              {unlockedRewards.length} of {rewards.length} rewards unlocked
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Unlocked Rewards */}
          {unlockedRewards.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Unlocked Rewards
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {unlockedRewards.map((reward) => (
                  <div key={reward.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        {reward.type === 'quote' ? (
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            Level {reward.unlocks_at_level}
                          </span>
                          <span className="text-xs text-gray-500 capitalize">
                            {reward.type.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <p className="text-gray-800 italic leading-relaxed">
                          "{reward.content}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Locked Rewards */}
          {lockedRewards.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Locked Rewards
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {lockedRewards.map((reward) => (
                  <div key={reward.id} className="bg-gray-50 rounded-lg shadow-md p-6 border border-gray-200 opacity-60">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                            Unlocks at Level {reward.unlocks_at_level}
                          </span>
                          <span className="text-xs text-gray-500 capitalize">
                            {reward.type.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <p className="text-gray-600">
                          Complete level {reward.unlocks_at_level} to unlock this reward
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {rewards.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Rewards Yet</h3>
              <p className="text-gray-600 mb-4">Complete maze levels to unlock inspirational quotes and rewards!</p>
              <button
                onClick={handleBackToDashboard}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Playing
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RewardsPage