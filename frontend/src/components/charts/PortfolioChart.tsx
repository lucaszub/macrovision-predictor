'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { usePortfolio } from '@/hooks/usePortfolio'
import { runSimulation, formatEuros } from '@/lib/simulation'

interface TooltipData {
  x: number
  y: number
  year: string
  value: string
  perf: string
  bandHigh: string
  perfPositive: boolean
}

export function PortfolioChart() {
  const { weights, selectedAssets, horizon, inflation, recession } = usePortfolio()
  const svgRef = useRef<SVGSVGElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const [tooltip, setTooltip] = useState<TooltipData | null>(null)
  const [chartMode, setChartMode] = useState<'nominal' | 'real' | 'log'>('nominal')
  const resultRef = useRef(runSimulation({ weights, selectedAssets }, horizon, inflation, recession))

  const W = 900, H = 320
  const PAD = { top: 10, right: 20, bottom: 30, left: 60 }
  const cW = W - PAD.left - PAD.right
  const cH = H - PAD.top - PAD.bottom

  const buildChart = useCallback(() => {
    const svg = svgRef.current
    if (!svg) return

    const result = runSimulation({ weights, selectedAssets }, horizon, inflation, recession)
    resultRef.current = result
    const { data, upper, lower, recLine, totalReturn, totalVol, finalVal } = result

    // Apply log transform if needed
    const transform = chartMode === 'log' ? Math.log : (v: number) => v

    const allVals = [...data, ...upper, ...lower].map(transform)
    const minV = Math.min(...allVals) * 0.95
    const maxV = Math.max(...allVals) * 1.05

    const xS = (i: number) => PAD.left + (i / (data.length - 1)) * cW
    const yS = (v: number) => PAD.top + cH - ((transform(v) - minV) / (maxV - minV)) * cH

    // Clear
    svg.innerHTML = ''

    const ns = 'http://www.w3.org/2000/svg'
    const el = (tag: string) => document.createElementNS(ns, tag)
    const attr = (e: Element, a: Record<string, string>) => Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v))

    // Grid
    for (let g = 0; g <= 4; g++) {
      const y = PAD.top + (g / 4) * cH
      const displayVal = chartMode === 'log' ? Math.exp(maxV - (g / 4) * (maxV - minV)) : minV + (1 - g/4) * (maxV - minV)
      const line = el('line')
      attr(line, { x1: String(PAD.left), x2: String(W - PAD.right), y1: String(y), y2: String(y), stroke: '#1e2d3d', 'stroke-width': '1' })
      svg.appendChild(line)
      const label = el('text')
      attr(label, { x: String(PAD.left - 6), y: String(y + 4), 'text-anchor': 'end', 'font-size': '8', fill: '#3d5268', 'font-family': 'JetBrains Mono' })
      label.textContent = formatEuros(displayVal)
      svg.appendChild(label)
    }

    // X-axis labels
    const step = Math.max(1, Math.floor(horizon / 5))
    for (let y = 0; y <= horizon; y += step) {
      const xi = Math.floor((y / horizon) * (data.length - 1))
      const x = xS(xi)
      const label = el('text')
      attr(label, { x: String(x), y: String(H - 4), 'text-anchor': 'middle', 'font-size': '8', fill: '#3d5268', 'font-family': 'JetBrains Mono' })
      label.textContent = `An ${y}`
      svg.appendChild(label)
    }

    // Band
    const bandPath = `M${xS(0)},${yS(upper[0])} ` +
      upper.map((v, i) => `L${xS(i)},${yS(v)}`).join(' ') +
      ` L${xS(lower.length - 1)},${yS(lower[lower.length - 1])} ` +
      lower.slice().reverse().map((v, i) => `L${xS(lower.length - 1 - i)},${yS(v)}`).join(' ') + ' Z'
    const band = el('path')
    attr(band, { d: bandPath, fill: '#00e5c008', stroke: 'none' })
    svg.appendChild(band)

    // Recession
    if (recession) {
      const recPath = 'M' + recLine.map((v, i) => `${xS(i)},${yS(v)}`).join(' L')
      const recEl = el('path')
      attr(recEl, { d: recPath, fill: 'none', stroke: '#ef4444', 'stroke-width': '1.5', 'stroke-dasharray': '5,4', opacity: '0.5' })
      svg.appendChild(recEl)
    }

    // Main line with animation
    const mainPath = 'M' + data.map((v, i) => `${xS(i)},${yS(v)}`).join(' L')
    const mainEl = el('path') as SVGPathElement
    attr(mainEl, { d: mainPath, fill: 'none', stroke: '#00e5c0', 'stroke-width': '2', 'stroke-dasharray': '3000', 'stroke-dashoffset': '3000' })
    svg.appendChild(mainEl)
    pathRef.current = mainEl
    requestAnimationFrame(() => {
      mainEl.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.4,0,0.2,1)'
      mainEl.style.strokeDashoffset = '0'
    })

    // suppress unused variable warnings
    void totalReturn
    void totalVol
    void finalVal
  }, [weights, selectedAssets, horizon, inflation, recession, chartMode])

  useEffect(() => { buildChart() }, [buildChart])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current
    if (!wrap) return
    const rect = wrap.getBoundingClientRect()
    const rx = e.clientX - rect.left
    const chartX = rx - (PAD.left / W) * rect.width
    const chartWidth = (cW / W) * rect.width
    const frac = Math.max(0, Math.min(1, chartX / chartWidth))
    const { data, upper } = resultRef.current
    const idx = Math.floor(frac * (data.length - 1))
    const year = ((idx / (data.length - 1)) * horizon).toFixed(1)
    const val = data[idx]
    const pct = ((val / 10000) - 1) * 100
    setTooltip({
      x: rx,
      y: e.clientY - rect.top - 50,
      year,
      value: formatEuros(val),
      perf: (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%',
      bandHigh: formatEuros(upper[idx]),
      perfPositive: pct >= 0,
    })
  }, [horizon])

  const result = resultRef.current
  const pct = ((result.finalVal / 10000) - 1) * 100
  const modes: { key: typeof chartMode; label: string }[] = [
    { key: 'nominal', label: 'Nominal' },
    { key: 'real', label: 'Réel (inflation)' },
    { key: 'log', label: 'Log' },
  ]

  return (
    <div className="flex-1 flex flex-col overflow-hidden px-6 pt-5">
      {/* Chart header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[13px] font-bold text-text-sec uppercase tracking-[0.1em]">Performance cumulée</div>
          <div className="flex items-baseline gap-2.5 mt-1">
            <span className="text-[32px] font-extrabold font-mono tracking-tight">{formatEuros(result.finalVal)}</span>
            <span className={`text-[14px] font-bold font-mono ${pct >= 0 ? 'text-success' : 'text-danger'}`}>
              {pct >= 0 ? '+' : ''}{pct.toFixed(1)}%
            </span>
          </div>
        </div>
        <div className="flex gap-1">
          {modes.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setChartMode(key)}
              className={`px-2.5 py-1 rounded text-[10px] font-bold font-mono border transition-all ${
                chartMode === key
                  ? 'border-accent text-accent bg-[#00e5c010]'
                  : 'border-border-dim text-text-sec hover:border-accent hover:text-accent hover:bg-[#00e5c010]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG wrap */}
      <div
        ref={wrapRef}
        className="relative flex-1"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTooltip(null)}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="w-full h-full"
        />

        {/* Crosshair */}
        {tooltip && (
          <div
            className="absolute top-0 w-px h-[calc(100%-30px)] bg-text-dim pointer-events-none opacity-60"
            style={{ left: tooltip.x }}
          />
        )}

        {/* Tooltip */}
        {tooltip && (
          <div
            className="absolute pointer-events-none bg-bg-panel border border-border-dim rounded-lg px-3.5 py-2.5 text-[11px] font-mono shadow-2xl z-10"
            style={{
              left: tooltip.x + 140 > (wrapRef.current?.clientWidth ?? 0) ? tooltip.x - 150 : tooltip.x + 12,
              top: Math.max(0, tooltip.y),
            }}
          >
            <div className="text-text-sec mb-1">Année {tooltip.year}</div>
            <div className="flex justify-between gap-4">
              <span className="text-text-sec">Valeur</span>
              <span className={`font-bold ${tooltip.perfPositive ? 'text-success' : 'text-danger'}`}>{tooltip.value}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-text-sec">Perf.</span>
              <span className={`font-bold ${tooltip.perfPositive ? 'text-success' : 'text-danger'}`}>{tooltip.perf}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-text-sec">Bande haute</span>
              <span className="font-bold">{tooltip.bandHigh}</span>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-3 left-0 flex gap-4">
          {[
            { color: '#00e5c0', type: 'line', label: 'Portfolio' },
            { color: '#00e5c040', type: 'band', label: 'Bande ±1σ' },
            ...(recession ? [{ color: '#ef4444', type: 'dashed', label: 'Scénario Récession' }] : []),
          ].map(({ color, type, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-[10px] text-text-sec font-mono">
              {type === 'band'
                ? <div className="w-6 h-2 rounded" style={{ background: color }} />
                : type === 'dashed'
                ? <div className="w-6 border-t-2 border-dashed" style={{ borderColor: color }} />
                : <div className="w-6 h-0.5 rounded" style={{ background: color }} />
              }
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
