'use client'

import { useState, useEffect, useRef } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { countries, getCountryById } from '@/lib/vpn'

export default function HomePage() {
  const [isConnected, setIsConnected] = useState(false)
  const [selectedCountryId, setSelectedCountryId] = useState('sg')
  const [currentIp, setCurrentIp] = useState('103.45.12.78')
  const [currentLocation, setCurrentLocation] = useState('India — Your real location')
  const [globeRotation, setGlobeRotation] = useState(0)
  const [pulseScale, setPulseScale] = useState(1)
  const animationFrameRef = useRef<number | undefined>(undefined)

  const selectedCountry = getCountryById(selectedCountryId)

  // Animate globe rotation
  useEffect(() => {
    const animate = () => {
      setGlobeRotation(prev => (prev + 0.05) % 360)
      animationFrameRef.current = requestAnimationFrame(animate)
    }
    animationFrameRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Pulse animation for orbit ring
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale(prev => prev === 1 ? 1.02 : 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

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
    if (isConnected) {
      const country = getCountryById(countryId)
      if (country) {
        setCurrentLocation(`${country.name} — ${country.city}`)
      }
    }
  }

  return (
    <div className="min-h-screen bg-orbit-navy">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orbit-cyan/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orbit-cyan/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orbit-cyan/3 rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="flex-1 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Top Bar - IP & Location */}
          <div className="mb-6 sm:mb-8">
            <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl p-4 sm:p-5 card-glow">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-navy-400 uppercase tracking-wider">Your IP Address</p>
                    <p className="font-mono text-white text-sm sm:text-base">{currentIp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-l border-orbit-cyan/10 pl-4 sm:pl-6">
                  <div className="w-10 h-10 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-navy-400 uppercase tracking-wider">Current Location</p>
                    <p className="font-medium text-white text-sm sm:text-base truncate max-w-xs sm:max-w-md">{currentLocation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">

            {/* Left Sidebar - Country List */}
            <aside className="lg:col-span-4 order-2 lg:order-1">
              <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl overflow-hidden card-glow">
                <div className="px-5 py-4 border-b border-orbit-cyan/10">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Server Locations
                  </h2>
                </div>
                <div className="divide-y divide-orbit-cyan/5">
                  {countries.map((country) => (
                    <button
                      key={country.id}
                      onClick={() => handleCountrySelect(country.id)}
                      className={`w-full px-5 py-4 flex items-center gap-3 transition-all duration-200 ${
                        selectedCountryId === country.id
                          ? 'bg-orbit-cyan/10'
                          : 'hover:bg-orbit-cyan/5'
                      }`}
                      aria-pressed={selectedCountryId === country.id}
                    >
                      <span className="text-2xl" aria-hidden="true">{country.flag}</span>
                      <div className="flex-1 min-w-0 text-left">
                        <p className={`font-semibold truncate ${
                          selectedCountryId === country.id ? 'text-orbit-cyan' : 'text-white'
                        }`}>
                          {country.name}
                        </p>
                        <p className="text-xs text-navy-400 truncate">{country.city}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="flex items-center gap-1 text-xs font-mono text-navy-300">
                          <svg className="w-3.5 h-3.5 text-orbit-cyan/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          {country.ping} ms
                        </span>
                        <div className="w-24 h-1.5 bg-navy-800 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-orbit-cyan to-orbit-cyan/60 transition-all duration-500"
                            style={{ width: `${country.load}%` }}
                          />
                        </div>
                      </div>
                      {selectedCountryId === country.id && (
                        <svg className="w-5 h-5 text-orbit-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Center - Globe & Connect Button */}
            <section className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-center">
              {/* Globe with Orbit Ring */}
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto mb-6 sm:mb-8 flex flex-col items-center">
                <div className="relative" style={{ transform: `rotate(${globeRotation}deg)` }}>
                  {/* Outer glow rings */}
                  <div className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-r from-orbit-cyan/30 via-transparent to-orbit-cyan/30 opacity-50 animate-pulse" style={{ animationDuration: '3s' }} />
                  <div className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-r from-orbit-cyan/20 via-transparent to-orbit-cyan/20 opacity-30 animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />

                  {/* Orbit ring */}
                  <div className="relative">
                    <svg className="w-full h-auto block" viewBox="0 0 300 300" aria-hidden="true">
                      <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Orbit path - back half */}
                      <ellipse
                        cx="150"
                        cy="150"
                        rx="135"
                        ry="45"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="2"
                        strokeOpacity="0.3"
                        strokeDasharray="8 12"
                        transform="rotate(-30 150 150)"
                        style={{ filter: 'url(#glow)' }}
                      />

                      {/* Globe */}
                      <circle
                        cx="150"
                        cy="150"
                        r="100"
                        fill="url(#globeGradient)"
                        filter="url(#glow)"
                      />

                      {/* Globe inner glow */}
                      <circle
                        cx="150"
                        cy="150"
                        r="95"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="1"
                        strokeOpacity="0.2"
                      />

                      {/* Continents hint */}
                      <path
                        d="M80 110 Q100 100 120 115 Q130 130 110 140 Q90 135 80 110"
                        fill="#00C2FF"
                        fillOpacity="0.15"
                      />
                      <path
                        d="M180 100 Q200 95 220 110 Q210 125 190 135 Q175 120 180 100"
                        fill="#00C2FF"
                        fillOpacity="0.15"
                      />
                      <path
                        d="M120 180 Q140 175 160 185 Q155 200 135 205 Q115 195 120 180"
                        fill="#00C2FF"
                        fillOpacity="0.15"
                      />

                      {/* Orbit path - front half */}
                      <ellipse
                        cx="150"
                        cy="150"
                        rx="135"
                        ry="45"
                        fill="none"
                        stroke="url(#orbitGradient)"
                        strokeWidth="3"
                        strokeOpacity="0.9"
                        strokeDasharray="15 10"
                        transform="rotate(-30 150 150)"
                        style={{ filter: 'url(#glow)' }}
                      />

                      {/* Orbit particles */}
                      <circle
                        cx="285"
                        cy="150"
                        r="4"
                        fill="#00C2FF"
                        filter="url(#glow)"
                        opacity="0.9"
                      />
                    </svg>

                    <defs>
                      <radialGradient id="globeGradient" cx="40%" cy="40%" r="70%">
                        <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="#063B5C" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#0F1B2D" stopOpacity="1" />
                      </radialGradient>
                      <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.4" />
                        <stop offset="50%" stopColor="#00C2FF" stopOpacity="1" />
                        <stop offset="100%" stopColor="#00C2FF" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                  </div>
                </div>

                {/* Selected country badge below globe */}
                {!isConnected && selectedCountry && (
                  <div className="mt-4 sm:mt-6 px-4 py-3 bg-orbit-navy/80 border border-orbit-cyan/20 rounded-xl card-glow flex items-center gap-3 w-full max-w-sm sm:max-w-md">
                    <span className="text-2xl" aria-hidden="true">{selectedCountry.flag}</span>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-white">{selectedCountry.name}</p>
                      <p className="text-xs text-navy-400">{selectedCountry.city}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-navy-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        {selectedCountry.ping} ms
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        {selectedCountry.load}%
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Connect Button */}
              <div className="w-full max-w-sm sm:max-w-md">
                <button
                  onClick={handleConnect}
                  className={`w-full aspect-square sm:aspect-[5/2] rounded-2xl font-bold text-lg sm:text-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orbit-cyan/50 focus:ring-offset-2 focus:ring-offset-orbit-navy ${
                    isConnected
                      ? 'bg-gradient-to-br from-red-500 to-red-600 text-white connect-glow hover:from-red-500/90 hover:to-red-600/90'
                      : 'bg-gradient-to-br from-orbit-cyan to-[#0099CC] text-orbit-navy connect-glow hover:from-orbit-cyan hover:to-[#0088BB]'
                  }`}
                  aria-pressed={isConnected}
                  style={{ transform: `scale(${pulseScale})` }}
                >
                  {isConnected ? 'DISCONNECT' : 'CONNECT'}
                </button>

                {/* Status Text */}
                <p className="mt-4 text-center text-sm sm:text-base font-medium">
                  {isConnected
                    ? `Connected to ${selectedCountry?.name || 'Singapore'}`
                    : 'Disconnected'
                  }
                </p>

                {isConnected && selectedCountry && (
                  <p className="mt-1 text-center text-xs text-navy-400">
                    Your traffic is encrypted • {selectedCountry.ping} ms ping
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Bottom Feature Row */}
          <div className="mt-8 sm:mt-12">
            <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl p-4 sm:p-6 card-glow">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {/* Kill Switch */}
                <button className="flex flex-col items-center gap-2 p-4 bg-navy-900/50 border border-orbit-cyan/10 rounded-xl hover:border-orbit-cyan/30 hover:bg-navy-900 transition-all duration-200">
                  <div className="w-12 h-12 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-white">Kill Switch</span>
                  <span className="text-xs text-navy-400">Blocks traffic if VPN drops</span>
                </button>

                {/* Auto-Connect */}
                <button className="flex flex-col items-center gap-2 p-4 bg-navy-900/50 border border-orbit-cyan/10 rounded-xl hover:border-orbit-cyan/30 hover:bg-navy-900 transition-all duration-200">
                  <div className="w-12 h-12 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-white">Auto-Connect</span>
                  <span className="text-xs text-navy-400">Connect on startup</span>
                </button>

                {/* Fastest Server */}
                <button className="flex flex-col items-center gap-2 p-4 bg-navy-900/50 border border-orbit-cyan/10 rounded-xl hover:border-orbit-cyan/30 hover:bg-navy-900 transition-all duration-200">
                  <div className="w-12 h-12 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-white">Fastest Server</span>
                  <span className="text-xs text-navy-400">Auto-select best</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}