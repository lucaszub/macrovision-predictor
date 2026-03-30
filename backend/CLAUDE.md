# Backend — FastAPI

## Stack
- Python 3.12
- FastAPI + Uvicorn
- Pydantic v2 pour les modèles I/O
- yfinance pour les données ETF/indices
- fredapi pour les données macro FRED
- NumPy + Pandas pour les calculs de risque
- pytest pour les tests

## Structure `app/`
```
app/
  main.py             # Point d'entrée FastAPI, inclusion des routers
  api/
    assets.py         # GET /assets — liste des actifs disponibles
    simulation.py     # POST /simulate — calcul de performance + risque
    scenarios.py      # GET /scenarios — scénarios prédéfinis
  services/
    data_fetcher.py   # Récupération yfinance + FRED, mise en cache
    risk_engine.py    # Calculs : volatilité, drawdown, Sharpe, bandes
    scenario_engine.py# Application des chocs macro sur les séries
  models/
    asset.py          # Asset, Portfolio (Pydantic)
    simulation.py     # SimulationRequest, SimulationResult (Pydantic)
    scenario.py       # Scenario, ScenarioType (Pydantic + Enum)
  core/
    config.py         # Settings (FRED_API_KEY, CORS_ORIGINS, etc.)
    cache.py          # Cache simple in-memory ou Redis
tests/
  test_risk_engine.py
  test_simulation.py
  test_api.py
```

## Règles API
- Tous les endpoints retournent des modèles Pydantic — pas de `dict` nu
- CORS configuré pour `localhost:3000` en dev, domaine prod en prod
- Pas de logique métier dans les routes — déléguer aux services
- Codes HTTP corrects : 200 OK, 422 Unprocessable Entity, 500 erreur serveur

## Règles Calculs
- Tous les calculs de risque sont dans `services/risk_engine.py`
- Volatilité annualisée = std des rendements journaliers × √252
- Drawdown = (valeur - max rolling) / max rolling
- Bandes de confiance = ±1 std (68%) et ±2 std (95%)
- Toujours travailler sur des rendements log-normaux pour les projections

## Règles Data
- Cache les données brutes 1h (yfinance) et 4h (FRED) — les données ne changent pas en temps réel
- Gérer les erreurs de l'API externe gracieusement — retourner une 503 avec message explicite
- Jamais exposer les clés API dans les logs

## Tests
- pytest + pytest-asyncio pour les routes async
- Mocker les appels yfinance et FRED dans les tests unitaires
- Tests d'intégration pour les endpoints avec `TestClient`
- Couverture minimale : 80% sur `services/`

## Sub-agents
- Debug calculs/données → `debug-agent`
- Recherche NumPy/Pandas/FastAPI → `explore-docs`
