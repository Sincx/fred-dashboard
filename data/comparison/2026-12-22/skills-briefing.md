# Skills Briefing — 2026-12-22

Experimental twin of the 23:30 portfolio briefing. Built only from Fred context packs (`fred_context.py --brief`, as of 2026-12-22; prices = 2026-12-21 close) and the Fred screener. Recommendation-only; nothing written to Turso or the portfolio files.

**Data freshness: OK.** Newest SPY bar 2026-12-21. refresh-technicals succeeded 2026-12-22 06:21 UTC (1469/1471 tickers); filings-refresh succeeded 2026-12-21 21:00 UTC. No STALE DATA warning. (investor-refresh last ran 2026-12-09 — affects the tracked-investor lines only.)

## SNAPSHOT

- Equity positions reviewed: **37** (19 equity-pension, 18 trading-portfolio; 36 unique tickers, IQV held in both).
- Positions with a recorded thesis: **0 of 37**. Positions with NO THESIS RECORDED: **37 of 37**.
- Positions with a recorded stop: **0 of 37** (so the "below stop" exit test cannot be run on any position).
- Options (not in the review table; underlying context only, 2026-12-21 close): short NBIS option (NBIS 99.37, below MA50 127.74 and MA200 179.71, RSI 46.4); short ORCL option (ORCL 120.98); short PLTR option (PLTR 207.04, above MA50 180.52 and MA200 158.11, RSI 68.8, rating Buy). No thesis recorded on any of them. Strike/expiry not in the pack.
- Actions: **HOLD 10 / WATCH 17 / TRIM 8 / EXIT 2**.

Rules used (stated so they can be checked): technical exit trigger = price below MA200 AND below MA50 AND RSI14 < 45. Valuation flag = DCF or SBC-adjusted DCF discount at or below −40% at medium/high confidence (price far above fair value). Technical trigger → TRIM; technical trigger plus a loss beyond 15% from entry in the trading book (past the widest stop this briefing would set) → EXIT, unless a high-confidence valuation discount argues against, then TRIM. Valuation flag alone → WATCH (backtest: valuation is weak context, not a trigger).

## POSITION REVIEW

All prices 2026-12-21 close; valuation from the pack (discount = (FV − price)/FV; negative = price above fair value). Thesis status is "NO THESIS RECORDED" for every row, so the restated falsifiable test is the implicit one: *the position stays above its MA200 with RSI ≥ 45, or (long-term holdings) the valuation does not sit far above fair value.*

### equity-pension

