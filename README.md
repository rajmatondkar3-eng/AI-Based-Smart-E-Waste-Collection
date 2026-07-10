# ReCircuit &mdash; AI-Based Smart E-Waste Collection & Recycling System

An Agentic AI platform that automates the end-to-end e-waste lifecycle: classification, certified-recycler matching, collector routing, live tracking, impact analytics, and a hash-chained compliance ledger.

**Prepared by:** Raj Shriram Matondkar 

---

## What's inside

```
ewaste-ai-system/
├── backend/     Node.js + Express API with an 8-agent orchestration pipeline
└── frontend/    React (Vite) dashboard — dark glassmorphism UI, live charts,
                 an animated agent pipeline visualizer, and a collections tracker
```

Everything runs **fully offline** out of the box — no API keys required. The AI
"agents" are a real, working multi-agent pipeline: each one is a separate module
that reads a shared record, does its job, and hands off to the next agent
(classification → matching → routing → notifications → tracking → analytics →
compliance). There's no mock data faked on the frontend — every number you see
comes from the backend actually computing it.

### The 8 agents

| # | Agent | What it does |
|---|-------|---------------|
| 1 | Waste Analysis Agent | Classifies device type & hazard level (keyword-based; swappable for an LLM call) |
| 2 | Recycler Matching Agent | Matches the item to the nearest certified facility that handles its hazard class |
| 3 | Collector Assignment Agent | Assigns the nearest available field collector |
| 4 | Route Optimization Agent | Computes distance & ETA for collector → pickup → recycler |
| 5 | Notification Agent | Sends real-time messages to donor, collector, recycler, and admin |
| 6 | Collection Tracking Agent | Builds the live checkpoint/waypoint tracker |
| 7 | Impact Analytics Agent | Calculates materials recovered, $ value, and CO₂ avoided |
| 8 | Compliance & Chain-of-Custody Agent | Generates a handoff OTP and writes a hash-chained audit ledger entry |

---

## Requirements

- Node.js 18+ and npm

## Run it

**1. Backend** (in one terminal):

```bash
cd backend
npm install
npm start
```

Runs on `http://localhost:5000`. Data persists to `backend/src/data/store.json`
between restarts (delete that file to reset the demo).

**2. Frontend** (in a second terminal):

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The dev server proxies `/api/*` to the backend
automatically (see `frontend/vite.config.js`), so no extra configuration is
needed.

To build a production bundle: `npm run build` (output in `frontend/dist`).

---

## Using the app

1. **Dashboard** — live totals (kg diverted, $ recovered, CO₂ avoided), hazard-mix
   pie chart, recovery trend line, and the most recent submissions.
2. **Submit E-Waste** — fill in a pickup request (pick a device type, or just
   describe it and let the classifier work it out). Watch the agent pipeline
   animate through all 8 stages, then see the matched recycler, collector,
   route ETA, and a one-time verification code.
3. **Collections** — every submission ever processed, with a live checkpoint
   tracker (there's a "Simulate next checkpoint" button so you can walk a
   pickup from dispatch to delivery) and its chain-of-custody ledger entry.
4. **Agent Architecture** — the 8 agents, the certified recycler network, and
   a live feed of notifications as they're generated.

---

## Notes on the "AI" and the numbers

- **Classification** defaults to a dependency-free keyword-scoring heuristic
  so the whole system works with zero external services. If you set an
  `OPENAI_API_KEY` (or any LLM provider key) in your own environment, you can
  swap `backend/src/agents/wasteAnalysisAgent.js`'s `classify()` function for
  a real model call — the rest of the pipeline is unaffected either way.
- **Geolocation** uses a deterministic pseudo-geocoder (a fixed bounding box
  around Panjim, Goa) since no live Maps API key is configured. Swap in the
  Google Maps Geocoding API for real addresses.
- **Material/value/CO₂ figures** are demo-grade estimates derived from
  simplified, published-average conversion factors (see
  `backend/src/data/deviceKnowledgeBase.js`). They illustrate the pipeline,
  not a certified assay.
- **Chain-of-custody ledger** is a genuine SHA-256 hash chain (each entry
  embeds the previous entry's hash), so tampering with historical records is
  detectable — a single-node analogue of a blockchain audit trail, not a
  distributed ledger.

## Extending it

- Add a real database (Postgres/Mongo) in place of `backend/src/data/db.js`.
- Add auth (JWT) for donor/collector/recycler/admin roles.
- Swap the pseudo-geocoder for Google Maps; swap the classifier for a vision
  model to identify devices from photos.
- Add a mobile collector app that calls the same `/api/waste/:id/progress`
  endpoint from the field.
