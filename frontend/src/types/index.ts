export type AssetKey = 'world' | 'sp500' | 'em' | 'bond' | 'tips' | 'gold' | 'oil'

export interface Asset {
  key: AssetKey
  name: string
  ticker: string
  color: string
  group: 'equities' | 'bonds' | 'commodities'
}

export interface Portfolio {
  weights: Record<AssetKey, number>
  selectedAssets: Set<AssetKey>
}

export type ScenarioKey = 'inflation' | 'recession'

export interface SimulationResult {
  data: number[]
  upper: number[]
  lower: number[]
  recLine: number[]
  finalVal: number
  totalReturn: number
  totalVol: number
}