| Ticker | Thesis | Price vs MA50 / MA200 | RSI | Valuation (conf.) | Next catalyst (est.) | Action |
|---|---|---|---|---|---|---|
| AMZN | NO THESIS RECORDED | 269.62 > 256.74 / > 249.99 | 60.7 | DCF −1,628% (low, ignore) | 10-K ~2027-02-03 | HOLD — uptrend intact, no trigger |
| ASML | NO THESIS RECORDED | 1,408.56 < 1,459.35 / < 1,588.53 | 53.1 | not in Fred data | 20-F ~2027-02-15 | WATCH — below MA200 but RSI 53, momentum not weakening |
| AVGO | NO THESIS RECORDED | 399.79 > 334.94 / > 367.20 | 69.5 | DCF −5.7% (high); SBC −1,367% (low) | 10-Q ~2027-03-11 | HOLD — trend up, RSI near overbought |
| BRK-B | NO THESIS RECORDED | 577.74 > 562.68 / > 510.04 | 57.9 | not in Fred data | 10-K ~2027-02-26 | HOLD |
| CEG | NO THESIS RECORDED | 280.73 > 258.23 / > 272.25 | 62.8 | not in Fred data | 10-K ~2027-02-23 | HOLD — back above MA200 (entry 482.84, −41.9%) |
| CHIP (EU) | NO THESIS RECORDED | 93.91 < 96.54 / < 103.07 | 53.9 | not in Fred data | not in Fred data | WATCH — below MA200, RSI 53 |
| CRWD | NO THESIS RECORDED | 256.12 > 239.05 / > 190.00 | 57.6 | DCF −9.0% (high) | 10-K ~2027-03-09 | HOLD |
| GAW (UK) | NO THESIS RECORDED | 14,480 < 16,126.56 / < 18,284.48 GBX | 30.7 | DCF +6.4% (medium) | AR ~2027-09-28 | TRIM — technical trigger (below both MAs, RSI 30.7, rating Sell); still +187% vs entry 5,045 |
| GLNCY | NO THESIS RECORDED | 12.19 < 13.20 / < 14.28 | 46.1 | not in Fred data | not in Fred data | WATCH — below MA200, RSI just above 45; entry 1.26 looks like a unit/ADR-ratio error |
| GOOGL | NO THESIS RECORDED | 290.16 < 296.08 / < 333.70 | 54.2 | DCF −43.7% (high); SBC −87.9% (medium) | 10-K ~2027-02-04 | WATCH — valuation flag + below MA200, but RSI 54 and above MA20 (280.72): not yet the technical trigger |
| IBM | NO THESIS RECORDED | 281.44 > 250.59 / > 242.92 | 65.0 | DCF −37.6% (high); SBC −88.5% (high) | 10-K ~2027-02-24 | WATCH — valuation flag only; trend intact |
| IQV | NO THESIS RECORDED | 272.00 > 264.20 / > 220.80 | 61.3 | DCF −177.2% (high); SBC −203.3% (medium) | 10-K ~2027-02-14 | WATCH — valuation flag only; trend intact |
| MSFT | NO THESIS RECORDED | 458.76 < 499.73 / > 448.21 | 46.1 | DCF −42.4% (high); SBC −105.1% (high) | 10-Q ~2027-01-28 | WATCH — valuation flag; 2.4% above MA200, a close below it with RSI < 45 would be a trigger |
| MSTR | NO THESIS RECORDED | 57.98 < 105.04 / < 125.44 | 30.6 | not in Fred data | 10-K ~2027-02-15 | TRIM — technical trigger (MA20 68.86 also above price); +184% vs entry 20.45 |
| NGLOY | NO THESIS RECORDED | 20.92 < 23.91 / < 24.93 | 37.9 | not in Fred data | not in Fred data | TRIM — technical trigger, rating Sell; −33.4% vs entry 31.40 |
| NOW | NO THESIS RECORDED | 78.59 < 106.73 / < 110.93 | 32.4 | DCF +55.9% (high) — price BELOW fair value | 10-K ~2027-01-28 | TRIM (review) — technical trigger, rating Sell; high-confidence valuation argues against selling; entry 180.37 vs 78.59 may be a split mismatch — check before acting |
| PEP | NO THESIS RECORDED | 136.83 < 136.93 / < 139.69 | 48.0 | DCF −14.0% (high); SBC −20.2% (high) | **10-K ~2027-01-14** | WATCH — a hair below both MAs, RSI 48 (not < 45); re-check after the 10-K |
| TER | NO THESIS RECORDED | 244.31 < 263.66 / < 340.74 | 50.7 | DCF −707.8% (low, ignore) | 10-K ~2027-02-18 | WATCH — far below MA200, RSI 50.7 |
| WDAY | NO THESIS RECORDED | 165.43 < 185.00 / > 159.16 | 39.3 | DCF +38.1% (high) | 10-K ~2027-03-06 | WATCH — rating Sell, RSI 39.3, 3.9% above MA200 |

### trading-portfolio

