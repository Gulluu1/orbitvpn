'use client'

import { Server, formatLoad, getLoadColor } from '@/lib/vpn'

interface ServerCardProps {
  server: Server
  onConnect?: (server: Server) => void
  isConnected?: boolean
}

export function ServerCard({ server, onConnect, isConnected = false }: ServerCardProps) {
  const loadLabel = formatLoad(server.load)
  const loadColor = getLoadColor(server.load)

  return (
    <div className="group relative bg-navy-900/60 border border-cyan-500/10 rounded-xl p-5 hover:border-cyan-500/30 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl" aria-hidden="true">{server.flag}</span>
          <div>
            <h3 className="font-semibold text-white">{server.name}</h3>
            <p className="text-sm text-navy-400">{server.city}, {server.country}</p>
          </div>
        </div>
        {server.isRecommended && (
          <span className="px-2 py-1 text-xs font-medium bg-cyan-500/20 text-cyan-400 rounded-full">
            Recommended
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 text-xs font-mono bg-navy-950 border border-cyan-500/20 rounded">
            {server.protocol.toUpperCase()}
          </span>
          <span
            className={`px-2 py-1 text-xs font-medium rounded ${loadColor} bg-navy-950 border border-current/20`}
          >
            {loadLabel} Load ({server.load}%)
          </span>
        </div>

        <button
          onClick={() => onConnect?.(server)}
          disabled={isConnected}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isConnected
              ? 'bg-cyan-500 text-navy-950 cursor-default'
              : 'bg-navy-950 text-navy-300 hover:bg-cyan-500/20 hover:text-cyan-400'
          }`}
          aria-pressed={isConnected}
        >
          {isConnected ? 'Connected' : 'Connect'}
        </button>
      </div>
    </div>
  )
}