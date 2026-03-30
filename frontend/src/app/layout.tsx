import type { Metadata } from 'next'
import './globals.css'

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap'

export const metadata: Metadata = {
  title: 'MacroVision Predictor',
  description: 'Simulateur d\'investissement macro long-terme',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={GOOGLE_FONTS_URL} rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