| Ticker | Thesis | Price vs MA50 / MA200 (vs entry) | RSI | Valuation (conf.) | Next catalyst (est.) | Action |
|---|---|---|---|---|---|---|
| ACN (EU) | NO THESIS RECORDED | 207.80 < 218.55 / MA200 n/a EUR (entry 141.10) | 44.5 | not in Fred data | not in Fred data | WATCH — MA200 missing, vol ratio 0.25: listing data looks thin, trigger cannot be tested |
| ADBE | NO THESIS RECORDED | 202.61 < 232.70 / < 241.49 (−18.9%) | 36.0 | DCF +70.8% (high); SBC +62.5% (high) | **10-K ~2027-01-14** | TRIM — technical trigger and −18.9%; high-confidence discount argues against a full exit |
| BIRK | NO THESIS RECORDED | 26.92 < 33.06 / < 37.04 (−16.1%) | 36.8 | not in Fred data | 20-F ~2027-12-18 | EXIT — technical trigger, rating Sell, loss past 15%, no valuation offset |
| EDEN (EU) | NO THESIS RECORDED | 25.06 < 25.57 / > 24.02 (−5.5%) | 50.7 | not in Fred data | AR ~2027-04-30 | HOLD |
| ERO | NO THESIS RECORDED | 20.10 < 26.87 / < 29.26 (−42.3%) | 36.3 | not in Fred data | 40-F ~2027-03-08 | EXIT — technical trigger, rating Sell, −42.3%; still MF pass (rank 71) but no valuation on file |
| FLUT | NO THESIS RECORDED | 71.74 < 75.20 / < 94.22 (−22.1%) | 50.2 | DCF +42.9% (medium) | 10-K ~2027-03-03 | WATCH — below MA200 but RSI 50.2 |
| GSK (UK) | NO THESIS RECORDED | 1,876 < 1,896.24 / < 1,926.40 GBX (−3.3%) | 41.4 | DCF +3.8% (medium) | AR ~2027-04-30 | TRIM — technical trigger, rating Sell, vol ratio 2.70; small loss so far |
| IQV | NO THESIS RECORDED | 272.00 > 264.20 / > 220.80 (+65.9%) | 61.3 | DCF −177.2% (high) | 10-K ~2027-02-14 | WATCH — valuation flag only |
| KLR (UK) | NO THESIS RECORDED | 2,874 < 2,994.04 / > 2,767.96 GBX (+18.9%) | 47.1 | DCF −21.8% (medium) | AR ~2027-04-30 | HOLD |
| LULU | NO THESIS RECORDED | 89.94 < 101.91 / < 120.05 (−20.3%) | 35.3 | DCF +54.0% (high); SBC +51.2% (high) | 10-Q ~2027-03-05 | TRIM — technical trigger and −20.3%; MF pass (rank 35) + high-confidence discount argue against a full exit |
| ORCL (short) | NO THESIS RECORDED | 120.98 > 117.96 / < 147.83 (short +21.7%) | 59.7 | not in Fred data | 10-Q ~2027-03-20 | WATCH — short still in profit but price has bounced above MA20 106.62 and MA50 |
| PRX (EU) | NO THESIS RECORDED | 32.63 < 33.53 / < 37.57 (−20.7%) | 52.1 | not in Fred data | AR ~2027-07-29 | WATCH — below MA200, RSI 52 |
| QXO-PB | NO THESIS RECORDED | 34.29 < 35.42 / < 43.66 (−10.5%) | 46.9 | not in Fred data | 10-K ~2027-03-03 | WATCH — rating Sell, RSI 46.9 just above the trigger |
| REL (UK) | NO THESIS RECORDED | 3,252 > 3,044.84 / > 2,660.80 GBX (+25.8%) | 62.0 | DCF −51.6% (medium); SBC −60.2% (low) | AR ~2027-04-30 | WATCH — valuation flag only; trend strong |
| SAP (EU) | NO THESIS RECORDED | 187.20 < 198.93 / > 168.56 (+36.9%) | 45.8 | DCF −3.1% (medium) | AR ~2027-04-30 | HOLD |
| SFM | NO THESIS RECORDED | 47.91 < 54.09 / < 72.59 (−40.2%) | 39.2 | DCF +37.4% (high); SBC +32.9% (medium) | 10-K ~2027-02-18 | TRIM — technical trigger and −40.2%; high-confidence discount argues against a full exit |
| WKL (EU) | NO THESIS RECORDED | 95.08 > 88.03 / > 69.88 (+33.8%) | 65.2 | DCF −36.2% (medium); SBC −44.3% (low) | AR ~2027-04-30 | HOLD |
| ZOE (EU) | NO THESIS RECORDED | 75.32 > 73.13 / > 73.59 (+19.1%) | 53.2 | DCF −23.5% (medium) | AR ~2027-04-30 | HOLD |

