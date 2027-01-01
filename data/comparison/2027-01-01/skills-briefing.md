# Skills Briefing — 2027-01-01

Experimental twin of the portfolio-management briefing. Data source: Fred context packs (Turso) only. Recommendations only; nothing written to Turso, no trades placed. Run late: scheduled 08:15, ran ~17:45 CET, after Turso reads came back.

## STALE DATA WARNING

- **Newest SPY bar in Turso: 2026-12-21** (11 days old; the limit is 4). US prices and technicals in this report are as of **2026-12-21**; UK/EU as of **2026-12-22**.
- **refresh-technicals last succeeded 2026-12-22 06:21 UTC** (~10 days ago; the limit is 36 hours). Every close, MA20/50/200, RSI14, ATR14 and technical rating below is at least 10 days old. It misses the last trading week of 2026 (Turso reads were blocked 12-23 to 12-31).
- filings-refresh succeeded 2027-01-01 16:29 UTC, so valuations and catalysts are current. But each valuation discount was computed against the **stale** close.
- Fundamentals carry mixed as-of dates (2026-12-22 or 2027-01-01, as stated in each pack).

## SNAPSHOT

- Open equity position rows: **37** (equity-pension 19, trading-portfolio 18). There are 36 unique tickers because IQV is held in both books.
- Option positions: **3**, all short, in trading-portfolio: NBIS (underlying 99.37 USD, 2026-12-21), ORCL (120.98), PLTR (207.04). The trades table has no strike, expiry or premium for them, so those figures are not in Fred data.
- **Positions with a recorded thesis: 0 of 37. Positions with NO THESIS RECORDED: 37 of 37.** The only theses in Turso belong to the shadow books (buffett/ackman/burry-shadow) and recommended-trades, not the real portfolios.
- **Stops or targets recorded: 0 of 37.** So "price vs stop" cannot be tested for any holding.
- Actions (rules below): **HOLD 9 · WATCH 22 · TRIM 4 · EXIT 2.**

Action rules used, from the pack exit triggers:
- No stops exist. So "below MA200 with weakening momentum" (RSI14 < 40 or a Sell rating) is the main trigger.
- In the **trading portfolio** a met trigger means EXIT, or TRIM where a high-confidence valuation discount argues against a full exit.
- In the **buy-and-hold pension** a met trigger is flagged as WATCH with "trigger met". The pension mandate has no stops, and valuation is weak context per the backtest.
- "Valuation far above fair value" means a discount of -50% or worse at medium or high confidence.

## POSITION REVIEW

Prices are as of 2026-12-21 (US) and 2026-12-22 (UK/EU). Discount = (FV - price)/FV. A negative number means the price is above fair value. Every thesis status is **NO THESIS RECORDED**. The column shows what the data would say about an implied "own it" thesis.

### Trading portfolio

