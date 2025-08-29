'use client'

import { useState } from 'react'
import LoadingScreen from '@/components/LoadingScreen'

export default function LoadingPage() {
  const [showLoading, setShowLoading] = useState(false)

  const handleShowLoading = () => {
    setShowLoading(true)
    // Reset after loading completes
    setTimeout(() => setShowLoading(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Loading Screen Demo</h1>
        <p className="text-gray-600 mb-8">
          Click the button below to see the loading screen in action
        </p>
        <button
          onClick={handleShowLoading}
          className="bg-sky-400 hover:bg-sky-500 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200"
        >
          Show Loading Screen
        </button>
      </div>
      
      {showLoading && (
        <LoadingScreen 
          onLoadingComplete={() => setShowLoading(false)}
          duration={3000}
        />
      )}
    </div>
  )
}