## CATALYSTS NEXT 30 DAYS (to 2027-01-21)

Estimates from the Fred filing calendar (period end + typical lag), not confirmed company dates.

| Est. date | Ticker | Event | Book |
|---|---|---|---|
| ~2027-01-14 (+22d) | PEP | 10-K, period ending 2026-12-05 | equity-pension |
| ~2027-01-14 (+22d) | ADBE | 10-K, period ending 2026-11-28 | trading-portfolio |

Nothing in the next 7 days. Just outside the window: MSFT 10-Q and NOW 10-K ~2027-01-28 (+36d), AMZN 10-K ~2027-02-03, GOOGL 10-K ~2027-02-04. Caveat: ADBE usually reports its fiscal year in mid-December, so the 01-14 estimate may already have passed in reality — Fred's calendar is a lag estimate.

## THESIS GAPS

- **37 of 37 equity positions and all 3 option positions have no recorded thesis** in Fred (`Open positions and stated thesis` shows "(none recorded)" for every trading-portfolio and equity-pension row). Only shadow books (ackman-shadow, buffett-shadow) carry a thesis string.
- **No stops and no targets** recorded on any of the 40 open rows; only 7 trading rows have an entry date. The exit discipline therefore cannot be checked from data.
- Highest priority to document (largest open losses or active triggers): ERO (−42.3%), SFM (−40.2%), FLUT (−22.1%), PRX (−20.7%), LULU (−20.3%), ADBE (−18.9%), BIRK (−16.1%), and the three short options.
- Suspected entry-price errors that would distort any P&L-based thesis test: GLNCY (entry 1.26 vs 12.19), NOW (entry 180.37 vs 78.59, possible split), ACN EU listing (MA200 n/a).

## NEW IDEAS (screen results, not recommendations)

From the screener (passes_thresholds = 1, DCF or SBC-DCF confidence medium/high), ordered by signal count then MF rank. Dropped: BBW, DECK, NEM, CF, BMY (technical rating Sell), TRN (Sell), LULU and GSK (already held), MEGP and MONY (price above fair value, so no valuation case), VAR/EQNR/REP/BAMNB/VK (not pulled; lower signal count or negative discount). No candidate below has a filing due within 7 days. Stop = 2 × ATR14 below the 2026-12-21 close, clamped to the 8–15% band.

1. **MU (US)** — close 800.00, MA200 804.42, RSI 54.1, rating Hold; DCF +63.5% (medium), SBC +56.3% (medium); MF rank 14; signals: burry, MF pass, briefing-recommendation.
   - Thesis: MU closes above its MA200 (804.42) and holds it into the next 10-Q (~2027-03-24) while the medium-confidence DCF discount stays above 40%.
   - Killer risk: memory-cycle downturn shows up in the 10-Q and the DCF inputs collapse (the medium confidence reflects a cyclical fair value).
   - Stop: 681 (2 × 59.48 ATR = 14.9% below close).
   - Note: already in recommended-trades (2026-12-17 @ 801.79).
