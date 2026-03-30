'use client'
import { AssetSelector } from '@/components/portfolio/AssetSelector'
import { ScenarioToggles } from '@/components/scenarios/ScenarioToggles'
import { HorizonSlider } from '@/components/portfolio/HorizonSlider'
import { PortfolioSummary } from '@/components/portfolio/PortfolioSummary'
import { usePortfolio } from '@/hooks/usePortfolio'

export function LeftPanel() {
  const { setHorizon, horizon } = usePortfolio()

  function handleRun() {
    // Zustand reactivity handles re-renders automatically.
    // This forces a re-trigger by setting the same value, causing subscribers to recompute.
    setHorizon(horizon)
  }

  return (
    <div className="w-[300px] flex-shrink-0 bg-bg-panel border-r border-border-dim flex flex-col overflow-hidden">
      <AssetSelector />
      <ScenarioToggles />
      <HorizonSlider />
      <PortfolioSummary />
      <button
        className="mx-4 my-3 py-[11px] rounded-lg text-[13px] font-extrabold uppercase tracking-[0.04em] text-bg-base transition-all hover:opacity-90 active:translate-y-0 hover:-translate-y-px"
        style={{ background: 'linear-gradient(135deg, #00e5c0, #0099ff)' }}
        onClick={handleRun}
      >
        ▶ Simuler le portefeuille
      </button>
    </div>
  )
}