| Ticker | Thesis | Close vs MA50 / MA200 | RSI14 | Valuation (DCF; SBC-adj) | Next catalyst (est.) | Action |
|---|---|---|---|---|---|---|
| ACN (EU) | NONE — cannot tell | 207.80 EUR < MA50 218.55; MA200 n/a | 44.5 | not in Fred data | not in Fred data | WATCH: no MA200, and entry 141.10 vs close 207.80 EUR looks like a currency/line mismatch (see caveats) |
| ADBE | NONE — weakening | 202.61 < 232.70 / < 241.49 | 36.0 (Sell) | +70.8% high; +62.5% high | 10-K ~2027-01-14 | WATCH: exit trigger met (below MA200, RSI 36), but a high-confidence discount and MF#14 pull the other way. Decide after the ~01-14 report. -19% vs entry 249.85 |
| BIRK | NONE — broken on price | 26.92 < 33.06 / < 37.04 | 36.8 (Sell) | not in Fred data | 20-F ~2027-12-18 | **EXIT**: below MA200 with RSI 36.8 and a Sell rating, no valuation to offset it. -16% vs entry 32.07 |
| EDEN (EU) | NONE — intact | 25.39 < 25.43 / > 24.10 | 54.7 | not in Fred data | AR ~2027-04-30 | HOLD |
| ERO | NONE — broken on price | 20.10 < 26.87 / < 29.26 | 36.3 (Sell) | not in Fred data | 40-F ~2027-03-08 | **EXIT**: below MA200 with RSI 36.3 and a Sell rating. -42% vs entry 34.81. The MF pass (rank 31) is the only counterpoint |
| FLUT | NONE — weakening | 71.74 < 75.20 / < 94.22 | 50.2 | +42.9% medium | 10-K ~2027-03-03 | WATCH: below MA200 but momentum neutral. 1 share, -22% vs entry 92.10 |
| GSK (UK) | NONE — cannot tell | 1,900 < 1,901 / < 1,925 GBX | 46.5 (Sell) | +2.6% medium; +1.2% low | AR ~2027-04-30 | WATCH: just under MA200 with a Sell rating. RSI not weak. -2% vs entry |
| IQV | NONE — intact on price | 272.00 > 264.20 / > 220.80 | 61.3 | **-177.2% high; -203.3% medium** | 10-K ~2027-02-14 | **TRIM**: valuation far above fair value at high confidence. +66% vs entry 163.99 |
| KLR (UK) | NONE — intact | 2,868 < 2,978 / > 2,776 GBX | 46.4 | -21.5% medium | AR ~2027-04-30 | HOLD (MF pass, rank 62). +19% vs entry |
| LULU | NONE — weakening | 89.94 < 101.91 / < 120.05 | 35.3 (Sell) | +54.0% high; +51.2% high | 10-Q ~2027-03-05 | **TRIM**: exit trigger met. A high-confidence discount and MF pass argue against a full exit. -20% vs entry 112.84 |
| ORCL (short) | NONE — cannot tell | 120.98 > 117.96 / < 147.83 | 59.7 | not in Fred data | 10-Q ~2027-03-20 | WATCH: the short is +22% in profit (entry 154.55), but the price has bounced off MA20 106.62 and is back above MA50. Burry also short |
| PRX (EU) | NONE — weakening | 33.86 > 33.46 / < 37.46 | 59.5 | not in Fred data | AR ~2027-07-29 | WATCH: below MA200 but momentum improving. -18% vs entry 41.165 |
| QXO-PB | NONE — weakening | 32.95 < 35.38 / < 43.40 (12-22) | 43.0 (Sell) | not in Fred data | 10-K ~2027-03-03 | WATCH: preferred share, below all MAs with a Sell rating. -14% vs entry 38.30 |
| REL (UK) | NONE — intact on price | 3,327 > 3,066 / > 2,667 GBX | 67.6 | **-55.1% medium**; -63.9% low | AR ~2027-04-30 | **TRIM**: valuation far above fair value at medium confidence, RSI near 70. +29% vs entry |
| SAP (EU) | NONE — intact | 187.48 < 198.64 / > 168.81 EUR | 46.4 | -3.3% medium; -42.8% low | AR ~2027-04-30 | HOLD |
| SFM | NONE — broken on price | 47.91 < 54.09 / < 72.59 | 39.2 | +37.4% high; +32.9% medium | 10-K ~2027-02-18 | **TRIM**: exit trigger met (below MA200, RSI 39.2). The discount and MF pass argue against a full exit. -40% vs entry 80.16 |
| WKL (EU) | NONE — intact on price | 97.42 > 88.77 / > 70.20 EUR | 70.4 | -39.6% medium; -47.8% low | AR ~2027-04-30 | WATCH: RSI 70 overbought and 40% above DCF (medium). Not yet at the -50% line |
| ZOE (EU) | NONE — intact | 77.68 > 73.55 / > 73.35 EUR | 58.5 | -23.9% medium | AR ~2027-04-30 | HOLD |

### Equity pension (buy-and-hold)

