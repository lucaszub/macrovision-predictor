'use client'
import { usePortfolio } from '@/hooks/usePortfolio'
import { SectionLabel } from '@/components/ui/SectionLabel'

interface ScenarioConfig {
  key: 'inflation' | 'recession'
  icon: string
  name: string
  desc: string
  activeColor: string
  activeBg: string
}

const SCENARIOS: ScenarioConfig[] = [
  { key: 'inflation', icon: '🔥', name: 'Inflation Persistante', desc: 'Hausse des prix +5% / an', activeColor: '#f59e0b', activeBg: '#f59e0b0a' },
  { key: 'recession', icon: '📉', name: 'Récession Sévère', desc: 'Choc type 2008 / −38%', activeColor: '#ef4444', activeBg: '#ef44440a' },
]

export function ScenarioToggles() {
  const { inflation, recession, toggleScenario } = usePortfolio()
  const state = { inflation, recession }

  return (
    <div className="p-4 border-b border-border-dim">
      <SectionLabel>Scénarios Macro</SectionLabel>
      <div className="flex flex-col gap-1.5">
        {SCENARIOS.map((s) => {
          const active = state[s.key]
          return (
            <div
              key={s.key}
              className="flex items-center gap-2.5 p-[9px_12px] rounded-lg border cursor-pointer transition-all"
              style={{
                borderColor: active ? s.activeColor : '#1e2d3d',
                background: active ? s.activeBg : '#131820',
              }}
              onClick={() => toggleScenario(s.key)}
            >
              <span className="text-[16px] w-5 text-center flex-shrink-0">{s.icon}</span>
              <div className="flex-1">
                <div className="text-[12px] font-bold">{s.name}</div>
                <div className="text-[10px] text-text-sec mt-0.5">{s.desc}</div>
              </div>
              {/* Toggle switch */}
              <div
                className="w-[34px] h-[18px] rounded-[9px] relative border transition-all flex-shrink-0"
                style={{
                  background: active ? s.activeColor : '#080b10',
                  borderColor: active ? s.activeColor : '#1e2d3d',
                }}
              >
                <div
                  className="w-3 h-3 bg-white rounded-full absolute top-[2px] shadow-sm transition-all duration-200"
                  style={{ left: active ? '18px' : '2px' }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
