# Frontend — Next.js 14

## Stack
- Next.js 14 App Router
- Tailwind CSS (dark mode par défaut, `class` strategy)
- Lightweight Charts (TradingView) pour les graphiques
- Zustand pour l'état global du portfolio
- React Query (TanStack) pour les appels API

## Structure `src/`
```
app/                  # Routes Next.js (page.tsx, layout.tsx)
components/
  ui/                 # Composants génériques (Button, Slider, Badge, Tooltip)
  charts/             # Composants graphiques (PerformanceChart, BandChart)
  portfolio/          # Sélecteur de briques, poids, liste d'actifs
  scenarios/          # Toggles de scénarios macro (inflation, récession)
hooks/                # usePortfolio, useSimulation, useScenarios
lib/                  # api.ts (fetch helpers), formatters.ts, constants.ts
types/                # Asset, Portfolio, Scenario, SimulationResult
```

## Règles Composants
- Un composant = un fichier, export nommé (pas default sauf pour les pages)
- Pas de logique métier dans les composants — déléguer aux hooks
- Chaque composant UI réutilisable va dans `components/ui/`
- Les graphiques Lightweight Charts sont wrappés dans des composants React avec `useEffect` + ref

## Règles Styling
- Tailwind uniquement — pas de CSS modules, pas de styled-components
- Palette sombre : `bg-gray-950`, `bg-gray-900`, `border-gray-800`
- Couleurs fonctionnelles : vert `#22c55e`, rouge `#ef4444`, bleu `#3b82f6`, orange `#f97316`
- Pas de couleur inline hardcodée — utiliser les classes Tailwind ou les variables CSS

## Règles TypeScript
- Strict mode activé
- Zéro `any` — utiliser `unknown` + type guards si nécessaire
- Interfaces pour les types de données, `type` pour les unions/intersections
- Toujours typer les props des composants avec une interface dédiée

## Tests
- Vitest + Testing Library pour les composants et hooks
- Tests colocalisés : `__tests__/` dans chaque dossier ou `.test.tsx` à côté du fichier
- Tester le comportement, pas l'implémentation

## API
- Toutes les URLs backend dans `lib/constants.ts` (NEXT_PUBLIC_API_URL)
- Fetch wrappers dans `lib/api.ts` avec gestion d'erreur centralisée
- React Query pour le caching et les états loading/error

## Sub-agents
- Modifications composants isolés → `Snipper`
- Recherche patterns Next.js/Tailwind/LightweightCharts → `explore-docs`
