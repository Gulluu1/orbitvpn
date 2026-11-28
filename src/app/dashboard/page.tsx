'use client'

import { ServerCard } from '@/components/ServerCard'
import { servers, getRecommendedServers } from '@/lib/vpn'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [connectedServer, setConnectedServer] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)
  const router = useRouter()
  const recommendedServers = getRecommendedServers()

  useEffect(() => {
    const supabase = createClient()

    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }
      setUser({ id: session.user.id, email: session.user.email || '' })
      setLoading(false)
    }

    checkAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push('/login')
      } else {
        setUser({ id: session.user.id, email: session.user.email || '' })
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" aria-label="Loading" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleConnect = (server: { id: string }) => {
    setConnectedServer(connectedServer === server.id ? null : server.id)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-navy-400">Manage your VPN connection and servers</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-navy-400">{user.email}</span>
            <a
              href="/api/auth/signout"
              className="px-4 py-2 text-sm font-medium text-navy-300 hover:text-cyan-400 transition-colors"
            >
              Sign Out
            </a>
          </div>
        </div>

        {/* Connection Status */}
        <div className="mb-10 bg-navy-900/60 border border-cyan-500/10 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                  connectedServer
                    ? 'bg-cyan-500/20 border border-cyan-500/30'
                    : 'bg-navy-950 border border-cyan-500/10'
                }`}
              >
                <svg
                  className={`w-8 h-8 ${connectedServer ? 'text-cyan-400' : 'text-navy-400'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {connectedServer ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  )}
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {connectedServer ? 'Connected' : 'Disconnected'}
                </h2>
                <p className="text-navy-400">
                  {connectedServer
                    ? `Connected to ${servers.find((s) => s.id === connectedServer)?.name}`
                    : 'Your internet traffic is not protected'}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleConnect(servers[0])}
              className={`w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-lg transition-colors ${
                connectedServer
                  ? 'bg-navy-950 border border-cyan-500/20 text-navy-300 hover:border-cyan-500'
                  : 'bg-cyan-500 text-navy-950 hover:bg-cyan-400'
              }`}
            >
              {connectedServer ? 'Disconnect' : 'Quick Connect'}
            </button>
          </div>

          {connectedServer && (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-navy-950 rounded-xl p-4">
                <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">Protocol</p>
                <p className="font-mono text-white">WireGuard</p>
              </div>
              <div className="bg-navy-950 rounded-xl p-4">
                <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">Encryption</p>
                <p className="font-mono text-white">ChaCha20-Poly1305</p>
              </div>
              <div className="bg-navy-950 rounded-xl p-4">
                <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">IP Address</p>
                <p className="font-mono text-white">185.220.101.42</p>
              </div>
              <div className="bg-navy-950 rounded-xl p-4">
                <p className="text-xs text-navy-400 uppercase tracking-wider mb-1">Duration</p>
                <p className="font-mono text-white" id="connection-time">00:00:00</p>
              </div>
            </div>
          )}
        </div>

        {/* Recommended Servers */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recommended for You</h2>
            <a href="/servers" className="text-sm text-cyan-400 hover:underline">
              View all servers →
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedServers.map((server) => (
              <ServerCard
                key={server.id}
                server={server}
                onConnect={handleConnect}
                isConnected={connectedServer === server.id}
              />
            ))}
          </div>
        </div>

        {/* All Servers */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">All Server Locations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servers.map((server) => (
              <ServerCard
                key={server.id}
                server={server}
                onConnect={handleConnect}
                isConnected={connectedServer === server.id}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}