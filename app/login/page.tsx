'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Gamepad2, Coins, IndianRupee, Facebook, Chrome } from 'lucide-react'

export default function LoginPage() {
  const [selectedProvider, setSelectedProvider] = useState<'facebook' | 'google'>('facebook')

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Game Controller Icon */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-sky-200 rounded-full flex items-center justify-center relative">
          <Gamepad2 className="w-16 h-16 text-yellow-400" />
          
          {/* Left Side Buttons */}
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
            <div className="grid grid-cols-2 gap-1">
              <div className="w-2 h-2 bg-sky-400 rounded-full"></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full"></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full"></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full"></div>
            </div>
          </div>
          
          {/* Right Side Rupee Symbol */}
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <IndianRupee className="w-6 h-6 text-sky-400" />
          </div>
          
          {/* Floating Coins */}
          <div className="absolute inset-0">
            <div className="absolute top-1 left-6">
              <Coins className="w-4 h-4 text-amber-400 animate-bounce" style={{ animationDelay: '0s' }} />
            </div>
            <div className="absolute top-2 right-4">
              <Coins className="w-3 h-3 text-amber-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
            <div className="absolute bottom-4 left-4">
              <Coins className="w-3 h-3 text-amber-400 animate-bounce" style={{ animationDelay: '1s' }} />
            </div>
            <div className="absolute bottom-2 right-6">
              <Coins className="w-4 h-4 text-amber-400 animate-bounce" style={{ animationDelay: '1.5s' }} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Title */}
      <h1 className="text-4xl font-bold mb-8 text-center">
        <span className="text-blue-600">REWARDS</span>{' '}
        <span className="text-black">HUB</span>
      </h1>
      
      {/* Login Form */}
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-2">login with gamer</h2>
        <p className="text-gray-600 text-center mb-8">
          Login to get Free Game Credits & play e-sport tournaments.
        </p>
        
        {/* Selected Indicator */}
        <div className="text-right mb-4">
          <div className="inline-flex items-center text-sm text-gray-500">
            <span className="mr-2">Selected</span>
            <div className="w-0 h-0 border-l-4 border-l-gray-400 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
          </div>
        </div>
        
        {/* Social Login Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => setSelectedProvider('facebook')}
            className={`w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-lg border-2 transition-all duration-200 ${
              selectedProvider === 'facebook'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:border-blue-600'
            }`}
          >
            <Facebook className="w-5 h-5" />
            <span className="font-medium">Continue with Facebook</span>
          </button>
          
          <button
            onClick={() => setSelectedProvider('google')}
            className={`w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-lg border-2 transition-all duration-200 ${
              selectedProvider === 'google'
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:border-blue-600'
            }`}
          >
            <Chrome className="w-5 h-5" />
            <span className="font-medium">Continue with Google</span>
          </button>
        </div>
        
        {/* Terms */}
        <p className="text-xs text-gray-500 text-center mt-6">
          By continuing, you agree to our{' '}
          <Link href="/terms" className="text-blue-600 hover:underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  )
}
