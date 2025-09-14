'use client'

import { useState } from 'react'
import { useLocalStorage } from '/app/hooks/useLocalStorage'
import BreathingExercise from '/app/components/BreathingExercise'
import { useRouter } from 'next/navigation'

const Dashboard = () => {
  const [currentLevel] = useLocalStorage('focusMazeLevel', 1)
  const router = useRouter()

  const handlePlayGame = () => {
    router.push('/game')
  }

  const handleViewRewards = () => {
    router.push('/rewards')
  }

  const handleViewPodcasts = () => {
    router.push('/podcasts')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Focus Maze</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A mental wellness toolkit designed for immediate use. Train your focus, practice mindful breathing, and discover calming content.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Focus Maze Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Focus Training</h2>
              <p className="text-gray-600 mb-4">Current Level: {currentLevel}</p>
              
              <button
                onClick={handlePlayGame}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors mb-3"
              >
                Play Maze
              </button>
              
              <button
                onClick={handleViewRewards}
                className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
              >
                View Rewards
              </button>
            </div>
          </div>

          {/* Breathing Exercise Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <BreathingExercise />
          </div>

          {/* Podcasts Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 14.142M5.536 8.464a5 5 0 000 7.072m0 0L12 12l6.536 3.536M12 21l-6.536-3.536" />
                </svg>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Calming Content</h2>
              <p className="text-gray-600 mb-6">
                Discover guided meditations, ambient sounds, and wellness talks to support your mental health journey.
              </p>
              
              <button
                onClick={handleViewPodcasts}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Browse Content
              </button>
            </div>
          </div>
          
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Your progress is saved locally in your browser. No account required.</p>
        </footer>
      </div>
    </div>
  )
}

export default Dashboard