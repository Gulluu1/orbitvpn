'use client'

import { useState } from 'react'
import { countries, getCountryById, type Country } from '@/lib/vpn'

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fast Servers',
    description: 'Lightning-fast connections across 100+ locations worldwide. Optimized network with WireGuard protocol for maximum speed.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Strong Encryption',
    description: 'Military-grade AES-256 encryption with ChaCha20-Poly1305. Your data stays private from ISPs, hackers, and surveillance.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'Multiple Locations',
    description: 'Choose from servers in 60+ countries. Switch locations instantly to access content from anywhere in the world.',
  },
]

export default function HomePage() {
  const [isConnected, setIsConnected] = useState(false)
  const [selectedCountryId, setSelectedCountryId] = useState('sg')
  const [currentIp, setCurrentIp] = useState('103.45.12.78')
  const [currentLocation, setCurrentLocation] = useState('India — Your real location')

  const selectedCountry = getCountryById(selectedCountryId)

  const handleConnect = () => {
    if (!isConnected && selectedCountry) {
      setIsConnected(true)
      setCurrentIp('185.220.101.42')
      setCurrentLocation(`${selectedCountry.name} — ${selectedCountry.city}`)
    } else {
      setIsConnected(false)
      setCurrentIp('103.45.12.78')
      setCurrentLocation('India — Your real location')
    }
  }

  const handleCountrySelect = (countryId: string) => {
    setSelectedCountryId(countryId)
    // If already connected, update the location immediately
    if (isConnected) {
      const country = getCountryById(countryId)
      if (country) {
        setCurrentLocation(`${country.name} — ${country.city}`)
      }
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* VPN Status Card */}
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-navy-900/60 border border-cyan-500/10 rounded-2xl p-6 md:p-8">
            {/* Status Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4
                  {isConnected
                    ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                    : 'bg-navy-950 border border-cyan-500/20 text-navy-300'
                  }">
                  <span
                    className={`relative flex h-2 w-2 rounded-full ${
                      isConnected ? 'bg-green-400' : 'bg-navy-500'
                    }`}
                    aria-hidden="true"
                  >
                    {isConnected && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" aria-hidden="true" />
                    )}
                  </span>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </div>
                <p className="text-navy-400 text-sm">
                  {isConnected ? 'Your traffic is encrypted' : 'Your traffic is visible'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-2">
                <div className="bg-navy-950 rounded-xl p-4">
                  <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">Current IP</p>
                  <p className="font-mono text-white text-sm break-all">{currentIp}</p>
                </div>
                <div className="bg-navy-950 rounded-xl p-4">
                  <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">Current Location</p>
                  <p className="font-medium text-white text-sm truncate">{currentLocation}</p>
                </div>
              </div>
            </div>

            {/* Connect Button */}
            <button
              onClick={handleConnect}
              className={`w-full py-5 px-8 rounded-xl text-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-navy-900 ${
                isConnected
                  ? 'bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 hover:border-red-500/50'
                  : 'bg-cyan-500 text-navy-950 hover:bg-cyan-400'
              }`}
              aria-pressed={isConnected}
            >
              {isConnected ? 'Disconnect' : 'Connect'}
            </button>

            {/* Selected Country Display (when disconnected) */}
            {!isConnected && selectedCountry && (
              <div className="mt-6 pt-6 border-t border-cyan-500/10">
                <p className="text-xs text-navy-400 uppercase tracking-wider mb-2">Selected Location</p>
                <div className="flex items-center justify-center gap-3 px-4 py-3 bg-navy-950 rounded-xl">
                  <span className="text-2xl" aria-hidden="true">{selectedCountry.flag}</span>
                  <div className="text-left">
                    <p className="font-semibold text-white">{selectedCountry.name}</p>
                    <p className="text-xs text-navy-400">{selectedCountry.city}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-navy-400">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {selectedCountry.ping} ms
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      {selectedCountry.load}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Country List */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-navy-900/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Choose Your Location</h2>
          <div className="bg-navy-900/60 border border-cyan-500/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-cyan-500/10">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-navy-400 uppercase tracking-wider">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-navy-400 uppercase tracking-wider hidden sm:table-cell">City</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-navy-400 uppercase tracking-wider">Ping</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-navy-400 uppercase tracking-wider">Load</th>
                  </tr>
                </thead>
                <tbody>
                  {countries.map((country) => (
                    <tr
                      key={country.id}
                      onClick={() => handleCountrySelect(country.id)}
                      className={`cursor-pointer transition-colors ${
                        selectedCountryId === country.id
                          ? 'bg-cyan-500/10'
                          : 'hover:bg-navy-950/50'
                      }`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleCountrySelect(country.id)
                        }
                      }}
                      aria-pressed={selectedCountryId === country.id}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl" aria-hidden="true">{country.flag}</span>
                          <span className={`font-medium ${selectedCountryId === country.id ? 'text-cyan-400' : 'text-white'}`}>
                            {country.name}
                          </span>
                          {selectedCountryId === country.id && (
                            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-navy-300 hidden sm:table-cell">{country.city}</td>
                      <td className="px-4 py-4 text-right font-mono text-navy-300">{country.ping} ms</td>
                      <td className="px-4 py-4 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            country.load < 30
                              ? 'bg-green-500/20 text-green-400'
                              : country.load < 60
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {country.load}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose OrbitVPN?</h2>
            <p className="text-navy-300 text-lg max-w-2xl mx-auto">
              Built for speed, security, and privacy. Every feature designed to protect your online freedom.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <article
                key={index}
                className="bg-navy-900/60 border border-cyan-500/10 rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-navy-300 leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}