'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import PodcastLinkCard from '/app/components/PodcastLinkCard'

const PodcastsPage = () => {
  const [podcasts, setPodcasts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const router = useRouter()

  // Fetch podcasts data
  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/podcasts')
        
        if (!response.ok) {
          throw new Error('Failed to load podcasts')
        }
        
        const data = await response.json()
        setPodcasts(data)
      } catch (err) {
        console.error('Error fetching podcasts:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPodcasts()
  }, [])

  const handleBackToDashboard = () => {
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-sky-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading calming content...</p>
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
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Unable to Load Content</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleBackToDashboard}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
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
            <h1 className="text-2xl font-bold text-gray-800">Calming Content</h1>
            <p className="text-sm text-gray-600">Guided meditations and wellness videos</p>
          </div>
          
          <div className="w-24"></div> {/* Spacer for alignment */}
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {podcasts.length > 0 ? (
            <>
              <div className="mb-8 text-center">
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Discover carefully curated content to support your mental wellness journey. 
                  Each video opens in a new tab so you can easily return to your Focus Maze progress.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {podcasts.map((podcast) => (
                  <PodcastLinkCard
                    key={podcast.id}
                    title={podcast.title}
                    description={podcast.description}
                    youtube_url={podcast.youtube_url}
                    thumbnail_url={podcast.thumbnail_url}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 14.142M5.536 8.464a5 5 0 000 7.072m0 0L12 12l6.536 3.536M12 21l-6.536-3.536" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Content Available</h3>
              <p className="text-gray-600 mb-4">
                We're working on curating calming content for you. Check back soon!
              </p>
              <button
                onClick={handleBackToDashboard}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </div>

        {/* Footer Note */}
        {podcasts.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-green-50 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-sm text-green-800">
                <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                These links open in new tabs. We recommend using headphones for the best experience.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PodcastsPage