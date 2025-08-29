'use client'

import { Gamepad2, Coins, IndianRupee, ChevronDown, Star, Clock, Gift, Trophy, Users, Settings } from 'lucide-react'

export default function RewardsHubPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Header with Balance */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-600">Rewards</span>
            <span className="text-orange-500">Hub</span>
          </h1>
          
          {/* Balance Indicators */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-orange-100 px-3 py-2 rounded-full">
              <Coins className="w-5 h-5 text-orange-600" />
              <span className="text-orange-600 font-semibold">5</span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-100 px-3 py-2 rounded-full">
              <Gift className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-semibold">5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-4">
        {/* Hexagonal Icon Container */}
        <div className="relative mb-8">
          <div className="w-48 h-48 bg-sky-200 border-4 border-sky-100 transform rotate-45 relative">
            {/* Game Controller */}
            <div className="absolute inset-0 flex items-center justify-center transform -rotate-45">
              <Gamepad2 className="w-20 h-20 text-yellow-400" />
            </div>
            
            {/* Left Side Buttons */}
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 -rotate-45">
              <div className="grid grid-cols-2 gap-2">
                <div className="w-3 h-3 bg-sky-400 rounded-full"></div>
                <div className="w-3 h-3 bg-sky-400 rounded-full"></div>
                <div className="w-3 h-3 bg-sky-400 rounded-full"></div>
                <div className="w-3 h-3 bg-sky-400 rounded-full"></div>
              </div>
            </div>
            
            {/* Right Side Rupee Symbol */}
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 -rotate-45">
              <IndianRupee className="w-8 h-8 text-sky-400" />
            </div>
            
            {/* Floating Coins */}
            <div className="absolute inset-0 transform -rotate-45">
              <div className="absolute top-2 left-8">
                <Coins className="w-6 h-6 text-amber-400 animate-bounce" style={{ animationDelay: '0s' }} />
              </div>
              <div className="absolute top-4 right-6">
                <Coins className="w-5 h-5 text-amber-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
              </div>
              <div className="absolute bottom-6 left-6">
                <Coins className="w-4 h-4 text-amber-400 animate-bounce" style={{ animationDelay: '1s' }} />
              </div>
              <div className="absolute bottom-4 right-8">
                <Coins className="w-5 h-5 text-amber-400 animate-bounce" style={{ animationDelay: '1.5s' }} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Title Text */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">
            <span className="text-blue-600">REWARDS</span>{' '}
            <span className="text-black">HUB</span>
          </h1>
        </div>

        {/* How to Win Coins Banner */}
        <div className="w-full max-w-md bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-center text-white mb-8">
          <h2 className="text-2xl font-bold mb-3">How To Win Coins?</h2>
          <button className="bg-yellow-300 text-orange-700 px-4 py-2 rounded-lg font-medium hover:bg-yellow-200 transition-colors">
            More Detail
          </button>
          <div className="flex justify-end mt-2">
            <div className="flex space-x-1">
              <Coins className="w-6 h-6 text-yellow-200" />
              <Coins className="w-6 h-6 text-yellow-200" />
              <Coins className="w-6 h-6 text-yellow-200" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="w-full max-w-md space-y-4">
          <div className="bg-green-100 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                  <Gift className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Daily Bonus</h3>
                  <p className="text-sm text-gray-600">Get your daily reward</p>
                </div>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                Get
              </button>
            </div>
          </div>

          <div className="bg-blue-100 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Video Task</h3>
                  <p className="text-sm text-gray-600">Watch videos to earn</p>
                </div>
              </div>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                Watch
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Refer & Earn</h3>
                  <p className="text-sm text-gray-600">Invite friends to earn</p>
                </div>
              </div>
              <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
                Refer
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Patterned Section */}
      <div className="relative h-[40vh] bg-steel-blue overflow-hidden">
        {/* Wavy Top Border */}
        <div className="absolute -top-8 left-0 right-0 h-16">
          <svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              opacity=".25" 
              fill="white"
            />
            <path 
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.71,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
              opacity=".5" 
              fill="white"
            />
            <path 
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
              fill="white"
            />
          </svg>
        </div>
        
        {/* Line-Art Pattern Icons */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-6 gap-8 opacity-20">
            <div className="text-sky-100 text-2xl">✍️</div>
            <div className="text-sky-100 text-2xl">💬</div>
            <div className="text-sky-100 text-2xl">🎵</div>
            <div className="text-sky-100 text-2xl">🔍</div>
            <div className="text-sky-100 text-2xl">💡</div>
            <div className="text-sky-100 text-2xl">❓</div>
            <div className="text-sky-100 text-2xl">❗</div>
            <div className="text-sky-100 text-2xl">🌍</div>
            <div className="text-sky-100 text-2xl">🏆</div>
            <div className="text-sky-100 text-2xl">🎬</div>
            <div className="text-sky-100 text-2xl">👓</div>
            <div className="text-sky-100 text-2xl">✉️</div>
            <div className="text-sky-100 text-2xl">🧩</div>
            <div className="text-sky-100 text-2xl">😊</div>
            <div className="text-sky-100 text-2xl">⚙️</div>
            <div className="text-sky-100 text-2xl">🎯</div>
          </div>
        </div>
      </div>
    </div>
  )
}
