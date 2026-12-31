'use client'

import { useState, useEffect, useRef } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { countries, getCountryById } from '@/lib/vpn'


// Real inline-SVG flags (no emoji, so they never render as SG/IN letters).
function FlagIcon({ code, label }: { code: string; label: string }) {
  const common = 'block h-6 w-9 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-white/25'
  const svgProps = {
    className: common,
    viewBox: '0 0 36 24',
    role: 'img' as const,
    'aria-label': `${label} flag`,
    preserveAspectRatio: 'none' as const,
  }
  switch (code) {
    case 'sg':
      return (
        <svg {...svgProps}>
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="8" cy="6" r="3.6" fill="#FFFFFF" />
          <circle cx="9.6" cy="6" r="3.1" fill="#EF3340" />
          <g fill="#FFFFFF">
            <circle cx="14" cy="3.4" r="0.9" /><circle cx="16.4" cy="5" r="0.9" />
            <circle cx="15.4" cy="7.8" r="0.9" /><circle cx="12.6" cy="7.8" r="0.9" />
            <circle cx="11.6" cy="5" r="0.9" />
          </g>
        </svg>
      )
    case 'in':
      return (
        <svg {...svgProps}>
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="3.2" fill="none" stroke="#000080" strokeWidth="1" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
          <g stroke="#000080" strokeWidth="0.6">
            <path d="M18 8.8v6.4M14.8 12h6.4M15.7 9.7l4.6 4.6M20.3 9.7l-4.6 4.6" />
          </g>
        </svg>
      )
    case 'de':
      return (
        <svg {...svgProps}>
          <rect width="36" height="8" fill="#000000" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCC00" />
        </svg>
      )
    case 'us':
      return (
        <svg {...svgProps}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <g fill="#B22234">
            <rect width="36" height="3.7" /><rect y="7.4" width="36" height="3.7" />
            <rect y="14.8" width="36" height="3.7" /><rect y="22.2" width="36" height="1.8" />
          </g>
          <rect width="16" height="11.1" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="3" cy="2.8" r="0.9" /><circle cx="8" cy="2.8" r="0.9" /><circle cx="13" cy="2.8" r="0.9" />
            <circle cx="3" cy="5.6" r="0.9" /><circle cx="8" cy="5.6" r="0.9" /><circle cx="13" cy="5.6" r="0.9" />
            <circle cx="3" cy="8.4" r="0.9" /><circle cx="8" cy="8.4" r="0.9" /><circle cx="13" cy="8.4" r="0.9" />
          </g>
        </svg>
      )
    case 'uk':
      return (
        <svg {...svgProps}>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0l36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.8" />
          <path d="M0 0l36 24M36 0L0 24" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M18 0v24M0 12h36" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M18 0v24M0 12h36" stroke="#C8102E" strokeWidth="4.8" />
        </svg>
      )
    case 'jp':
      return (
        <svg {...svgProps}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5" fill="#BC002D" />
        </svg>
      )
    default:
      return (
        <svg {...svgProps}>
          <rect width="36" height="24" fill="#243B53" />
          <text x="18" y="15.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
            {code.toUpperCase()}
          </text>
        </svg>
      )
  }
}

// Ping quality: LOWER ping is better, so a LONGER bar means a faster server.
function pingBarPercent(ping: number): number {
  return Math.max(8, Math.min(100, Math.round(100 - ping / 2)))
}
function pingBarColor(ping: number): string {
  if (ping < 60) return 'bg-green-400'
  if (ping < 120) return 'bg-orbit-cyan'
  return 'bg-amber-400'
}
function pingQualityLabel(ping: number): string {
  if (ping < 60) return 'Fast'
  if (ping < 120) return 'Good'
  return 'Slow'
}

