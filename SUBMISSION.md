# Fireworks Ultra-fast Buildathon — Patch Relay submission pack
Track: Indie · Category: Open-weight only · Solo
Deadline: 21 Dec 2026 08:29 Asia/Tehran · Internal target: 20 Dec night

## 180-character description
Patch Relay turns a failing test + issue into a tested patch proposal from a Fireworks open-weight model, with usage and latency shown.

## Submission text
Patch Relay is a small maintainer tool: paste an issue, the failing file and test output, and it asks a Fireworks open-weight model for a unified-diff patch, then shows token usage and latency next to the seeded failing→green test loop. It was built during the Buildathon window for the Indie/Open-weight track. Nexus/Fireworks is the model layer; without a key it honestly reports that no Nexus call was made.

## Demo script (human voice, Persian allowed — NO AI/Gemini voice)
1. «سلام، من محمد مدرس هستم و Patch Relay را برای Fireworks Ultra-fast Buildathon ساختم.»
2. Show failing test: run `node --test demo/calc.test.mjs` — red.
3. Click Fix / call `/api/fix` — patch `- a-b / + a+b`, test green, time shown.
4. Show real issue input `/api/propose` with Nexus model response, usage tokens and latency.
5. «My favorite feature about Fireworks Nexus is how fast an open-weight model returns a usable patch with clear usage numbers.»
6. Show GitHub repo + README. End.

## Screenshots still required (from user's Nexus account, redacted)
- Analytics → Usage (tokens/models/dates visible, secrets hidden)
- Analytics → Savings
Do NOT fake these. Capture only after real Nexus usage.

## Checklist
- [ ] Nexus free access verified active (no payment/card)
- [ ] One real Nexus improvement/call recorded (model, time, usage)
- [x] Public GitHub repo
- [ ] Human-voice demo video
- [ ] Usage + Savings screenshots
- [ ] Final submit by user approval before deadline
