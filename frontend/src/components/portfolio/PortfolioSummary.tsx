'use client'
import { usePortfolio } from '@/hooks/usePortfolio'
import { runSimulation, formatEuros } from '@/lib/simulation'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function PortfolioSummary() {
  const { weights, selectedAssets, horizon, inflation, recession } = usePortfolio()
  const result = runSimulation({ weights, selectedAssets }, horizon, inflation, recession)
  const cagr = (result.totalReturn * 100).toFixed(1)
  const selCount = [...selectedAssets].filter((a) => weights[a] > 0).length

  return (
    <div className="flex-1 p-3.5 px-4 overflow-y-auto">
      <SectionLabel>Résumé du portefeuille</SectionLabel>
      {[
        { key: 'Capital initial', val: '10 000 €', color: undefined },
        { key: 'Rendement attendu', val: `+${cagr}% / an`, color: '#22c55e' },
        { key: `Valeur à ${horizon} ans`, val: formatEuros(result.finalVal), color: '#00e5c0' },
        { key: 'Diversification', val: `${selCount} actif${selCount > 1 ? 's' : ''}`, color: undefined },
      ].map(({ key, val, color }) => (
        <div key={key} className="flex justify-between items-center py-1.5 border-b border-[#0d1a24] text-[11px]">
          <span className="text-text-sec">{key}</span>
          <span className="font-mono font-medium" style={{ color: color ?? '#e8edf4' }}>{val}</span>
        </div>
      ))}
    </div>
  )
}
