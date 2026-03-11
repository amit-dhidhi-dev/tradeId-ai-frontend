import { create } from 'zustand'

export const useMarketStore = create((set) => ({
    selectedMarket: 'india',
    markets: [
        { slug: 'india', name: 'India', flag: '🇮🇳', exchanges: 'NSE / BSE' },
        { slug: 'usa', name: 'USA', flag: '🇺🇸', exchanges: 'NYSE / NASDAQ' },
        { slug: 'crypto', name: 'Crypto', flag: '₿', exchanges: 'Binance / Coinbase' },
        { slug: 'forex', name: 'Forex', flag: '💱', exchanges: 'Major Pairs' },
        { slug: 'uk', name: 'UK', flag: '🇬🇧', exchanges: 'LSE / FTSE' },
        { slug: 'japan', name: 'Japan', flag: '🇯🇵', exchanges: 'TSE / Nikkei' },
    ],
    setSelectedMarket: (slug) => set({ selectedMarket: slug }),
}))
