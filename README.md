# ai-sdlc-demo

A deliberately small Node project used to exercise the human-gated AI SDLC pipeline.

```bash
npm test
npm run lint
```

## Pipeline

Issues move through labels:

`ai:plan` → `ai:plan-ready` → `ai:approved` → `ai:in-progress` → `ai:review` → `ai:done`

A human must apply `ai:approved` before any code is written, and a human merges every PR.
