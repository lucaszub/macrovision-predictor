import type { Asset, AssetKey } from '@/types'

export const ASSETS: Asset[] = [
  { key: 'world', name: 'MSCI World',       ticker: 'WPEA', color: '#00e5c0', group: 'equities' },
  { key: 'sp500', name: 'S&P 500',           ticker: 'SPY',  color: '#0099ff', group: 'equities' },
  { key: 'em',    name: 'Emerging Markets',  ticker: 'EEM',  color: '#a78bfa', group: 'equities' },
  { key: 'bond',  name: 'Souveraines EU',    ticker: 'EXX6', color: '#f59e0b', group: 'bonds' },
  { key: 'tips',  name: 'Inflation-linked US', ticker: 'TIP', color: '#22c55e', group: 'bonds' },
  { key: 'gold',  name: 'Or',                ticker: 'GLD',  color: '#fbbf24', group: 'commodities' },
  { key: 'oil',   name: 'Pétrole Brent',     ticker: 'BNO',  color: '#ef4444', group: 'commodities' },
]

export const ASSET_RETURNS: Record<AssetKey, number> = {
  world: 0.085, sp500: 0.095, bond: 0.03, gold: 0.055,
  em: 0.09, tips: 0.025, oil: 0.04,
}

export const ASSET_VOLS: Record<AssetKey, number> = {
  world: 0.14, sp500: 0.16, bond: 0.05, gold: 0.15,
  em: 0.22, tips: 0.06, oil: 0.30,
}

export const PRESET_HORIZONS = [5, 10, 20, 30, 40]

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'
