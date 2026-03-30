'use client'
import { usePortfolio } from '@/hooks/usePortfolio'
import type { Asset } from '@/types'

interface Props { asset: Asset }

export function AssetItem({ asset }: Props) {
  const { weights, selectedAssets, toggleAsset, setWeight } = usePortfolio()
  const selected = selectedAssets.has(asset.key)
  const weight = weights[asset.key]

  return (
    <div
      className={`flex items-center gap-2 px-[10px] py-[7px] rounded-[7px] cursor-pointer transition-colors ${
        selected ? 'bg-[#00e5c00d]' : 'hover:bg-bg-hover'
      }`}
      onClick={() => toggleAsset(asset.key)}
    >
      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: asset.color }} />
      <div className="text-[12px] font-semibold text-text-pri flex-1">{asset.name}</div>
      <div className="text-[10px] text-text-sec font-mono">{asset.ticker}</div>
      {selected && (
        <div
          className="font-mono text-[11px] text-accent bg-[#00e5c015] px-2 py-0.5 rounded min-w-[38px] text-center"
          contentEditable
          suppressContentEditableWarning
          onClick={(e) => e.stopPropagation()}
          onBlur={(e) => {
            const raw = e.currentTarget.textContent?.replace('%', '') ?? ''
            const n = parseInt(raw)
            if (!isNaN(n)) setWeight(asset.key, Math.max(0, Math.min(100, n)))
          }}
        >
          {weight}%
        </div>
      )}
    </div>
  )
}
