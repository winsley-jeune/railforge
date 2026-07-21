# RailForge

Project capstone: a fictional **stainless-steel cable-railing & marine-hardware** manufacturer
(modeled on the likes of Suncor Stainless / Atlantis Rail / Unicorn Stainless). Contractors
configure a custom railing run → get a live price → pay → watch it move through a live fab-shop
pipeline. Built to practice full-stack + backend + scalability end to end.

## Layout

```
railforge/
├─ api/                 # Node HTTP API (pure node:http + Zod, no framework)
├─ worker/              # Background worker (fab-shop pipeline; BullMQ in Phase 5)
├─ client/              # React 19 + TypeScript + Vite frontend
├─ domain/              # Shared pricing/BOM engine (framework-agnostic TS + Zod, vitest)
├─ docker-compose.yml   # postgres + redis now; app services containerize in Phase 6
└─ .env.example         # env template (copy to .env, never commit .env)
```

## Run each service (local dev)

```bash
# API  → http://localhost:3001/health
cd api && npm install && npm run dev

# Worker (prints a heartbeat every 5s)
cd worker && npm install && npm run dev

# Client → http://localhost:5173
cd client && npm install && npm run dev
```

Infrastructure (once Docker Desktop is installed):

```bash
docker compose up postgres redis
```

## Status

Phase 0 complete: monorepo skeleton + health check + worker heartbeat + client + compose wiring.
Phase 1a complete: shared `domain/` package — schema-validated railing config + pure BOM/pricing
engine (`computeBom`) with vitest tests, wired into CI.
Next: Phase 1b — the cable-railing configurator UI, wiring `@railforge/domain` into the client.