2. **IAG (UK)** — close 455.60 GBX, above MA50 437.23 and MA200 421.95, RSI 53.8, rating Buy; DCF +60.9% (medium); MF rank 16.
   - Thesis: IAG stays above MA200 (421.95) through the FY results (~2027-04-30) and the DCF discount stays above 40%.
   - Killer risk: an airline demand/fuel shock; no SBC-adjusted DCF on file.
   - Stop: 419 GBX (2 × ATR = 3.5%, widened to the 8% floor).
   - Note: already in recommended-trades (2026-11-08 @ 433.70).
3. **STR (EU, Strabag)** — close 112.20 EUR, above MA50 105.71 and MA200 93.79, RSI 59.4, rating Buy; DCF +34.4% (medium); EY 11.0%, ROIC 23.2%.
   - Thesis: STR holds above 103 EUR and the DCF discount stays above 25% until the AR (~2027-04-30).
   - Killer risk: vol ratio 13.79 on the last bar is abnormal (block trade or data error) — check before acting.
   - Stop: 103.2 EUR (8% floor; 2 × ATR = 4.7%).
   - Note: already in recommended-trades (2026-11-04 @ 102.80).
4. **CTSH (US)** — close 60.24, below MA50 63.29, above MA200 56.51, RSI 45.4, rating Hold; DCF +20.7% (high), SBC +12.9% (medium); P/E 11.0, EY 13.0%.
   - Thesis: CTSH holds above MA200 (56.51) into the 10-K (~2027-02-12) and the high-confidence DCF discount stays above 15%.
   - Killer risk: AI-driven pricing pressure on IT services shows up as revenue decline in the 10-K.
   - Stop: 55.42 (8% floor; 2 × ATR = 7.4%).
5. **TMV (EU, TeamViewer)** — close 4.09 EUR, below MA50 5.38 and MA200 5.59, RSI 32.0, rating Hold; DCF +75.9% (medium), SBC +74.8% (low); P/E 4.9.
   - Thesis: TMV recovers above its MA50 (5.38) by the AR (~2027-04-30) without the DCF discount narrowing because of falling fair value.
   - Killer risk: it is in a downtrend (below both MAs, RSI 32) — a deep discount on a falling knife; the weakest idea of the five.
   - Stop: 3.76 EUR (8% floor; 2 × ATR = 6.4%).

## SELLS AND TRIMS

