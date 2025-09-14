'use client'

const PodcastLinkCard = ({ title, description, youtube_url, thumbnail_url }) => {
  return (
    <a
      href={youtube_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group cursor-pointer"
    >
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
        {thumbnail_url && (
          <div className="aspect-video relative overflow-hidden">
            <img
              src={thumbnail_url}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          
          {description && (
            <p className="text-sm text-gray-600 leading-relaxed">
              {description}
            </p>
          )}
          
          <div className="mt-3 text-xs text-blue-500 font-medium">
            Watch on YouTube →
          </div>
        </div>
      </div>
    </a>
  )
}

export default PodcastLinkCard