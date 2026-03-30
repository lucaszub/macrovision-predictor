import type { AssetKey, Portfolio, SimulationResult } from '@/types'
import { ASSET_RETURNS, ASSET_VOLS } from './constants'

export function runSimulation(
  portfolio: Portfolio,
  horizon: number,
  inflation: boolean,
  recession: boolean,
): SimulationResult {
  const pts = horizon * 6 // semi-monthly

  let totalReturn = 0
  let totalVol = 0
  let totalW = 0

  for (const [a, w] of Object.entries(portfolio.weights) as [AssetKey, number][]) {
    if (!portfolio.selectedAssets.has(a) || w === 0) continue
    const ww = w / 100
    totalReturn += ww * ASSET_RETURNS[a]
    totalVol += ww * ASSET_VOLS[a]
    totalW += ww
  }

  if (totalW === 0) { totalReturn = 0.07; totalVol = 0.12 }
  if (inflation) { totalReturn -= 0.015; totalVol += 0.02 }
  if (recession) { totalReturn -= 0.025; totalVol += 0.04 }

  const data: number[] = []
  const upper: number[] = []
  const lower: number[] = []
  const recLine: number[] = []

  let val = 10000
  const dt = 1 / 6

  for (let i = 0; i <= pts; i++) {
    const noise = (Math.random() - 0.48) * totalVol * Math.sqrt(dt) * 10000 * (val / 10000)
    val = Math.max(val * (1 + totalReturn * dt) + noise, 1)
    const upperV = val * Math.exp(totalVol * Math.sqrt(i * dt) * 0.7)
    const lowerV = val * Math.exp(-totalVol * Math.sqrt(i * dt) * 0.7)
    const recV = 10000 * Math.pow(1 + (totalReturn - 0.04), i * dt)
    data.push(val)
    upper.push(upperV)
    lower.push(lowerV)
    recLine.push(recV)
  }

  return { data, upper, lower, recLine, finalVal: data[data.length - 1], totalReturn, totalVol }
}

export function formatEuros(v: number): string {
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(2) + ' M€'
  if (v >= 10_000) return Math.round(v).toLocaleString('fr-FR') + ' €'
  return v.toFixed(0) + ' €'
}
