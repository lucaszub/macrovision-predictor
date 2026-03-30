# MacroVision Predictor — Instructions Globales

## Contexte Projet
Simulateur d'investissement macro long-terme. Interface SPA dark mode, calculs de risque côté backend.
Pas d'actions individuelles — uniquement des classes d'actifs agrégées (ETF, obligations, matières premières, macro).

## Stack
- **Frontend :** Next.js 14 (App Router) + Tailwind CSS + Lightweight Charts
- **Backend :** FastAPI (Python 3.12) + yfinance + FRED API
- **Types partagés :** schémas Pydantic côté backend, interfaces TypeScript côté frontend

## Structure
```
macrovision-predictor/
├── frontend/          # Next.js app
├── backend/           # FastAPI app
└── docs/              # ADR et specs
```

## Règles Architecture
- Frontend et backend sont **découplés** — communication via REST JSON uniquement
- Pas de logique métier dans les composants React — tout dans les hooks ou services
- Les calculs de risque (volatilité, drawdown, Sharpe) se font **exclusivement** côté backend
- Les types partagés (Asset, Portfolio, Scenario) sont définis dans `frontend/src/types/` et mirrorés depuis les schémas Pydantic

## Conventions de Code
- TypeScript strict, zéro `any`
- Python : type hints sur toutes les fonctions publiques, Pydantic pour tous les modèles I/O
- Conventional commits : `feat`, `fix`, `refactor`, `test`, `docs`, `chore`
- Branches : `feat/<nom>`, `fix/<nom>` — jamais travailler sur `main` directement

## Sub-agents à utiliser
- Explorations transversales → agent `Explore`
- Modifications ciblées frontend → agent `Snipper`
- Debug API/calculs → agent `debug-agent`
- Recherche librairies/docs → agent `explore-docs`