| Ticker | Thesis | Close vs MA50 / MA200 | RSI14 | Valuation (DCF; SBC-adj) | Next catalyst (est.) | Action |
|---|---|---|---|---|---|---|
| AMZN | NONE — intact | 269.62 > 256.74 / > 249.99 | 60.7 (Buy) | -1,628% low (ignore) | 10-K ~2027-02-03 | HOLD |
| ASML | NONE — weakening | 1,408.56 < 1,459.35 / < 1,588.53 | 53.1 | not in Fred data | 20-F ~2027-02-15 | WATCH: below MA200, momentum neutral |
| AVGO | NONE — intact | 399.79 > 334.94 / > 367.20 | 69.5 (Buy) | -5.7% high; -1,367% low | 10-Q ~2027-03-11 | HOLD |
| BRK-B | NONE — intact | 577.74 > 562.68 / > 510.04 | 57.9 (Buy) | not in Fred data | 10-K ~2027-02-26 | HOLD |
| CEG | NONE — intact | 280.73 > 258.23 / > 272.25 | 62.8 (Buy) | not in Fred data | 10-K ~2027-02-23 | HOLD (entry 482.84 looks inconsistent, see caveats) |
| CHIP (EU) | NONE — weakening | 90.49 < 96.47 / < 103.06 EUR | 50.0 | not in Fred data | not in Fred data | WATCH: below MA200. -20% vs entry 112.60 |
| CRWD | NONE — intact | 256.12 > 239.05 / > 190.00 | 57.6 (Buy) | -9.0% high | 10-K ~2027-03-09 | HOLD |
| GAW (UK) | NONE — weakening | 14,790 < 16,056 / < 18,261 GBX | 37.5 (Sell) | -23.0% medium | AR ~2027-09-28 | WATCH (trigger met): below MA200 with RSI 37.5 and a Sell rating |
| GLNCY | NONE — cannot tell | 12.19 < 13.20 / < 14.28 | 46.1 | not in Fred data | not in Fred data | WATCH: below MA200. Entry 1.26 vs close 12.19 is a price-unit problem |
| GOOGL | NONE — weakening | 290.16 < 296.08 / < 333.70 | 54.2 | -43.7% high; -87.9% medium | 10-K ~2027-02-04 | WATCH: below MA200 AND far above the SBC-adj DCF (medium) |
| IBM | NONE — intact on price | 281.44 > 250.59 / > 242.92 | 65.0 (Buy) | -37.6% high; **-88.5% high** | 10-K ~2027-02-24 | WATCH (valuation): SBC-adj DCF far below price at high confidence |
| IQV | NONE — intact on price | 272.00 > 264.20 / > 220.80 | 61.3 | **-177.2% high** | 10-K ~2027-02-14 | WATCH (valuation): same name is a TRIM in the trading book |
| MSFT | NONE — weakening | 458.76 < 499.73 / > 448.21 | 46.1 | -42.4% high; **-105.1% high** | **10-Q ~2027-01-28** | WATCH: close is 2% above MA200, and far above the SBC-adj DCF at high confidence |
| MSTR | NONE — broken on price | 57.98 < 105.04 / < 125.44 | 30.6 | not in Fred data | 10-K ~2027-02-15 | WATCH (trigger met): below MA200 and RSI 30.6. Still above entry 20.45 |
| NGLOY | NONE — weakening | 20.92 < 23.91 / < 24.93 | 37.9 (Sell) | not in Fred data | not in Fred data | WATCH (trigger met): below MA200 with RSI 37.9 and a Sell rating. -33% vs entry 31.40 |
| NOW | NONE — cannot tell | 78.59 < 106.73 / < 110.93 | 32.4 (Sell) | +55.9% high | **10-K ~2027-01-28** | WATCH (trigger met): below MA200 with RSI 32.4, but a +55.9% high-confidence discount. Entry 180.37 vs 78.59 is probably a stock-split mismatch, not a loss |
| PEP | NONE — cannot tell | 136.83 < 136.93 / < 139.69 | 48.0 (Sell) | -14.0% high; -20.2% high | **10-K ~2027-01-14** | WATCH: just under MA200, report due |
| TER | NONE — weakening | 244.31 < 263.66 / < 340.74 | 50.7 | -707.8% low (ignore) | 10-K ~2027-02-18 | WATCH: 28% below MA200 |
| WDAY | NONE — weakening | 165.43 < 185.00 / > 159.16 | 39.3 (Sell) | +38.1% high | 10-K ~2027-03-06 | WATCH: 4% above MA200 with RSI 39 and a Sell rating. The valuation discount is high-confidence |

