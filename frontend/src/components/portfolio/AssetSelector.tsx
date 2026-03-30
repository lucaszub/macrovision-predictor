'use client'
import { useState } from 'react'
import { ASSETS } from '@/lib/constants'
import { AssetItem } from './AssetItem'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { usePortfolio } from '@/hooks/usePortfolio'

const GROUP_LABELS: Record<string, string> = {
  equities: '🌍 Actions Monde',
  bonds: '📊 Obligations',
  commodities: '🥇 Matières Premières',
}

export function AssetSelector() {
  const [search, setSearch] = useState('')
  const { weights, selectedAssets } = usePortfolio()

  const total = Object.values(weights).reduce((a, b) => a + b, 0)
  const fillWidth = Math.min(100, total)
  const totalColor = total === 100 ? '#00e5c0' : total > 100 ? '#ef4444' : '#f59e0b'

  const filtered = ASSETS.filter(
    (a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.ticker.toLowerCase().includes(search.toLowerCase())
  )

  const groups = ['equities', 'bonds', 'commodities'] as const

  return (
    <div className="p-4 border-b border-border-dim">
      <SectionLabel>Briques d'actifs</SectionLabel>

      {/* Search */}
      <div className="flex items-center gap-2 bg-bg-card border border-border-dim rounded-lg px-3 py-2 mb-2.5 focus-within:border-accent focus-within:shadow-[0_0_0_3px_#00e5c040] transition-all">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3d5268" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Rechercher un ETF, indice…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none outline-none text-text-pri font-ui text-[13px] w-full placeholder:text-text-dim"
        />
      </div>

      {/* Asset list */}
      <div className="max-h-[200px] overflow-y-auto">
        {groups.map((group) => {
          const groupAssets = filtered.filter((a) => a.group === group)
          if (groupAssets.length === 0) return null
          return (
            <div key={group} className="mb-2">
              <div className="text-[9px] font-bold tracking-[0.1em] uppercase text-text-dim py-1 mb-1">
                {GROUP_LABELS[group]}
              </div>
              {groupAssets.map((asset) => (
                <AssetItem key={asset.key} asset={asset} />
              ))}
            </div>
          )
        })}
      </div>

      {/* Weight bar */}
      <div className="mt-2.5">
        <div className="flex justify-between text-[10px] text-text-sec mb-1.5 font-mono">
          <span>Allocation totale</span>
          <span style={{ color: totalColor }} className="font-bold">{total}%</span>
        </div>
        <div className="h-1 bg-border-dim rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${fillWidth}%`, background: 'linear-gradient(90deg, #00e5c0, #0099ff)' }}
          />
        </div>
      </div>
    </div>
  )
}
