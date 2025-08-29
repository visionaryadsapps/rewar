'use client'

import { ChevronLeft, User, History, Star, HelpCircle, Shield, FileText, LogOut, Facebook, Instagram, MessageCircle, Youtube, Copy, Heart, ShoppingCart, Coins, Trophy } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with Blue Background */}
      <div className="bg-gradient-to-br from-sky-400 to-blue-500 px-4 py-8 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 text-2xl">⭐</div>
          <div className="absolute top-8 right-8 text-xl">✨</div>
          <div className="absolute bottom-8 left-8 text-lg">🌟</div>
          <div className="absolute bottom-4 right-4 text-xl">💫</div>
        </div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-2xl font-bold text-white mb-6">Profile</h1>
          
          {/* User Avatar */}
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <User className="w-12 h-12 text-gray-600" />
          </div>
          
          {/* User Name */}
          <h2 className="text-xl font-bold text-white mb-2">Anna Howard</h2>
          
          {/* User ID */}
          <div className="flex items-center justify-center space-x-2 text-white/90">
            <span className="text-sm">4DdorZmivy</span>
            <button className="p-1 hover:bg-white/20 rounded transition-colors">
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-6 -mt-6 relative z-20">
        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="flex space-x-1">
                <Coins className="w-5 h-5" />
                <Coins className="w-5 h-5" />
                <Coins className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-bold">100.00</div>
            <div className="text-sm opacity-90">Coin</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="flex space-x-1">
                <div className="w-5 h-5 bg-white/20 rounded"></div>
                <div className="w-5 h-5 bg-white/20 rounded"></div>
              </div>
            </div>
            <div className="text-2xl font-bold">0.00</div>
            <div className="text-sm opacity-90">Ticket</div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4 mb-8">
          <Link href="/account-history" className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <History className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium text-gray-900">Account History</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </Link>

          <Link href="/my-rewards" className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-green-600" />
              </div>
              <span className="font-medium text-gray-900">My Rewards</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </Link>

          <Link href="/help" className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-purple-600" />
              </div>
              <span className="font-medium text-gray-900">Help & FAQs</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </Link>

          <Link href="/privacy" className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-indigo-600" />
              </div>
              <span className="font-medium text-gray-900">Privacy Policy</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </Link>

          <Link href="/terms" className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <span className="font-medium text-gray-900">Term & Conditions</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </Link>

          <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <span className="font-medium text-gray-900">Log Out</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </button>
        </div>

        {/* Social Media Links */}
        <div className="space-y-4 mb-8">
          <h3 className="text-lg font-semibold text-gray-900">Follow Us</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Facebook className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-gray-900">Facebook</span>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Like Us
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full flex items-center justify-center">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-gray-900">Instagram</span>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Follow us
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-gray-900">Telegram</span>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Join Us
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <Youtube className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-gray-900">Youtube</span>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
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
            <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
              <Trophy className="w-4 h-4 text-pink-600" />
            </div>
            <span className="text-xs text-gray-500">Games</span>
          </div>
          
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-pink-500 rounded"></div>
            </div>
            <span className="text-xs text-gray-500">Rewards</span>
          </div>
          
          <div className="flex flex-col items-center space-y-1">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs text-blue-600 font-medium">Profile</span>
          </div>
        </div>
      </div>
    </div>
  )
}
