export interface Server {
  id: string
  name: string
  country: string
  city: string
  flag: string
  load: number
  protocol: 'wireguard' | 'openvpn' | 'ikev2'
  isFavorite?: boolean
  isRecommended?: boolean
}

export const servers: Server[] = [
  {
    id: 'us-ny-1',
    name: 'New York #1',
    country: 'United States',
    city: 'New York',
    flag: '🇺🇸',
    load: 23,
    protocol: 'wireguard',
    isRecommended: true,
  },
  {
    id: 'us-la-1',
    name: 'Los Angeles #1',
    country: 'United States',
    city: 'Los Angeles',
    flag: '🇺🇸',
    load: 31,
    protocol: 'wireguard',
  },
  {
    id: 'uk-lo-1',
    name: 'London #1',
    country: 'United Kingdom',
    city: 'London',
    flag: '🇬🇧',
    load: 18,
    protocol: 'wireguard',
    isRecommended: true,
  },
  {
    id: 'de-fr-1',
    name: 'Frankfurt #1',
    country: 'Germany',
    city: 'Frankfurt',
    flag: '🇩🇪',
    load: 27,
    protocol: 'wireguard',
  },
  {
    id: 'jp-to-1',
    name: 'Tokyo #1',
    country: 'Japan',
    city: 'Tokyo',
    flag: '🇯🇵',
    load: 42,
    protocol: 'wireguard',
  },
  {
    id: 'sg-sg-1',
    name: 'Singapore #1',
    country: 'Singapore',
    city: 'Singapore',
    flag: '🇸🇬',
    load: 35,
    protocol: 'wireguard',
    isRecommended: true,
  },
  {
    id: 'au-sy-1',
    name: 'Sydney #1',
    country: 'Australia',
    city: 'Sydney',
    flag: '🇦🇺',
    load: 29,
    protocol: 'wireguard',
  },
  {
    id: 'ca-to-1',
    name: 'Toronto #1',
    country: 'Canada',
    city: 'Toronto',
    flag: '🇨🇦',
    load: 21,
    protocol: 'wireguard',
  },
  {
    id: 'fr-pa-1',
    name: 'Paris #1',
    country: 'France',
    city: 'Paris',
    flag: '🇫🇷',
    load: 33,
    protocol: 'wireguard',
  },
  {
    id: 'nl-am-1',
    name: 'Amsterdam #1',
    country: 'Netherlands',
    city: 'Amsterdam',
    flag: '🇳🇱',
    load: 19,
    protocol: 'wireguard',
    isRecommended: true,
  },
]

export interface Country {
  id: string
  name: string
  city: string
  flag: string
  ping: number
  load: number
}

export const countries: Country[] = [
  {
    id: 'sg',
    name: 'Singapore',
    city: 'Singapore',
    flag: '🇸🇬',
    ping: 42,
    load: 35,
  },
  {
    id: 'in',
    name: 'India',
    city: 'Mumbai',
    flag: '🇮🇳',
    ping: 12,
    load: 28,
  },
  {
    id: 'de',
    name: 'Germany',
    city: 'Frankfurt',
    flag: '🇩🇪',
    ping: 156,
    load: 27,
  },
  {
    id: 'us',
    name: 'USA',
    city: 'New York',
    flag: '🇺🇸',
    ping: 198,
    load: 23,
  },
  {
    id: 'uk',
    name: 'UK',
    city: 'London',
    flag: '🇬🇧',
    ping: 172,
    load: 18,
  },
  {
    id: 'jp',
    name: 'Japan',
    city: 'Tokyo',
    flag: '🇯🇵',
    ping: 89,
    load: 42,
  },
]

export function getServerById(id: string): Server | undefined {
  return servers.find((server) => server.id === id)
}

export function getRecommendedServers(): Server[] {
  return servers.filter((server) => server.isRecommended)
}

export function getServersByCountry(country: string): Server[] {
  return servers.filter((server) => server.country === country)
}

export function getCountryById(id: string): Country | undefined {
  return countries.find((country) => country.id === id)
}

export function formatLoad(load: number): string {
  if (load < 30) return 'Low'
  if (load < 60) return 'Medium'
  return 'High'
}

export function getLoadColor(load: number): string {
  if (load < 30) return 'text-green-400'
  if (load < 60) return 'text-yellow-400'
  return 'text-red-400'
}