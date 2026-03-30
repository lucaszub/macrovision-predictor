'use client'
import { useState } from 'react'

const TABS = ['Simulateur', 'Comparateur', 'Glossaire'] as const

export function Header() {
  const [active, setActive] = useState<string>('Simulateur')

  return (
    <header className="flex items-center justify-between px-6 h-[52px] border-b border-border-dim bg-bg-panel flex-shrink-0 relative z-10">
      <div className="flex items-center gap-2.5 text-[15px] font-extrabold tracking-tight">
        <div className="w-7 h-7 rounded-md flex items-center justify-center text-[13px]" style={{ background: 'linear-gradient(135deg, #00e5c0, #0099ff)' }}>
          📡
        </div>
        <span>Macro<span className="text-accent">Vision</span></span>
      </div>

      <div className="flex gap-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-3.5 py-[5px] rounded-md text-[12px] font-semibold tracking-[0.03em] uppercase transition-all ${
              active === tab
                ? 'text-accent bg-[#00e5c012]'
                : 'text-text-sec hover:text-text-pri hover:bg-bg-hover'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="bg-[#00e5c018] border border-[#00e5c030] text-accent px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-[0.08em] uppercase font-mono">
          Beta MVP
        </span>
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold text-bg-base" style={{ background: 'linear-gradient(135deg, #00e5c0, #0099ff)' }}>
          LZ
        </div>
      </div>
    </header>
  )
}