## CATALYSTS NEXT 30 DAYS (to 2027-01-31)

Dates are estimates from the filing calendar (period end + typical lag), not confirmed report dates.

| Est. date | Ticker | Book | Event |
|---|---|---|---|
| ~2027-01-14 | ADBE | trading | 10-K, FY ending 2026-11-28 |
| ~2027-01-14 | PEP | pension | 10-K, FY ending 2026-12-05 |
| ~2027-01-28 | MSFT | pension | 10-Q, quarter ending 2026-12-30 |
| ~2027-01-28 | NOW | pension | 10-K, FY ending 2026-12-30 |

- Just outside the window: AMZN 10-K ~02-03 and GOOGL 10-K ~02-04.
- No held name has an estimated filing in the next 7 days (to 2027-01-08).
- Option underlyings: PLTR 10-K ~02-19, ORCL 10-Q ~03-20, NBIS 20-F ~04-27. None fall inside 30 days.

## THESIS GAPS

- **All 37 real equity positions and all 3 option positions have no recorded thesis, stop or target in Turso.** This is the headline finding. Without a falsifiable thesis, neither "INTACT" nor "BROKEN" can be tested. Every status above is only a price and valuation read.
- Names where a thesis matters most right now, because a trigger is met or a report is due: BIRK, ERO, LULU, SFM, ADBE (report ~01-14), NOW (report ~01-28), MSFT (report ~01-28), PEP (report ~01-14), GAW, NGLOY, MSTR.
- Suggested minimum per position: one falsifiable line (metric + level + date), a stop, and a review date.

## NEW IDEAS (screen result, not a recommendation)

Screen: medium or high valuation confidence, passes MF thresholds, sorted by signal count and then MF rank. 34 rows.
- Dropped for a Sell rating: DECK, CF, NEM, BMY, EXPE, TRN.
- Already held: ADBE, LULU, SFM, GSK, KLR.
- None of the four survivors has a report due within 7 days.
- Stop = 2 x ATR14 below the last close, held to the 8-15% band. Closes are 2026-12-21 (US) and 2026-12-22 (UK), so refresh before acting.

1. **MU (US)**: close 800.00; P/E 6.1; ROIC 142.2%; MF rank 3; DCF +63.5% medium; SBC-adj +56.3% medium. Rating Hold; below MA200 804.42.
   - Thesis: MU closes above MA200 (804.42) and stays above 800 by 2027-03-24, the est. next 10-Q, with the SBC-adj DCF still at a discount above 30%.
   - Thesis killer: memory-cycle peak. Revenue growth of 333% and EPS growth of 952% are peak-cycle numbers, so trailing P/E flatters.
   - Stop 681.04 (-14.9%).
   - Caveat: the screen's "investor:burry" corroboration is a Burry **SHORT** (disclosed 2026-07-24), wrongly counted as bullish. Real signal count is 2, not 3.
2. **VLO (US)**: close 360.98; P/E 8.7; EY 16.8%; MF rank 8; DCF +1.7% high, so roughly fairly valued. Rating Hold; above MA200 310.63 but below MA50 371.76.
   - Thesis: refining margins hold and VLO reclaims MA50 (371.76) before the ~2027-02-22 10-K.
   - Thesis killer: margin normalisation from the Q3 2026 $39.24/bbl refining margin (llm-research signal, 2026-11-12).
   - Stop 332.10 (8% floor; 2 x ATR = 6.5%).
