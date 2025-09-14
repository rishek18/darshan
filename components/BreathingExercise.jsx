'use client'

import { useState } from 'react'

const BreathingExercise = () => {
  // State management for breathing phases
  const [phase, setPhase] = useState('idle') // 'idle', 'inhale', 'exhale'
  const [isActive, setIsActive] = useState(false)

  const startBreathingCycle = () => {
    if (phase !== 'idle') return

    // Start the breathing cycle
    setPhase('inhale')
    setIsActive(true)

    // After 3 seconds, switch to exhale phase
    setTimeout(() => {
      setPhase('exhale')
    }, 3000)

    // After another 3 seconds (total 6 seconds), return to idle
    setTimeout(() => {
      setPhase('idle')
      setIsActive(false)
    }, 6000)
  }

  // Dynamic text based on phase
  const getButtonText = () => {
    switch (phase) {
      case 'inhale':
        return 'Inhale'
      case 'exhale':
        return 'Exhale'
      default:
        return 'Breathe'
    }
  }

  // Dynamic classes for animation
  const getButtonClasses = () => {
    const baseClasses = `
      w-48 h-48 rounded-full 
      bg-gradient-to-br from-blue-100 to-sky-200 
      border-2 border-sky-300
      flex items-center justify-center
      text-xl font-medium text-gray-700
      shadow-lg hover:shadow-xl
      transition-all duration-1000 ease-in-out
      cursor-pointer select-none
    `
    
    if (phase === 'inhale') {
      return baseClasses + ' transform scale-110'
    } else if (phase === 'exhale') {
      return baseClasses + ' transform scale-100'
    } else {
      return baseClasses + ' hover:scale-105'
    }
  }

  return (
    <div className="flex flex-col items-center space-y-6 p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Breathe with Me
      </h2>
      
      <button
        onClick={startBreathingCycle}
        disabled={isActive}
        className={getButtonClasses()}
      >
        {getButtonText()}
      </button>
      
      {isActive && (
        <p className="text-sm text-gray-600 text-center max-w-xs">
          {phase === 'inhale' ? 'Breathe in slowly and deeply...' : 'Breathe out gently and completely...'}
        </p>
      )}
      
      {!isActive && (
        <p className="text-sm text-gray-600 text-center max-w-xs">
          Click the circle to start a guided breathing exercise. Inhale for 3 seconds, then exhale for 3 seconds.
        </p>
      )}
    </div>
  )
}

export default BreathingExercise