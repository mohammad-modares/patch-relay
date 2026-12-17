# Patch Relay
Issue → tested patch, fast. Built during the Fireworks Ultra-fast Buildathon build window (from 14 Dec 2026), Indie track, Open-weight only.

## What it does
- Seeded demo loop: failing test → patch → green test, timed (`POST /api/fix`).
- Real issue input: `POST /api/propose` with `{issue, filePath, source, testOutput}` returns a unified-diff patch proposal from a Fireworks open-weight model, with token usage and latency.

## Fireworks / Nexus
- Integration: `model.mjs` calls the Fireworks OpenAI-compatible endpoint `https://api.fireworks.ai/inference/v1/chat/completions`.
- Default model: `accounts/fireworks/models/glm-5p3-flash` (override with `FIREWORKS_MODEL`).
- Set `FIREWORKS_API_KEY` in your environment only — never commit it.
- **Honest status:** integration code and mock tests are in place. Nexus usage is claimed only after a real call succeeds with the participant's activated free Nexus account; usage/savings screenshots are captured from that account for submission.

## Run
```bash
npm start          # http://localhost:8787
npm test           # fix loop + model integration tests
FIREWORKS_API_KEY=... npm start
curl -X POST localhost:8787/api/propose -H 'content-type: application/json' \
  -d '{"issue":"add() subtracts instead of adding","source":"export const add=(a,b)=>a-b;"}'
```

## Disclosure
AI assistance used for scaffold and code. Prior work: none reused beyond standard Node APIs. No payment/card was used; free Buildathon Nexus access only.