- **EXIT (2):** BIRK (−16.1%, below both MAs, RSI 36.8, Sell, no valuation offset); ERO (−42.3%, below both MAs, RSI 36.3, Sell).
- **TRIM (8):** pension — GAW, MSTR, NGLOY, NOW (technical trigger; check NOW's entry price before acting); trading — ADBE, LULU, SFM (technical trigger + loss past 15%, but high-confidence valuation discounts make a full exit hard to justify on Fred data alone), GSK (technical trigger, small loss).
- **Valuation flags without a technical trigger (WATCH, not sells):** GOOGL, IBM, IQV (both books), MSFT, REL.
- **No action warranted** for AMZN, AVGO, BRK-B, CEG, CRWD, EDEN, KLR, SAP, WKL, ZOE.

## DATA CAVEATS

- Prices are the 2026-12-21 close; nothing intraday.
- `--brief` packs show revenue/EBIT/NI/OCF/capex/SBC/debt/cash as n/a for every ticker, so the theses can only be tested on price, technicals, ratios and the DCF.
- No valuation on file for ASML, BRK-B, CEG, CHIP, GLNCY, MSTR, NGLOY, ACN, BIRK, EDEN, ERO, ORCL, PRX, QXO-PB. Low-confidence DCFs (AMZN, TER, PLTR, AVGO SBC) are ignored.
- UK/EU statements come from Yahoo and are converted at today's FX; the SBC-adjusted DCF is a lower bound there.
- GLNCY fundamentals are as of 2026-11-01 (stale); entry price 1.26 looks wrong. NOW entry 180.37 vs close 78.59 may be a split mismatch. ACN (EU) has no MA200 and a 0.25 vol ratio.
- No stops on any position, so the "below stop" exit trigger could not be tested.
- Backtest (US 2019–25): valuation discounts rank forward returns only weakly (rank corr. +0.02 to +0.08); used as context, never as a trigger by itself.
- 13F data lags up to 45 days; investor-refresh last ran 2026-12-09.

## WHERE THIS DIFFERS FROM THE EXISTING BRIEFING

Compared with the existing briefing dated 2026-12-21 (written 23:43 CET, so it was refreshed last night). It was read only after the sections above were written.

**(i) Actions both recommend**
- BIRK: exit (existing: Full Exit; skills: EXIT).
- ERO: exit (existing: Full Exit on the broken $31.50 stop; skills: EXIT on the technical trigger and −42.3%).
- Reduce ADBE, LULU and SFM: both say sell. The existing briefing says Full Exit; this one says TRIM (see ii).
- No new adds to existing holdings. Both name MU and IAG as new-position candidates.
- FLUT watch/no action; IQV, KLR, SAP, WKL, ZOE not sold.

**(ii) Actions only one recommends**
- Existing only: **Full Exit EDEN** (below its €25.77 floor; skills HOLD, because EDEN is above MA200 with RSI 50.7). **Cover the ORCL short** (skills WATCH). **WKL free ride** (sell 12 of 15) and a REL free ride on the next RSI > 65. **Close the NBIS put.** MONY as a new idea (skills dropped it because its DCF is −5.5%, price above fair value). Full exit rather than trim for ADBE, LULU and SFM.
- Skills only: **TRIM GSK** (below both MAs, RSI 41.4, rating Sell; existing: Watch). **TRIM GAW, MSTR, NGLOY, NOW** in the equity-pension book, plus WATCH valuation flags on GOOGL, IBM, IQV, MSFT and REL. STR, CTSH and TMV as screen ideas. The existing briefing also lists STR, but only as an open card.
- Stops differ for the shared ideas. MU: $710.80 existing (1.5×ATR) vs 681 skills (2×ATR). IAG: 448.5p existing vs 419p skills (8% floor).

**(iii) Surfaced here but not in the existing briefing**
- **The equity-pension book (19 positions) is not reviewed at all in the existing briefing.** That includes four technical exit triggers (GAW, MSTR, NGLOY, NOW).
- No position has a recorded thesis (37/37). No stops or targets are stored in Turso `trades`. The existing briefing's stops and floors (ADBE $230.20, LULU $96, SFM $60.85, ERO $31.50, EDEN €25.77, PRX €33.03, KLR 2,900p) live outside Fred's trades table.
- Valuation context on the sells: ADBE (+70.8% high), LULU (+54.0% high) and SFM (+37.4% high) all trade below the Fred DCF. This is weak evidence per the backtest, but it is a counterweight the existing briefing does not mention.
- Catalyst calendar: ADBE and PEP 10-K estimated ~2027-01-14.
- Data issues: GLNCY entry price, NOW possible split mismatch, ACN EU missing MA200, STR vol-ratio spike.

**(iv) In the existing briefing but not producible from Fred packs**
- EUR P&L, total value, cash (€1,895), FX, position weights and sector/currency split.
- Option marks and strikes (NBIS $90 put last trade $20.00; PLTR put $1.28), plus CGT and commission math.
- Free-ride arithmetic and the 1% minimum-trade rule.
- MACD direction, and the ORCL put's 12-18 expiry. The skills version wrongly treated the ORCL option as live, because Turso still lists it as open.
- Prices differ for some names. The existing briefing uses a direct Yahoo fetch; the packs use the Turso 12-21 bar. PRX close: €33.53 in the existing briefing vs €32.63 in the pack, where €33.53 is the pack's MA50. EDEN is €25.19 vs €25.06. The PRX "exit withdrawn" call depends on that difference and should be checked.
- No live news in either version.

One day of output is not enough to say which version is better.
