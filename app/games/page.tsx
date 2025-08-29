'use client'

import { ChevronLeft, Smartphone, Star, Play, Trophy } from 'lucide-react'
import Link from 'next/link'

interface GameCard {
  id: string
  title: string
  thumbnail: string
  reward: string
  rating: number
  platform: 'android' | 'ios' | 'web'
}

const games: GameCard[] = [
  {
    id: '1',
    title: 'Sky Plunger',
    thumbnail: '/api/placeholder/200/150',
    reward: '+1.8M',
    rating: 4.5,
    platform: 'android'
  },
  {
    id: '2',
    title: 'Wishing Well',
    thumbnail: '/api/placeholder/200/150',
    reward: '+1.86M',
    rating: 4.3,
    platform: 'android'
  },
  {
    id: '3',
    title: 'Merge Master',
    thumbnail: '/api/placeholder/200/150',
    reward: '+1.8M',
    rating: 4.7,
    platform: 'android'
  },
  {
    id: '4',
    title: 'Pinata Fiesta',
    thumbnail: '/api/placeholder/200/150',
    reward: '+54.67k',
    rating: 4.2,
    platform: 'android'
  },
  {
    id: '5',
    title: 'Pirates Treasure',
    thumbnail: '/api/placeholder/200/150',
    reward: '+1.8M',
    rating: 4.6,
    platform: 'android'
  },
  {
    id: '6',
    title: 'Forest Cleaner',
    thumbnail: '/api/placeholder/200/150',
    reward: '+1.8M',
    rating: 4.4,
    platform: 'android'
  }
]

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Games</h1>
          </div>
          
          {/* Balance Indicators */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-orange-100 px-3 py-2 rounded-full">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-orange-600 font-semibold text-sm">5</span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-100 px-3 py-2 rounded-full">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span className="text-blue-600 font-semibold text-sm">5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="px-4 py-4">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-md font-medium flex items-center justify-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>Game</span>
          </button>
          <button className="flex-1 text-gray-600 py-2 px-4 rounded-md font-medium flex items-center justify-center space-x-2">
            <div className="w-4 h-4 bg-gray-400 rounded"></div>
            <span>Offers</span>
          </button>
          <button className="flex-1 text-gray-600 py-2 px-4 rounded-md font-medium flex items-center justify-center space-x-2">
            <div className="w-4 h-4 bg-gray-400 rounded"></div>
            <span>Surveys</span>
          </button>
        </div>
      </div>

      {/* Games Grid */}
      <div className="px-4 pb-8">
        <div className="grid grid-cols-2 gap-4">
          {games.map((game) => (
            <div key={game.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              {/* Game Thumbnail */}
              <div className="relative">
                <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-2">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-xs text-gray-600 font-medium">{game.title}</p>
                  </div>
                </div>
                
                {/* Platform Icon */}
                <div className="absolute top-2 right-2">
                                   <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                   <Smartphone className="w-3 h-3 text-gray-600" />
                 </div>
                </div>
              </div>
              
              {/* Game Info */}
              <div className="p-3">
                <h3 className="font-semibold text-gray-900 text-sm mb-2 truncate">
                  {game.title}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(game.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-1">{game.rating}</span>
                </div>
                
                {/* Reward */}
                <div className="text-right">
                  <span className="text-red-500 font-bold text-lg">{game.reward}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-pink-500 rounded"></div>
            </div>
            <span className="text-xs text-gray-500">Store</span>
          </div>
          
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs text-blue-600 font-medium">Games</span>
          </div>
          
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-pink-500 rounded"></div>
            </div>
            <span className="text-xs text-gray-500">Rewards</span>
          </div>
          
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-pink-500 rounded"></div>
            </div>
            <span className="text-xs text-gray-500">Profile</span>
          </div>
        </div>
      </div>
    </div>
  )
}
