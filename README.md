# Atlas

A graph of careers, anchored in foundations, owned by humans.

Atlas shows every career as a node in a graph, every skill as a foundation that unlocks many of them, and every edge as the exact gap between where you stand and where you want to go.

roadmap.sh did this for tech. Atlas does it for every career. Rooted in India, branching to the world.

## Status

v0.1 preview · scaffold built · seed dataset live · not yet deployed

## What's in the box

```
data/
  foundations/       12 reusable building blocks (biology, discipline, empathy, ...)
  capabilities/       7 mid-level skills built on foundations
  credentials/        5 exams and degrees (NEET, UPSC, DGCA CPL, MBBS, PhD)
  careers/            4 fully-detailed careers (Doctor, Pilot, IAS, AI Researcher)
  edges/edges.json   33 weighted edges connecting it all
schema/
  node.schema.json   JSON Schema for any node
  edge.schema.json   JSON Schema for any edge
app/                 Next.js 14 app router
  page.tsx           landing
  graph/page.tsx     the actual graph view
components/Graph.tsx react-flow renderer + node detail panel
lib/                 data loader + types
scripts/             data validation
```

## Develop locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run validate     # check data integrity
```

## Deploy

```bash
vercel               # first deploy, choose org, project name "atlas"
vercel --prod        # promote to production
```

## Schema

Every node has: `id`, `layer` (foundation | capability | credential | career), `name`, `description`. Career nodes also carry `day_in_life`, `salary_ranges`, `demand_trend`, `mental_health_notes`, `failure_fallbacks`.

Every edge has: `from`, `to`, `kind` (builds_on | requires | unlocks | alternative_to | pivots_to), `weight` (0..1), plus optional `time_cost_months`, `money_cost`, `age_window`, `success_rate`, `notes`.

## Roadmap

- v0.1: 4 seed careers, static render — *current*
- v0.2: 12 careers, inspiration layer (named human + books + talks per career)
- v0.3: bidirectional search ("I have these skills, what's reachable?")
- v0.4: verified mentor system, GitHub PR contribution workflow
- v0.5: Patreon live, ethical ads, India + UK + UAE country contexts

## Manifesto + non-negotiables

See `MANIFESTO.md` (committed alongside this repo).

## License

Data: CC BY-SA 4.0. Code: MIT.

The map stays free, forever. We monetise tools and connections, never the truth.
