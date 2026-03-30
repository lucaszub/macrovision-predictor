'use client'
import { usePortfolio } from '@/hooks/usePortfolio'
import { PRESET_HORIZONS } from '@/lib/constants'

export function HorizonSlider() {
  const { horizon, setHorizon } = usePortfolio()

  const pct = ((horizon - 1) / 49) * 100
  const trackBg = `linear-gradient(to right, #00e5c0 ${pct}%, #1e2d3d ${pct}%)`

  return (
    <div className="p-3.5 px-4 border-b border-border-dim">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-[11px] font-bold text-text-sec uppercase tracking-[0.08em]">
          Horizon d'investissement
        </span>
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={horizon}
            min={1}
            max={50}
            onChange={(e) => setHorizon(parseInt(e.target.value) || 1)}
            className="font-mono text-[18px] font-medium text-text-pri bg-transparent border-0 border-b border-border-dim outline-none w-[38px] text-right px-0.5 focus:border-accent focus:text-accent transition-colors"
          />
          <span className="text-[11px] text-text-sec">ans</span>
        </div>
      </div>

      <input
        type="range"
        min={1} max={50} step={1}
        value={horizon}
        onChange={(e) => setHorizon(parseInt(e.target.value))}
        style={{ background: trackBg }}
        className="mb-1.5"
      />

      <div className="flex justify-between mt-1.5 text-[9px] font-mono text-text-dim">
        {['1', '10', '20', '30', '40', '50'].map((m) => <span key={m}>{m}</span>)}
      </div>

      <div className="flex gap-1 mt-2 flex-wrap">
        {PRESET_HORIZONS.map((y) => (
          <button
            key={y}
            onClick={() => setHorizon(y)}
            className={`px-[9px] py-[3px] rounded-[20px] border text-[10px] font-mono transition-all ${
              horizon === y
                ? 'border-accent text-accent bg-[#00e5c018] font-bold'
                : 'border-border-dim text-text-sec hover:border-accent hover:text-accent hover:bg-[#00e5c010]'
            }`}
          >
            {y} ans
          </button>
        ))}
      </div>
    </div>
  )
}
