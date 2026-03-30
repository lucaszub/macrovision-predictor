'use client'
import { Header } from '@/components/layout/Header'
import { LeftPanel } from '@/components/layout/LeftPanel'
import { PortfolioChart } from '@/components/charts/PortfolioChart'
import { RiskDashboard } from '@/components/charts/RiskDashboard'

export default function HomePage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-bg-base text-text-pri font-ui">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <LeftPanel />
        <div className="flex-1 flex flex-col overflow-hidden bg-bg-base">
          <PortfolioChart />
          <RiskDashboard />
        </div>
      </div>
    </div>
  )
}
