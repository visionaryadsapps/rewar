import Link from 'next/link'
import { Gamepad2, Coins, Trophy, Users, Star, ArrowRight, Play, Gift, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      title: 'Play Games',
      description: 'Earn coins by playing exciting mobile games',
      icon: Gamepad2,
      color: 'from-blue-500 to-purple-600',
      href: '/games'
    },
    {
      title: 'Complete Surveys',
      description: 'Answer surveys and earn rewards instantly',
      icon: Star,
      color: 'from-green-500 to-teal-600',
      href: '/surveys'
    },
    {
      title: 'Refer Friends',
      description: 'Invite friends and earn bonus coins',
      icon: Users,
      color: 'from-orange-500 to-red-600',
      href: '/referral'
    },
    {
      title: 'Win Jackpots',
      description: 'Participate in tournaments and win big',
      icon: Trophy,
      color: 'from-yellow-500 to-orange-600',
      href: '/jackpot'
    }
  ]

  const quickActions = [
    {
      title: 'Daily Bonus',
      description: 'Claim your daily reward',
      icon: Gift,
      action: 'Get',
      color: 'bg-green-100 text-green-700'
    },
    {
      title: 'Video Tasks',
      description: 'Watch videos to earn',
      icon: Play,
      action: 'Watch',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      title: 'App Tasks',
      description: 'Try new apps and earn',
      icon: TrendingUp,
      action: 'Try',
      color: 'bg-purple-100 text-purple-700'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-sky-400 rounded-full mb-6">
                <Gamepad2 className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">Rewards Hub</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Earn coins by playing games, completing surveys, and referring friends. 
                Join e-sport tournaments and win big rewards!
              </p>
              
              {/* Balance Display */}
              <div className="flex items-center justify-center space-x-6 mb-8">
                <div className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
                  <Coins className="w-5 h-5 text-orange-600" />
                  <span className="text-orange-600 font-semibold">5</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
                  <Gift className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-600 font-semibold">5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How to Earn Rewards
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group block"
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center justify-center text-blue-600 group-hover:text-blue-700 transition-colors">
                    <span className="font-medium">Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Quick Actions
          </h2>
          
          <div className="max-w-2xl mx-auto space-y-4">
            {quickActions.map((action, index) => (
              <div key={action.title} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center`}>
                      <action.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                  <button className={`px-4 py-2 rounded-lg font-medium ${action.color} hover:opacity-80 transition-opacity`}>
                    {action.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-6xl mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Earning?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of users who are already earning rewards daily
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/rewards-hub"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
              >
                Explore Rewards
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-gray-600">Coins Distributed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">100+</div>
              <div className="text-gray-600">Games Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
