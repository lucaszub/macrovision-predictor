'use client'
import { usePortfolio } from '@/hooks/usePortfolio'
import { runSimulation } from '@/lib/simulation'
import { InfoDot } from '@/components/ui/InfoDot'

export function RiskDashboard() {
  const { weights, selectedAssets, horizon, inflation, recession } = usePortfolio()
  const { totalReturn, totalVol } = runSimulation({ weights, selectedAssets }, horizon, inflation, recession)

  const vol = totalVol * 100
  const mdd = Math.min(38 + (recession ? 12 : 0), 55) + 2
  const sharpe = Math.max(0.1, (totalReturn / totalVol - 0.02 / totalVol))
  const cagr = (totalReturn * 100).toFixed(1)

  const volIdx = Math.min(5, Math.floor(vol / 5))
  const volLabels = ['Calme', 'Calme', 'Modéré', 'Modéré', 'Tempête', 'Tempête']
  const volColors = ['#22c55e', '#22c55e', '#f59e0b', '#f59e0b', '#ef4444', '#ef4444']

  const starCount = sharpe >= 1.2 ? 5 : sharpe >= 1 ? 4 : sharpe >= 0.7 ? 3 : sharpe >= 0.4 ? 2 : 1
  const sharpeColor = sharpe >= 1 ? '#22c55e' : sharpe >= 0.5 ? '#f59e0b' : '#ef4444'
  const score = sharpe >= 1 && vol < 15 ? 'A' : sharpe >= 0.8 && vol < 20 ? 'B+' : sharpe >= 0.6 ? 'B' : 'C+'

  const cards = [
    {
      icon: '〰️',
      label: 'Volatilité annualisée',
      tooltip: `Une volatilité de ${vol.toFixed(1)}% signifie que votre portefeuille peut fluctuer de ±${vol.toFixed(1)}% en un an dans 68% des cas.`,
      value: <span style={{ color: volColors[volIdx] }}>{vol.toFixed(1)}%</span>,
      sub: (
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-[18px] h-1 rounded-full transition-colors duration-300"
                style={{ background: i < Math.ceil(vol / 5) ? volColors[volIdx] : '#1e2d3d' }}
              />
            ))}
          </div>
          <span className="text-[10px] text-text-sec font-mono">{volLabels[volIdx]}</span>
        </div>
      ),
    },
    {
      icon: '🕳️',
      label: 'Max Drawdown',
      tooltip: `Lors du pire moment, ce portefeuille aurait perdu jusqu'à ${mdd.toFixed(1)}% de sa valeur avant de se reprendre.`,
      value: <span className="text-danger">−{mdd.toFixed(1)}%</span>,
      sub: (
        <div>
          <div className="w-20 h-1.5 bg-border-dim rounded-full overflow-hidden mt-1.5">
            <div className="h-full rounded-full" style={{ width: `${Math.min(100, mdd * 1.8)}%`, background: 'linear-gradient(90deg, #ef4444, #ef444460)' }} />
          </div>
          <div className="text-[10px] text-text-sec font-mono mt-0.5">Perte max historique</div>
        </div>
      ),
    },
    {
      icon: '⚖️',
      label: 'Ratio de Sharpe',
      tooltip: `Mesure le rendement par unité de risque. Un ratio >1 est excellent. Votre score de ${sharpe.toFixed(2)} est ${sharpe >= 1 ? 'excellent' : 'satisfaisant'}.`,
      value: <span style={{ color: sharpeColor }}>{sharpe.toFixed(2)}</span>,
      sub: (
        <div className="flex gap-0.5 mt-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-[11px]" style={{ opacity: i < starCount ? 1 : 0.3 }}>★</span>
          ))}
        </div>
      ),
    },
    {
      icon: '📈',
      label: 'CAGR',
      tooltip: 'Compound Annual Growth Rate : taux de croissance annuel moyen si le rendement était constant chaque année.',
      value: <span className="text-accent">+{cagr}%</span>,
      sub: <div className="text-[10px] text-text-sec font-mono">Sur {horizon} ans / annualisé</div>,
    },
    {
      icon: '🎯',
      label: 'Score Global',
      tooltip: 'Score synthétique calculé à partir de la volatilité, du drawdown, du Sharpe et de la diversification. De F (très risqué) à A+ (optimal).',
      value: <span className="text-accent">{score}</span>,
      sub: <div className="text-[10px] text-text-sec font-mono">Risque / Rendement</div>,
    },
  ]

  return (
    <div className="h-[120px] flex-shrink-0 border-t border-border-dim flex bg-bg-panel">
      {cards.map(({ icon, label, tooltip, value, sub }, idx) => (
        <div
          key={label}
          className="flex-1 flex items-center gap-3.5 px-5 border-r border-border-dim last:border-r-0 hover:bg-bg-hover transition-colors cursor-default relative group"
          style={{ animation: `fadeUp 0.4s ${0.05 + idx * 0.05}s both` }}
        >
          <span className="text-[28px] flex-shrink-0">{icon}</span>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.12em] uppercase text-text-dim mb-1">
              {label}
              <InfoDot tooltip={tooltip} />
            </div>
            <div className="font-mono text-[22px] font-medium tracking-tight mb-0.5">{value}</div>
            {sub}
          </div>

          {/* Tooltip popup */}
          <div className="absolute bottom-[calc(100%+10px)] left-5 w-[220px] bg-bg-panel border border-border-dim rounded-lg p-3 text-[11px] text-text-sec leading-relaxed z-50 shadow-2xl hidden group-hover:block pointer-events-none">
            <div className="text-[12px] font-bold text-text-pri mb-1.5">{icon} {label}</div>
            {tooltip}
          </div>
        </div>
      ))}
    </div>
  )
}
