'use client'

import { useState, useEffect } from 'react'

const Maze = ({ mazeData, onComplete }) => {
  const [playerPosition, setPlayerPosition] = useState({ x: 0, y: 0 })
  const [maze, setMaze] = useState([])
  const [startPosition, setStartPosition] = useState({ x: 0, y: 0 })
  const [endPosition, setEndPosition] = useState({ x: 0, y: 0 })

  // Initialize maze and find start/end positions
  useEffect(() => {
    if (mazeData && mazeData.length > 0) {
      const parsedMaze = mazeData.map(row => 
        typeof row === 'string' ? JSON.parse(row) : row
      )
      setMaze(parsedMaze)

      // Find start position (2) and end position (3)
      for (let y = 0; y < parsedMaze.length; y++) {
        for (let x = 0; x < parsedMaze[y].length; x++) {
          if (parsedMaze[y][x] === 2) {
            setStartPosition({ x, y })
            setPlayerPosition({ x, y })
          } else if (parsedMaze[y][x] === 3) {
            setEndPosition({ x, y })
          }
        }
      }
    }
  }, [mazeData])

  // Handle keyboard input for player movement
  useEffect(() => {
    const handleKeyPress = (e) => {
      let newX = playerPosition.x
      let newY = playerPosition.y

      switch (e.key) {
        case 'ArrowUp':
          newY = Math.max(0, newY - 1)
          break
        case 'ArrowDown':
          newY = Math.min(maze.length - 1, newY + 1)
          break
        case 'ArrowLeft':
          newX = Math.max(0, newX - 1)
          break
        case 'ArrowRight':
          newX = Math.min(maze[0]?.length - 1 || 0, newX + 1)
          break
        default:
          return
      }

      // Check if new position is valid (not a wall)
      if (maze[newY] && maze[newY][newX] !== 1) {
        setPlayerPosition({ x: newX, y: newY })

        // Check if player reached the end
        if (newX === endPosition.x && newY === endPosition.y) {
          onComplete()
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [playerPosition, maze, endPosition, onComplete])

  const getCellClass = (x, y, cellValue) => {
    const baseClass = "w-8 h-8 border border-gray-300 flex items-center justify-center text-xs font-bold"
    
    // Player position
    if (playerPosition.x === x && playerPosition.y === y) {
      return baseClass + " bg-blue-500 text-white"
    }
    
    // Cell types
    switch (cellValue) {
      case 0: // Path
        return baseClass + " bg-gray-100"
      case 1: // Wall
        return baseClass + " bg-gray-800"
      case 2: // Start
        return baseClass + " bg-green-200 text-green-800"
      case 3: // End
        return baseClass + " bg-red-200 text-red-800"
      default:
        return baseClass + " bg-gray-100"
    }
  }

  const getCellContent = (x, y, cellValue) => {
    // Show player
    if (playerPosition.x === x && playerPosition.y === y) {
      return "●"
    }
    
    // Show cell markers
    switch (cellValue) {
      case 2: // Start
        return "S"
      case 3: // End
        return "E"
      default:
        return ""
    }
  }

  if (!maze.length) {
    return (
      <div className="text-center p-8">
        <p className="text-gray-600">Loading maze...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Focus Maze</h3>
        <p className="text-sm text-gray-600">Use arrow keys to navigate from Start (S) to End (E)</p>
      </div>
      
      <div className="grid gap-1 border-2 border-gray-400 p-2 bg-white rounded-lg shadow-md"
           style={{ gridTemplateColumns: `repeat(${maze[0]?.length || 0}, 1fr)` }}>
        {maze.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${x}-${y}`}
              className={getCellClass(x, y, cell)}
            >
              {getCellContent(x, y, cell)}
            </div>
          ))
        )}
      </div>
      
      <div className="text-center text-sm text-gray-600 max-w-md">
        <p>Navigate through the maze using your arrow keys. Stay focused and avoid distractions!</p>
      </div>
    </div>
  )
}

export default Maze