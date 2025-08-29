'use client'

import { useEffect, useState } from 'react'
import { Gamepad2, Coins, IndianRupee } from 'lucide-react'

interface LoadingScreenProps {
  onLoadingComplete?: () => void
  duration?: number
}

export default function LoadingScreen({ onLoadingComplete, duration = 3000 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startTime = Date.now()
    const endTime = startTime + duration

    const updateProgress = () => {
      const now = Date.now()
      const elapsed = now - startTime
      const newProgress = Math.min((elapsed / duration) * 100, 100)
      
      setProgress(newProgress)

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress)
      } else {
        setTimeout(() => {
          onLoadingComplete?.()
        }, 500)
      }
    }

    requestAnimationFrame(updateProgress)
  }, [duration, onLoadingComplete])

  return (
    <div className="fixed inset-0 bg-sky-400 flex items-center justify-center z-50">
      <div className="text-center text-white">
        {/* Game Controller Icon */}
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center relative">
            <Gamepad2 className="w-16 h-16 text-yellow-300" />
            
            {/* Left Side Buttons */}
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
              </div>
            </div>
            
            {/* Right Side Rupee Symbol */}
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <IndianRupee className="w-6 h-6 text-white/60" />
            </div>
            
            {/* Floating Coins */}
            <div className="absolute inset-0">
              <div className="absolute top-1 left-6">
                <Coins className="w-4 h-4 text-yellow-300 animate-bounce" style={{ animationDelay: '0s' }} />
              </div>
              <div className="absolute top-2 right-4">
                <Coins className="w-3 h-3 text-yellow-300 animate-bounce" style={{ animationDelay: '0.5s' }} />
              </div>
              <div className="absolute bottom-4 left-4">
                <Coins className="w-3 h-3 text-yellow-300 animate-bounce" style={{ animationDelay: '1s' }} />
              </div>
              <div className="absolute bottom-2 right-6">
                <Coins className="w-4 h-4 text-yellow-300 animate-bounce" style={{ animationDelay: '1.5s' }} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-white">REWARDS</span>{' '}
          <span className="text-yellow-300">HUB</span>
        </h1>
        
        {/* Loading Text */}
        <p className="text-xl mb-6">Loading...</p>
        
        {/* Progress Bar */}
        <div className="w-64 bg-white/20 rounded-full h-2 mb-4">
          <div 
            className="bg-white h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Progress Percentage */}
        <p className="text-sm text-white/80">{Math.round(progress)}%</p>
      </div>
    </div>
  )
}
