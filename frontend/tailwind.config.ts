import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'bg-base':    '#080b10',
        'bg-panel':   '#0d1117',
        'bg-card':    '#131820',
        'bg-hover':   '#1a2230',
        'border-dim': '#1e2d3d',
        accent:       '#00e5c0',
        'accent2':    '#0099ff',
        amber:        '#f59e0b',
        danger:       '#ef4444',
        success:      '#22c55e',
        'text-pri':   '#e8edf4',
        'text-sec':   '#7a90a8',
        'text-dim':   '#3d5268',
      },
      fontFamily: {
        ui:   ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
