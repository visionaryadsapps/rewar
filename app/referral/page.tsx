'use client'

import { useState } from 'react'
import { ChevronLeft, Copy, Share2, Users, Gift, Star, Facebook, Instagram, MessageCircle, Twitter, Youtube } from 'lucide-react'
import Link from 'next/link'

export default function ReferralPage() {
  const [activeTab, setActiveTab] = useState<'invite' | 'earnings'>('invite')
  const [referralCode] = useState('Mhsuidhs45')

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralCode)
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const socialPlatforms = [
    { name: 'WhatsApp', icon: MessageCircle, color: 'bg-green-500', action: 'Share' },
    { name: 'Facebook', icon: Facebook, color: 'bg-blue-600', action: 'Like Us' },
    { name: 'Messenger', icon: MessageCircle, color: 'bg-blue-500', action: 'Send' },
    { name: 'Twitter', icon: Twitter, color: 'bg-sky-500', action: 'Tweet' },
    { name: 'Instagram', icon: Instagram, color: 'bg-gradient-to-r from-pink-500 to-orange-500', action: 'Follow' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Refer & Earn</h1>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="px-4 py-4">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button
            onClick={() => setActiveTab('invite')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'invite'
                ? 'bg-green-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Invite
          </button>
          <button
            onClick={() => setActiveTab('earnings')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'earnings'
                ? 'bg-green-500 text-white'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Earnings
          </button>
        </div>
      </div>

      {activeTab === 'invite' ? (
        <div className="px-4 py-6 space-y-6">
          {/* Referral Code Section */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Invite your Friend, Earn Coins!</h2>
            <p className="text-gray-600 mb-4">Copy your code, share it with your friends</p>
            
            {/* Referral Code Display */}
            <div className="bg-blue-100 rounded-lg p-4 mb-4 relative">
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-bold text-blue-800">{referralCode}</span>
                <button
                  onClick={copyToClipboard}
                  className="p-2 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Copy className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            </div>
            
            <p className="text-gray-500 text-sm mb-6">Or</p>
            
            {/* Social Media Sharing */}
            <div className="grid grid-cols-5 gap-4 mb-8">
              {socialPlatforms.map((platform) => (
                <div key={platform.name} className="text-center">
                  <div className={`w-12 h-12 ${platform.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                    <platform.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">{platform.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Referral Code Input */}
          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Have a referral Code?</h3>
            <div className="flex space-x-3">
              <input
                type="text"
                placeholder="Enter Code"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Validate
              </button>
            </div>
          </div>

          {/* Referral Benefits */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 text-center">Refer friends and earn coins & tickets</h3>
            
            <div className="space-y-3">
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Gift className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">What i will get?</h4>
                    <p className="text-sm text-gray-600">You Will Get 500 Coin +10 tickets</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">What my friend gets?</h4>
                    <p className="text-sm text-gray-600">Your friend will also get coins & tickets</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">When my friend earns?</h4>
                    <p className="text-sm text-gray-600">You get 10% of their earnings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Referral FAQ */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2">
              <h3 className="text-lg font-bold text-gray-900">Referral FAQS</h3>
              <Link href="/help" className="text-sm text-gray-500 hover:text-blue-600">
                View More
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 py-6 space-y-6">
          {/* My Earnings Content */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-4">My Earnings</h2>
            
            {/* Earnings Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 text-white">
                <div className="text-2xl font-bold">00.00</div>
                <div className="text-sm opacity-90">Referral Coins</div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-4 text-white">
                <div className="text-2xl font-bold">00.00</div>
                <div className="text-sm opacity-90">Referral Tickets</div>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Claim Reward
            </button>
          </div>
          
          {/* Referral History */}
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Referral History</h3>
              <Link href="/referral-history" className="text-sm text-gray-500 hover:text-blue-600">
                View All
              </Link>
            </div>
            
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">No referrals yet</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
