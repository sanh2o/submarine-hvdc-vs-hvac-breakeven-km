# Subsea HVDC vs. HVAC Breakeven

**Question:** At what undersea distance does an expensive HVDC converter station beat classic AC cables?

> Total link cost comparing high fixed HVDC converter capex + low $/km against cheap AC ends + high cable/reactive-loss $/km.

Part of the open-calculation Tier 3 series (`#352`, `Energy exotics & grid underbelly`). Parent scaffold: `GridAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/submarine-hvdc-vs-hvac-breakeven-km/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Ignores converter losses (~1–1.5% per end) and reactive-power compensation offshore platforms.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
