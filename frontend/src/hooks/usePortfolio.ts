import { create } from 'zustand'
import type { AssetKey } from '@/types'

interface PortfolioState {
  weights: Record<AssetKey, number>
  selectedAssets: Set<AssetKey>
  horizon: number
  inflation: boolean
  recession: boolean
  toggleAsset: (key: AssetKey) => void
  setWeight: (key: AssetKey, w: number) => void
  setHorizon: (h: number) => void
  toggleScenario: (s: 'inflation' | 'recession') => void
}

const DEFAULT_WEIGHTS: Record<AssetKey, number> = {
  world: 40, sp500: 25, em: 0, bond: 20, tips: 0, gold: 15, oil: 0,
}

const DEFAULT_SELECTED = new Set<AssetKey>(['world', 'sp500', 'bond', 'gold'])

export const usePortfolio = create<PortfolioState>((set, get) => ({
  weights: { ...DEFAULT_WEIGHTS },
  selectedAssets: new Set(DEFAULT_SELECTED),
  horizon: 20,
  inflation: false,
  recession: false,

  toggleAsset: (key) => {
    const { selectedAssets, weights } = get()
    const next = new Set(selectedAssets)
    if (next.has(key)) {
      if (next.size <= 1) return
      next.delete(key)
      set({ selectedAssets: next, weights: { ...weights, [key]: 0 } })
    } else {
      next.add(key)
      set({ selectedAssets: next, weights: { ...weights, [key]: 10 } })
    }
  },

  setWeight: (key, w) => {
    set((s) => ({ weights: { ...s.weights, [key]: w } }))
  },

  setHorizon: (h) => set({ horizon: Math.max(1, Math.min(50, h)) }),

  toggleScenario: (s) => set((state) => ({ [s]: !state[s] })),
}))
