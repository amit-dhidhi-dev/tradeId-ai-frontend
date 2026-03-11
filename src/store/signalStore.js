import { create } from 'zustand'

export const useSignalStore = create((set) => ({
    signals: [],
    loading: false,
    error: null,
    setSignals: (signals) => set({ signals }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}))