3. **EOG (US)**: close 143.57; P/E 9.7; ROIC 22.8%; MF rank 47; DCF +63.3% high; SBC-adj +61.0% medium. Rating Hold; above MA200 141.28, below MA50 151.32.
   - Thesis: EOG holds MA200 (141.28) and reclaims MA50 (151.32) by the ~2027-02-23 10-K.
   - Thesis killer: an oil-price fall pushing it below MA200.
   - Stop 132.08 (8% floor; 2 x ATR = 4.8%).
4. **IAG (UK)**: close 456.00 GBX; P/E 8.3; ROIC 25.9%; MF rank 32; DCF +60.9% medium. Rating Hold; above MA50 438.91 and MA200 422.87.
   - Thesis: IAG stays above MA200 (422.87 GBX) through the ~2027-04-30 annual report.
   - Thesis killer: a fuel-cost spike or demand shock. Airline earnings are cyclical.
   - Stop 419.52 GBX (8% floor; 2 x ATR = 3.6%).
   - Note: already in the recommended-trades paper book since 2026-11-08 @ 433.70.

Only four ideas passed the filters. No fifth was added to reach the cap.

## SELLS AND TRIMS

- **EXIT (trading): BIRK, ERO.** Both are below MA200 with RSI under 37 and a Sell rating, and neither has a valuation to offset it. ERO is -42% and BIRK -16% vs entry.
- **TRIM (trading): LULU, SFM.** The exit trigger is met, but high-confidence DCF discounts (+54.0%, +37.4%) argue for a partial exit, not a full one.
- **TRIM (trading): IQV, REL.** Price is far above fair value: IQV -177.2% (high), REL -55.1% (medium). Both are in profit (+66%, +29%).
- **ADBE: no action until the ~01-14 10-K.** The trigger is met, but the discount is +70.8% (high).
- **Pension: no sells.** GAW, NGLOY, MSTR and NOW meet the technical trigger. IQV, IBM, MSFT and GOOGL are far above SBC-adj fair value at medium or high confidence. All are flagged WATCH under the buy-and-hold mandate. The backtest says valuation alone is not a sell signal.
- **No action warranted** for AMZN, AVGO, BRK-B, CEG, CRWD, EDEN, KLR, SAP, ZOE.
- All of the above rest on closes that are 10+ days old. Re-check live prices before acting.

## DATA CAVEATS

- **Stale prices**: SPY 2026-12-21; refresh-technicals last ran 2026-12-22. The whole POSITION REVIEW reflects pre-Christmas closes.
- **Entry-price anomalies** (stated P&L may be wrong):
  - GLNCY: entry 1.26 vs close 12.19. Likely a per-share vs ADR mismatch.
  - NOW: entry 180.37 vs 78.59. Likely a split not applied.
  - ACN (EU, CSA.DE): entry 141.10 vs 207.80 EUR. Likely a currency or line mismatch.
  - CEG (entry 482.84) and ASML (entry 1,987.87) look inconsistent with recent price history. Not verifiable from Fred data.
- **Known screener bug**: investor short positions count as bullish corroboration (MU). Recommended-trades sync bugs are documented.
- **Low-confidence DCFs ignored**: AMZN, TER, PLTR, AVGO SBC-adj. Per the pack caveats, they are treated as indicative only.
- **UK/EU valuations** come from Yahoo statements converted at today's FX. The SBC-adj DCF is a lower bound there.
- **No Fred valuation** for ASML, BRK-B, CEG, GLNCY, NGLOY, MSTR, BIRK, ERO, ORCL, QXO-PB, CHIP, ACN, EDEN, PRX, NBIS.
- **Missing pack data**: no fundamentals or sector for CHIP, ACN or ZOE, and no catalyst dates for CHIP, ACN, GLNCY or NGLOY.
- **Options**: strike, expiry and premium for the NBIS, ORCL and PLTR shorts are not in the trades table.
- **Backtest reminder**: valuation discounts ranked forward returns only weakly (rank corr. +0.02 to +0.08). Valuation is context here, never a standalone trigger.

## WHERE THIS DIFFERS FROM THE EXISTING BRIEFING

The existing briefing is dated 2026-12-31 and was written at 17:33 CET on 01-01, so it is fresh. It covers the **trading portfolio only** and uses direct Yahoo closes from 12-31. This report uses Turso closes from 12-21/12-22. Some disagreements below come from that 9-day price gap, not from method.

