'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronDown, ChevronUp, Mail, LogOut, X } from 'lucide-react'
import Link from 'next/link'

interface FAQItem {
  id: string
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'Q: Why a transaction pending',
    answer: 'it will take up to 48 h to transfer request, some time it will take even more please be patient.'
  },
  {
    id: '2',
    question: 'Q: Why a transaction Refunded?',
    answer: 'Transactions may be refunded due to various reasons including insufficient funds, technical issues, or policy violations.'
  },
  {
    id: '3',
    question: 'Q: Why a transaction Rejected',
    answer: 'Transactions can be rejected due to invalid information, security concerns, or system errors.'
  },
  {
    id: '4',
    question: 'Q: i have some suggestions & or complaints',
    answer: 'We welcome your feedback. Please use the contact form below or email us directly.'
  },
  {
    id: '5',
    question: 'Q: Attention ! It is prohibited to do following:',
    answer: 'Please review our terms of service for prohibited activities and ensure compliance with our policies.'
  }
]

export default function HelpPage() {
  const [expandedItem, setExpandedItem] = useState<string | null>('1')
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const toggleItem = (id: string) => {
    setExpandedItem(expandedItem === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Help & FAQS</h1>
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {faqItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{item.question}</span>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {expandedItem === item.id ? (
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  )}
                </div>
              </button>
              
              {expandedItem === item.id && (
                <div className="px-4 pb-4">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Email Us Button */}
      <div className="px-4 py-6">
        <button className="w-full bg-sky-400 hover:bg-sky-500 text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center space-x-2">
          <Mail className="w-5 h-5" />
          <span>Email Us</span>
        </button>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden">
            {/* Modal Header */}
            <div className="bg-red-500 relative">
              <div className="absolute top-0 left-0 w-16 h-16 bg-white rounded-full -ml-8 -mt-8 opacity-20"></div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-white">Log Out</h3>
              </div>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 text-center">
              <p className="text-gray-700 mb-6">
                You Will Be Logout From App & Redirect To Login Screen
              </p>
              
              {/* Modal Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowLogoutModal(false)
                    // Handle logout logic here
                  }}
                  className="flex-1 bg-red-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors"
                >
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
