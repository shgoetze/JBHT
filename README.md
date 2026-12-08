# J.B. Hunt Transport Services (NASDAQ: JBHT) — Equity Research Dashboard

Interactive 6-page institutional equity research dashboard for **J.B. Hunt Transport Services, Inc. (NASDAQ: JBHT)** as of December 8, 2026.

## Modules
1. **Overview & Consensus:** Next quarter (`Q4 2026E`) and NTM Wall Street consensus EPS estimates, high/low dispersion, covering analyst count, and sell-side ratings.
2. **4Q Financials & Drivers:** Bottom-up segment-to-consolidated GAAP roll-up (`Q4 2025`–`Q3 2026` + `TTM`) across JBI, DCS, ICS, JBT, and FMS with directional operational driver KPIs.
3. **13F Ownership Split:** Q3 2026 Form 13F institutional holdings split into Fast Money (quant/hedge funds) vs. Slow Money (passive index/active long-only) and insider anchors.
4. **Peer Valuation Comps:** Synchronized valuation matrix (`P/E NTM`, `EV/EBITDA NTM`, `Net Debt/EBITDA`) featuring Top 2 Intermodal comps (`HUBG`, `SNDR`) and Top 2 Dedicated comps (`WERN`, `R`) plus `KNX`.
5. **Regulation FD Rules:** Plain-English breakdown of `17 CFR Part 243`, exemptions, Mosaic Theory, landmark SEC cases, and an interactive compliance simulator.
6. **2026 Conferences:** Audit of 12 verified 2026 investor conference appearances split into Big Revelations vs. Key Reiterations, including the September 15 Morgan Stanley Laguna Q3 warning.

## Local Development & GitHub Pages Build
```powershell
npm.cmd install
npm.cmd run dev          # Local Vite dev server
npm.cmd run build:pages  # Builds self-contained bundle to dist/index.html and copies to docs/index.html
```

## GitHub Pages Deployment
Configure **Settings → Pages → Build and deployment** to **Deploy from a branch** → Branch **`main`** / folder **`/docs`**.