**(i) Actions both recommend**
- **ERO: exit.** Existing: full exit on the broken $31.50 stop. Here: EXIT on below-MA200 with weak momentum.
- **REL: reduce.** Existing: free-ride sale of 31 of 40 shares (RSI 66.1). Here: TRIM on valuation (-55.1% medium) with RSI 67.6. Different reasons, same direction.
- **SFM: sell.** Existing: full exit on the broken $60.85 stop. Here: TRIM. Both say reduce; the existing one goes further.
- **BIRK: at or near exit.** Existing: Watch, exit on a close below ~$25.3 (1.1% away at $25.58). Here: EXIT. The trigger is effectively met in both.
- **ORCL short: manage actively.** Existing: cover, or tighten the stop to ~$119.7. Here: WATCH.
- **FLUT, PRX, KLR, SAP, ZOE: no action** in both.

**(ii) Actions only one recommends**
- Only the existing briefing:
  - **QXO-PB full exit** (new mechanical Exit at RSI 39.7 on 12-31). Here WATCH, because the 12-22 RSI was 43.0. This is a price-freshness gap.
  - **EDEN exit on the €25.77 floor.** The floor lives in the portfolio files, not Turso. Here HOLD.
  - **ADBE full exit on the broken $230.20 stop.** Here WATCH until the ~01-14 10-K, citing a +70.8% high-confidence DCF discount.
  - **NBIS put: lean close** (~+€1,414).
  - **WKL free-ride sale** (11 of 15). Here only WATCH (RSI 70.4, -39.6% medium).
  - **New buys REP, HPQ, CON.**
- Only this report:
  - **IQV TRIM.** Existing: Hold, already free-ridden. Here: DCF -177.2% high.
  - **LULU TRIM.** Existing: Watch. On 12-31 LULU was $98.66, above the existing $96 trigger; the 12-21 close here was 89.94.
  - **New-idea screen: MU, VLO, EOG, IAG.** No overlap with the existing REP/HPQ/CON.
  - The skills screen shows **REP (DCF -253.1%, medium)** and **CON (-227.7%, medium)** far above fair value. HPQ's SBC-adjusted DCF is -10.5% (medium). The existing briefing does not show this valuation context for its three buys.

**(iii) What the skills version surfaced that the existing one did not**
- **The equity pension, 19 positions**, is reviewed here. The existing briefing has no pension review.
  - Four pension names meet the technical exit trigger: GAW, NGLOY, MSTR, NOW.
  - Four sit far above SBC-adjusted fair value at medium or high confidence: IBM, MSFT, GOOGL, IQV.
- **No recorded thesis for any of the 37 positions.** The existing briefing carries stops and floors from the portfolio markdown but no falsifiable theses. Turso holds no stops or targets at all.
- **Catalyst calendar**: ADBE and PEP 10-Ks (~01-14), MSFT 10-Q and NOW 10-K (~01-28). The existing briefing recommends exiting ADBE about two weeks before its estimated report and does not mention the date.
- **Valuation context with confidence** for every holding, e.g. IQV -177% (high) and ADBE +70.8% (high).
- **Data anomalies**: entry-price mismatches for GLNCY, NOW, ACN (EU), CEG and ASML, and the MU short-counted-as-bullish screener bug.

**(iv) What the existing briefing has that this one cannot produce from Fred data**
- Fresher prices (12-31 Yahoo closes) and live FX.
- EUR P&L, portfolio value, cash (€1,895) and position weights.
- Stops and floors held in the portfolio files.
- Options marks and strikes (NBIS $90 put trading at ~$24), and the expired ORCL put that Turso still lists as open.
- Free-ride math, CGT and commission estimates, MACD state, and exact share counts with expected proceeds.
- No live news in either.

No winner on one day. The skills version is wider (pension, theses, catalysts, valuation) but on prices 9 days older. The existing version is sharper on execution detail but blind to the pension book and to valuation.
