# Docs — Architecture Decision Records

## Structure
```
docs/
  adr/          # Architecture Decision Records (ADR-001, ADR-002, ...)
  specs/        # Spécifications fonctionnelles détaillées par feature
  api/          # Contrats API (OpenAPI YAML ou exemples JSON)
```

## Règles
- Un ADR par décision architecturale importante (choix de lib, pattern de données, etc.)
- Format ADR : contexte → décision → conséquences
- Les specs dans `specs/` restent alignées avec le code — si ça change dans le code, ça change ici
- L'OpenAPI spec est générée automatiquement par FastAPI (`/docs`), mais les exemples custom vont dans `api/`