export default function HomePage() {
  const [isConnected, setIsConnected] = useState(false)
  const [selectedCountryId, setSelectedCountryId] = useState('sg')
  const [currentIp, setCurrentIp] = useState('103.45.12.78')
  const [currentLocation, setCurrentLocation] = useState('India — Your real location')
  const [globeRotation, setGlobeRotation] = useState(0)
  const [pulseScale, setPulseScale] = useState(1)
  const [killSwitch, setKillSwitch] = useState(true)
  const [autoConnect, setAutoConnect] = useState(false)
  const [fastestServer, setFastestServer] = useState(false)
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

  const handleFastestServerToggle = () => {
    const next = !fastestServer
    setFastestServer(next)
    if (next) {
      const fastest = [...countries].sort((a, b) => a.ping - b.ping)[0]
      if (fastest) handleCountrySelect(fastest.id)
    }
  }

  const handleAutoConnectToggle = () => {
    const next = !autoConnect
    setAutoConnect(next)
    if (next && !isConnected) handleConnect()
  }

  // Determine display country for connected state (uses selected country when connected)
  const displayCountry = isConnected ? selectedCountry : getCountryById(selectedCountryId)

  // Country marker positions on globe (approximate lat/long mapped to SVG coordinates)
  // Globe center: 150, 150, radius: ~115
  const getMarkerX = (countryId: string): number => {
    const positions: Record<string, number> = {
      sg: 210,  // Singapore - Southeast Asia
      in: 178,  // India - South Asia
      de: 140,  // Germany - Central Europe
      us: 65,   // USA - North America
      uk: 125,  // UK - Western Europe
      jp: 200,  // Japan - East Asia
    }
    return positions[countryId] ?? 150
  }

  const getMarkerY = (countryId: string): number => {
    const positions: Record<string, number> = {
      sg: 165,  // Singapore - near equator
      in: 135,  // India - northern hemisphere
      de: 85,   // Germany - northern hemisphere
      us: 105,  // USA - northern hemisphere
      uk: 78,   // UK - far north
      jp: 95,   // Japan - northern hemisphere
    }
    return positions[countryId] ?? 150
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

      <main className="flex-1 pt-[4rem] pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Top Bar - IP & Location */}
          <div className="mb-2">
            <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl p-2 sm:p-2.5 card-glow">
              <div className="flex flex-row items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex w-9 h-9 rounded-xl bg-orbit-cyan/10 items-center justify-center">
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
                  <div className="hidden sm:flex w-9 h-9 rounded-xl bg-orbit-cyan/10 items-center justify-center">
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

          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">

            {/* Left Sidebar - Country List */}
            <aside className="lg:col-span-4 order-2 lg:order-1">
              <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl overflow-hidden card-glow">
                <div className="px-5 py-3 border-b border-orbit-cyan/10">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Server Locations
                  </h2>
                  <p className="mt-1 text-xs text-navy-400">
                    Ping: lower is better — a longer bar means a faster server.
                  </p>
                </div>
                <div className="divide-y divide-orbit-cyan/5">
                  {countries.map((country) => {
                    const isSelected = selectedCountryId === country.id
                    const isConnectedCountry = isConnected && isSelected
                    return (
                      <button
                        key={country.id}
                        onClick={() => handleCountrySelect(country.id)}
                        className={`w-full px-5 py-3 lg:py-2.5 flex items-center gap-3 transition-all duration-200 relative ${
                          isConnectedCountry
                            ? 'bg-orbit-cyan/10 border-r-4 border-orbit-cyan'
                            : isSelected
                            ? 'bg-orbit-cyan/10'
                            : 'hover:bg-orbit-cyan/5'
                        }`}
                        aria-pressed={isSelected}
                      >
                        <FlagIcon code={country.id} label={country.name} />
                        <div className="flex-1 min-w-0 text-left">
                          <p className={`font-semibold truncate ${
                            isConnectedCountry ? 'text-orbit-cyan' : isSelected ? 'text-orbit-cyan' : 'text-white'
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
                          <div
                            className="w-24 h-1.5 bg-navy-800 rounded-full overflow-hidden"
                            role="img"
                            aria-label={`Ping ${country.ping} milliseconds, ${pingQualityLabel(country.ping)}. Lower ping is better; longer bar means faster.`}
                            title={`Ping ${country.ping} ms — ${pingQualityLabel(country.ping)} (lower is better, longer bar = faster)`}
                          >
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${pingBarColor(country.ping)}`}
                              style={{ width: `${pingBarPercent(country.ping)}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-navy-400">
                            {pingQualityLabel(country.ping)} · load {country.load}%
                          </span>
                        </div>
                        {/* Connected badge */}
                        {isConnectedCountry && (
                          <span className="absolute right-5 flex items-center gap-1 px-2 py-1 bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-medium rounded-full">
                            <span className="relative flex h-1.5 w-1.5 rounded-full bg-green-400">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" aria-hidden="true" />
                            </span>
                            Connected
                          </span>
                        )}
                        {/* Selected checkmark (only when not connected) */}
                        {isSelected && !isConnected && (
                          <svg className="w-5 h-5 text-orbit-cyan flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>

            {/* Center - Globe & Connect Button */}
            <section className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-center">
              {/* Globe with Orbit Ring */}
              <div className="relative w-[130px] sm:w-[140px] lg:w-[110px] mx-auto mb-1.5 flex flex-col items-center">
                <div className="relative" style={{ transform: `rotate(${globeRotation}deg)` }}>
                  {/* Globe outer glow */}
                  <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-r from-orbit-cyan/40 via-orbit-cyan/20 to-orbit-cyan/40 opacity-60 blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
                  <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-r from-orbit-cyan/20 via-transparent to-orbit-cyan/20 opacity-40 animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />

                  {/* Orbit ring */}
                  <div className="relative">
                    <svg className="w-full h-auto block" viewBox="0 0 300 300" aria-hidden="true">
                      <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Globe base - brighter */}
                      <circle
                        cx="150"
                        cy="150"
                        r="115"
                        fill="#1E4A6B"
                        filter="url(#glow)"
                      />

                      {/* Globe shading - lighter highlight */}
                      <circle
                        cx="105"
                        cy="105"
                        r="70"
                        fill="#2E6B8E"
                        fillOpacity="0.4"
                      />

                      {/* Globe darker edge */}
                      <circle
                        cx="185"
                        cy="185"
                        r="80"
                        fill="#0D2B3E"
                        fillOpacity="0.3"
                      />

                      {/* Latitude lines */}
                      <g stroke="#00C2FF" strokeWidth="0.8" strokeOpacity="0.35" fill="none">
                        <ellipse cx="150" cy="150" rx="112" ry="18" />
                        <ellipse cx="150" cy="150" rx="108" ry="30" />
                        <ellipse cx="150" cy="150" rx="100" ry="38" />
                        <ellipse cx="150" cy="150" rx="88" ry="42" />
                        <ellipse cx="150" cy="150" rx="72" ry="44" />
                        <ellipse cx="150" cy="150" rx="52" ry="44" />
                        <ellipse cx="150" cy="150" rx="30" ry="42" />
                      </g>

                      {/* Longitude lines */}
                      <g stroke="#00C2FF" strokeWidth="0.8" strokeOpacity="0.25" fill="none">
                        <path d="M150 38 Q162 75 150 112 Q138 150 150 188 Q162 225 150 262" />
                        <path d="M150 38 Q175 75 150 112 Q125 150 150 188 Q175 225 150 262" />
                        <path d="M150 38 Q188 75 150 112 Q112 150 150 188 Q188 225 150 262" />
                        <path d="M150 38 Q162 112 150 150 Q138 188 150 225" />
                        <path d="M150 38 Q138 112 150 150 Q162 188 150 225" />
                      </g>

                      {/* Continents - brighter cyan-blue */}
                      <g fill="#00E5FF" fillOpacity="0.6">
                        {/* North America */}
                        <path d="M55 70 Q65 65 78 70 Q85 80 75 90 Q65 95 55 85 Q48 75 55 70" />
                        <path d="M68 92 Q75 98 82 105 Q78 112 70 110 Q62 102 68 92" />
                        {/* South America */}
                        <path d="M70 130 Q78 135 82 145 Q78 155 70 158 Q62 150 65 140 Q70 130" />
                        {/* Europe/Western Russia */}
                        <path d="M120 55 Q130 52 142 55 Q148 62 142 70 Q132 72 122 68 Q115 62 120 55" />
                        {/* Africa */}
                        <path d="M130 95 Q142 92 152 95 Q155 110 148 125 Q138 130 128 120 Q122 108 130 95" />
                        {/* Asia */}
                        <path d="M165 55 Q185 50 205 55 Q212 65 205 80 Q195 88 185 82 Q175 75 165 55" />
                        <path d="M175 80 Q190 78 202 85 Q205 95 198 105 Q188 108 178 102 Q170 92 175 80" />
                        {/* Australia */}
                        <path d="M195 145 Q205 142 212 150 Q208 158 200 162 Q192 158 190 152 Q192 145 195 145" />
                        {/* Greenland */}
                        <path d="M90 42 Q100 40 105 44 Q100 50 90 48 Q85 44 90 42" />
                      </g>

                      {/* Globe edge highlight */}
                      <circle
                        cx="150"
                        cy="150"
                        r="115"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                      />

                      {/* Globe inner subtle ring */}
                      <circle
                        cx="150"
                        cy="150"
                        r="108"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="0.5"
                        strokeOpacity="0.15"
                      />

                      {/* Orbit path - back half (behind globe) */}
                      <ellipse
                        cx="150"
                        cy="150"
                        rx="155"
                        ry="52"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="2"
                        strokeOpacity="0.25"
                        strokeDasharray="10 15"
                        transform="rotate(-30 150 150)"
                        style={{ filter: 'url(#glow)' }}
                      />

                      {/* Orbit path - front half (in front of globe) - BRIGHTER */}
                      <ellipse
                        cx="150"
                        cy="150"
                        rx="155"
                        ry="52"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="4"
                        strokeOpacity="0.95"
                        strokeDasharray="20 12"
                        strokeDashoffset="0"
                        transform="rotate(-30 150 150)"
                        style={{ filter: 'url(#glowStrong)' }}
                      />

                      {/* Country marker - pulsing dot on globe */}
                      {displayCountry && (
                        <>
                          <defs>
                            <filter id="markerGlow" x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                              <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                          </defs>
                          {/* Calculate marker position based on country - approximate lat/long mapping */}
                          <circle
                            cx={getMarkerX(displayCountry.id)}
                            cy={getMarkerY(displayCountry.id)}
                            r="6"
                            fill="#00C2FF"
                            filter="url(#markerGlow)"
                            opacity="1"
                          >
                            <animate
                              attributeName="r"
                              values="6;9;6"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="1;0.5;1"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                          </circle>
                          <circle
                            cx={getMarkerX(displayCountry.id)}
                            cy={getMarkerY(displayCountry.id)}
                            r="10"
                            fill="none"
                            stroke="#00C2FF"
                            strokeWidth="2"
                            strokeOpacity="0.5"
                            filter="url(#markerGlow)"
                          >
                            <animate
                              attributeName="r"
                              values="10;18;10"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.5;0;0.5"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                          </circle>
                        </>
                      )}

                      {/* Satellite/location dot on orbit - BIGGER with glow */}
                      <circle
                        cx="305"
                        cy="150"
                        r="7"
                        fill="#00C2FF"
                        filter="url(#glowStrong)"
                        opacity="1"
                      >
                        <animate
                          attributeName="cx"
                          values="305;305"
                          dur="20s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        cx="305"
                        cy="150"
                        r="12"
                        fill="none"
                        stroke="#00C2FF"
                        strokeWidth="2"
                        strokeOpacity="0.4"
                        filter="url(#glowStrong)"
                      >
                        <animate
                          attributeName="r"
                          values="12;22;12"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.4;0;0.4"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Status Section - Always visible below globe */}
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto mb-3 text-center">
                <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl p-3 sm:p-3 pb-3 sm:pb-3.5 card-glow">
                  {/* Connection Status */}
                  <div className="mb-1.5">
                    <div className="flex items-center justify-center gap-2">
                      {isConnected ? (
                        <>
                          <span className="relative flex h-3 w-3 rounded-full bg-green-400">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" aria-hidden="true" />
                          </span>
                          <span className="text-xl lg:text-[1.35rem] font-bold text-white tracking-tight">
                            CONNECTED TO {displayCountry?.name?.toUpperCase() || 'SINGAPORE'}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="relative flex h-3 w-3 rounded-full bg-navy-500" />
                          <span className="text-xl lg:text-[1.35rem] font-bold text-navy-400 tracking-tight">
                            DISCONNECTED
                          </span>
                        </>
                      )}
                    </div>
                    {displayCountry && (
                      <span className="mt-1.5 flex justify-center">
                        <FlagIcon code={displayCountry.id} label={displayCountry.name} />
                      </span>
                    )}
                  </div>

                  {/* Subtext */}
                  <p className="text-sm text-navy-300 mb-1.5" aria-live="polite">
                    {isConnected && displayCountry
                      ? `Simulated connection to ${displayCountry.name} (${displayCountry.city}) — demo only, your real IP does not change`
                      : selectedCountry
                        ? `${selectedCountry.name} (${selectedCountry.city}) selected — press CONNECT`
                        : 'Select a country and press CONNECT'}
                  </p>

                  {/* Connection Details - IP, Location, Ping */}
                  <div className="pt-1.5 border-t border-orbit-cyan/10">
                    <p className="text-sm text-navy-300 font-mono">
                      IP: {currentIp} {'•'} Location: {currentLocation} {'•'} Ping: {displayCountry?.ping || 42} ms (lower is better)
                    </p>
                  </div>
                </div>
              </div>

              {/* Connect / Disconnect Button — in normal flow below the status panel (no sticky, so it never overlaps the status line); compact globe above keeps it on the first screen */}
              <div className="relative z-10 w-full max-w-sm sm:max-w-md rounded-2xl bg-orbit-navy/85 p-1 shadow-lg shadow-black/40 backdrop-blur">
                <button
                  onClick={handleConnect}
                  className={`w-full h-12 sm:h-12 rounded-2xl font-bold text-lg sm:text-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orbit-cyan/50 focus:ring-offset-2 focus:ring-offset-orbit-navy ${
                    isConnected
                      ? 'bg-gradient-to-br from-red-500 to-red-600 text-white connect-glow hover:from-red-500/90 hover:to-red-600/90'
                      : 'bg-gradient-to-br from-orbit-cyan to-[#0099CC] text-orbit-navy connect-glow hover:from-orbit-cyan hover:to-[#0088BB]'
                  }`}
                  aria-pressed={isConnected}
                  style={{ transform: `scale(${pulseScale})` }}
                >
                  {isConnected ? 'DISCONNECT' : 'CONNECT'}
                </button>
              </div>
            </section>
          </div>

          {/* Bottom Feature Row */}
          <div className="mt-8 sm:mt-12">
            <div className="bg-orbit-navy/80 border border-orbit-cyan/10 rounded-2xl p-4 sm:p-6 card-glow">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {[
                  {
                    name: 'Kill Switch',
                    description: 'Blocks traffic if VPN drops',
                    on: killSwitch,
                    onToggle: () => setKillSwitch(!killSwitch),
                    icon: 'M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z',
                  },
                  {
                    name: 'Auto-Connect',
                    description: 'Connect on startup',
                    on: autoConnect,
                    onToggle: handleAutoConnectToggle,
                    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
                  },
                  {
                    name: 'Fastest Server',
                    description: 'Auto-select best (lowest ping)',
                    on: fastestServer,
                    onToggle: handleFastestServerToggle,
                    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                  },
                ].map((feature) => (
                  <button
                    key={feature.name}
                    type="button"
                    role="switch"
                    aria-checked={feature.on}
                    aria-label={`${feature.name}: ${feature.on ? 'On' : 'Off'}`}
                    onClick={feature.onToggle}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 ${
                      feature.on
                        ? 'bg-orbit-cyan/10 border-orbit-cyan/50'
                        : 'bg-navy-900/50 border-orbit-cyan/10 hover:border-orbit-cyan/30 hover:bg-navy-900'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-orbit-cyan/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-orbit-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-white">{feature.name}</span>
                    <span className="text-xs text-navy-400">{feature.description}</span>
                    <span className="mt-1 flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
                          feature.on ? 'bg-orbit-cyan' : 'bg-navy-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                            feature.on ? 'translate-x-[1.375rem]' : 'translate-x-0.5'
                          }`}
                        />
                      </span>
                      <span className={`text-xs font-bold ${feature.on ? 'text-orbit-cyan' : 'text-navy-400'}`}>
                        {feature.on ? 'On' : 'Off'}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}