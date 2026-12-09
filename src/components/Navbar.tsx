'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-orbit-navy/95 backdrop-blur-xl border-b border-orbit-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2" aria-label="OrbitVPN Home">
              <svg
                className="w-8 h-8 text-orbit-cyan"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M16 6C21.5228 6 26 10.4772 26 16C26 21.5228 21.5228 26 16 26C10.4772 26 6 21.5228 6 16C6 10.4772 10.4772 6 16 6Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="16" cy="16" r="4" fill="currentColor" />
              </svg>
              <span className="text-xl font-bold text-white tracking-tight">OrbitVPN</span>
            </Link>
            <span className="hidden sm:block text-orbit-cyan/70 text-sm font-medium px-3 py-1 border-l border-orbit-cyan/20 ml-2">
              Duniya bhar mein, ek orbit mein
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/pricing"
              className="text-navy-300 hover:text-orbit-cyan transition-colors text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-orbit-cyan/10"
            >
              Pricing
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-navy-300 hover:text-orbit-cyan transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="py-4 border-t border-orbit-cyan/10">
            <p className="px-4 text-center text-navy-400 text-sm">OrbitVPN — Fast, Private, Secure</p>
            <Link
              href="/pricing"
              className="block px-4 py-2 text-center text-orbit-cyan hover:text-orbit-cyan/80 transition-colors text-sm font-medium"
            >
              Pricing
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}