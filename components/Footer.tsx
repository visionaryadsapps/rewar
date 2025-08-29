'use client'

import Link from 'next/link'
import { Gamepad2, Coins, Trophy, Users, Star } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Earn Rewards',
      links: [
        { name: 'Play Games', href: '/games', icon: Trophy },
        { name: 'Complete Surveys', href: '/surveys', icon: Star },
        { name: 'Refer Friends', href: '/referral', icon: Users },
        { name: 'Daily Bonus', href: '/rewards-hub', icon: Coins }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help & FAQ', href: '/help', icon: Star },
        { name: 'Contact Us', href: '/contact', icon: Users },
        { name: 'Terms of Service', href: '/terms', icon: Star },
        { name: 'Privacy Policy', href: '/privacy', icon: Star }
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-blue-400">Rewards</span>
                <span className="text-orange-400">Hub</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              Earn coins by playing games, completing surveys, and referring friends. 
              Join e-sport tournaments and win big rewards!
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-lg font-semibold text-white">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      <link.icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Rewards Hub. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy
              </Link>
              <Link href="/help" className="text-gray-400 hover:text-white text-sm transition-colors">
                Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
