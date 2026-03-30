# MacroVision Predictor

Simulateur d'investissement macro long-terme. Pas d'actions individuelles — uniquement des classes d'actifs agrégées (ETF, obligations, matières premières, indices macro).

## Architecture

```
frontend/    Next.js 14 + Tailwind + Lightweight Charts
backend/     FastAPI + yfinance + FRED API
docs/        ADR + specs
```

## Lancement rapide

### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
# API dispo sur http://localhost:8000
# Docs auto : http://localhost:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# App dispo sur http://localhost:3000
```

## Roadmap MVP
- **V0.1** — Interface + 5 ETF majeurs + graphique de performance simple
- **V0.2** — Calcul de volatilité + bandes de confiance sur le graphique
- **V0.3** — Module Hypothèses (simulation de crise historique)
- **V0.4** — Info-bulles explicatives + glossaire interactif

## Variables d'environnement

### Backend `.env`
```
FRED_API_KEY=your_key_here
CORS_ORIGINS=http://localhost:3000
```

### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
