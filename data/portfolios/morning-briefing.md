⚠ PIPELINE HEALTH WARNING ⚠
ERROR: check_pipeline_health.py failed on its first Turso query (libsql KeyError 'result'). Turso has blocked all reads since the 500M row-read cap was hit on 12-22 (seventh briefing night running: 12-23, 12-24, 12-27, 12-28, 12-29, 12-30). trading_portfolio_turso_view.py failed the same way, so task freshness, data_quality, MF ranks, the candidate screen, the Pending Trade Ideas recorder and the trades/cash_ledger check could not run tonight.
Figures below may be based on stale data — verify before acting on any recommendation.

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-30
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Wednesday 12-30, ~23:40 CET (the Wednesday 23:30 slot). Prices come from a direct Yahoo fetch (Turso is
unreadable). **Every holding has a Wed 12-30 close.** Turso is still unreadable, so I could not check for new trades or
cash entries. Positions are assumed unchanged from 12-22.
FX: EUR/USD 1.0603 (was 1.0629) | GBP/EUR 1.1981 (was 1.1977).

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,432 (estimated: long equity €17,053 + options ~€2,290 + ORCL short unrealized +€194 + cash €1,895)
                    **+€144 vs Tuesday night's €21,288** (NBIS put +€137, ORCL short +€9, PLTR put +€4, long equity −€6).
  Available Cap:    €1,895.31 cash (last confirmed 12-22; Turso not readable tonight)
  Best Performer:   IQV +67.2% (ACN +54.4%, SAP +43.0%, WKL +37.9%, REL +30.8%, ZOE +22.9%)
  Worst Performer:  ERO −44.7% (SFM −39.5%, FLUT −22.7%, ADBE −19.2%, BIRK −18.7%, PRX −17.1%)
  Largest Position: LULU (9.7% of long book; GSK 9.5%, REL 9.5%, WKL 8.6%, SAP 8.0%, ACN 7.7%)
  FX:               EUR/USD 1.0603 | GBP/EUR 1.1981

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +67.2%     │ 60.5    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +54.4%     │ 52.0    │ ↓     │ Watch    │ FR qualifies      │ —   │
  │ SAP      │ +43.0%     │ 56.3    │ ↓     │ Watch    │ FR qualifies      │ 371 │
  │ WKL      │ +37.9%     │ 69.0    │ ↑     │ Hold     │ FR, RSI > 65      │ 201 │
  │ REL      │ +30.8%     │ 70.8    │ ↑     │ Hold     │ FR, RSI > 70      │ 354 │
  │ ZOE      │ +22.9%     │ 56.5    │ ↑     │ Hold     │ FR lapsed (<25%)  │ —   │
  │ KLR      │ +22.3%     │ 54.7    │ ↓     │ Watch    │ free-ridden       │ 61  │
  │ GSK      │ −0.9%      │ 50.6    │ ↑     │ Watch    │ MACD bearish      │ 46  │
  │ EDEN     │ −3.8%      │ 56.0    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ LULU     │ −13.3%     │ 50.4    │ ↓     │ Watch    │ +0.1%, > $96      │ 49  │
  │ QXO-PB   │ −15.3%     │ 41.6    │ ↓     │ Watch    │ MACD bearish      │ —   │
  │ PRX      │ −17.1%     │ 58.2    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ BIRK     │ −18.7%     │ 36.1    │ ↓     │ Watch    │ −1.6%, stop $25.3 │ 237 │
  │ ADBE     │ −19.2%     │ 37.7    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ FLUT     │ −22.7%     │ 47.7    │ ↓     │ Watch    │ 1 share, −4.3%    │ —   │
  │ SFM      │ −39.5%     │ 42.9    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −44.7%     │ 32.8    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +26.6%     │ 50.1    │ ↓     │ Watch    │ < SMA50 (good)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  **MF ranks are carried from 12-22** (Turso unreadable).
  Changes vs Tuesday night: **REL's RSI crossed 70 (70.8)**, the first overbought reading, though there is no formal Trim
  signal because its weight is 9.5%. **NBIS fell 3.2% to $88.20, so the $90 put is now $1.80 in the money** (last trade
  $23.20). **BIRK −1.6% to $26.08**, now only $0.78 above the ~$25.3 stop. ORCL fell another 1.6% to $113.42, further below
  its SMA50. FLUT −4.3% (1 share). ACN +1.7% and SAP +1.2%. No mechanical Exit or Trim signals (ADBE, ERO and BIRK all
  have RSI < 40 and sit below their SMA50s, but their MACDs are still bullish).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 9.7%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.3% | Healthcare (GSK, ZOE, IQV) 20.8% | Info services (REL, WKL) 18.1% |
                   Consumer (LULU, SFM, BIRK) 16.0% | Industrials (QXO-PB, KLR) 7.4% | Fintech EDEN 6.7% | Internet/SOTP PRX 6.0% |
                   Materials ERO 3.2% | iGaming FLUT 0.4%
  Currency split:  EUR 43.8% | USD 35.1% | GBp 21.0% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Wed 12-30 closes and tonight's FX
  (commission $5 ≈ €4.72). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover, or hold with a stop.** $113.42 (−1.6%), $2.51 below its $115.93 SMA50 (RSI 50.1, MACD
    still bullish). The short is +$206 (+€194, +26.6%). Covering nets ≈ +€149 after CGT and commission. If you keep it,
    tighten the stop to ~$122.0 (close + 1.5×ATR $5.72).
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($201.79, −1.6%, RSI 37.7). Expected proceeds: ~$1,009
    (~€952). Realized ≈ −€231. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($48.52, +0.3%). Expected proceeds: ~$485 (~€458). Realized ≈ −€303. No CGT.
  ERO: **Full Exit**, $19.23 is under the $31.50 stop (RSI 32.8). Expected proceeds: ~$577 (~€544). Realized ≈ −€445.
  EDEN: **Full Exit on the €25.77 floor** (€25.53, −0.4%). It is mechanically Hold (above its SMA50, MACD bullish), so a
    close above €25.77 would withdraw this. Expected proceeds: ~€1,149. Realized ≈ −€50.
  The four exits total ~€3,103 gross (18% of the long book), for about −€1,029 realized.
  BIRK: Watch. $26.08 (−1.6%), RSI 36.1, MACD still bullish. **A close below ~$25.3 (3% away) is the exit trigger.**
  LULU: Watch. $97.86 (+0.1%), still above the $96 trigger but under its $101.93 SMA50. Stop ~$93.2.
  PRX: Hold. €34.04 (flat), above the €33.03 line and its SMA50.
  SAP: Hold all 7. €195.50 (+1.2%), stop ~€189.3. See Free Ride below.
  ACN: Hold. €217.90 (+1.7%). See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€67, so a $5 commission would be ~7%.
  KLR: No action. 2,936p (−0.4%), all 10 shares are free-ridden, and a sale (~€352) would break the 1% commission
    rule. Stop ~2,825p.

  NBIS put: NBIS $88.20 (−3.2%), now **$1.80 in the money** on the $90 strike. The contract last traded at $23.20
    (only 5 contracts; ~€2,188, 4.6× the €479 cost). Closing at ~$23.20 nets ≈ +€1,345 after CGT (~€358) and commission.
    One contract, all or nothing. **Lean close** with a limit near the mid, after checking the real bid (today's print
    is thin).
  PLTR put: **Write-off, hold.** Last trade $1.08 (~€102, 14% of the €715 cost), 79 days left, PLTR $212.92 (+2.1%,
    RSI 70.6). Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. GSK (above its SMA50, RSI 50.6)
  is the closest, but its MACD is bearish.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen could not run tonight, so these are **carried from the 12-22 screen and re-priced from Yahoo**.
  Nothing new was screened.
  REP:  Enter at ~€28.95, 34 shares ≈ €984 — Turso 5/5 on 12-22, MF#50; second close above its SMA50 (€28.63)
        Stop: €27.97 | Size: €1,000
  HPQ:  Enter on a dip to ~$31.5 (last $32.01, −2.1%, RSI 57.7; now within 1.6% of the level) — Turso 5/5 on 12-22, MF#37
        Stop: $29.75 (from $31.5) | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 68.6 is extended, last €78.90) — Turso 5/5 on 12-22, MF#117
        Stop: €73.00 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€3,103. **The Pending Trade Idea
  recorder could not run (Turso unreadable)**, but all three already have live cards from 12-22 or earlier, so it would
  have skipped them anyway.

INVESTMENT OPPORTUNITIES
  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€28.95 | Stop: €27.97 (1.5×ATR €0.65) | Size: €1,000 (34 sh) | RSI: 58.6 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy (fundamentals as of 12-22).
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). +0.8% today, a second
  close above the SMA50. Oil-price risk.

  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$31.5 dip (last $32.01) | Stop: $29.75 (1.5×ATR $1.17) | Size: €1,000 (~33 sh) | RSI: 57.7 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Tech is 21.3% and would fall to ~16% if the ADBE exit goes through. Adds USD.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.90) | Stop: €73.00 (1.5×ATR €1.33) | Size: €750 | RSI: 68.6 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Auto parts/tyres in EUR. 9.4% above its €72.15 SMA50 with RSI 68.6. Watch only; enter near ~€75.

FREE RIDE OPPORTUNITIES
  REL: Sell 31 of 40 shares at 3,383p → ~£1,049 (~€1,256) proceeds covers cost basis (~£1,034 / €1,239)
  Free position: 9 shares at zero effective cost | Current value: ~€365
  Status: **Execute — RSI 70.8 is now overbought** (no formal Trim signal, because the weight is 9.5%). Per the priority
    rule, the free-ride quantity is the right exit size. Nets ~€1,190 after CGT (~€62) and commission.

  WKL: Sell 11 of 15 shares at €97.76 → ~€1,075 proceeds covers cost basis (€1,063)
  Free position: 4 shares at zero effective cost | Current value: ~€391
  Status: **Lean execute.** RSI 69.0, just under 70. Nets ~€1,009 after CGT (~€62) and commission.

  ACN: Sell 4 of 6 shares at €217.90 → ~€872 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€436
  Status: **Monitor.** It qualifies (+54.4%), but RSI 52.0 is below its SMA50 with a bearish MACD. It lapses below ~€211.65.

  SAP: Sell 5 of 7 shares at €195.50 → ~€978 proceeds covers cost basis (€957)
  Free position: 2 shares at zero effective cost | Current value: ~€391
  Status: **Monitor.** It qualifies (+43.0%; lapses below €191.38). It is below its SMA50 and RSI is 56.3, so it is not a
    sell.

  ZOE: **Still does not qualify** (€77.70, P&L +22.9%, under 25%). It needs a close above ~€79.0.
  IQV: ✅ Already free-ridden (3 shares, ~€775).
  KLR: ✅ Already free-ridden (10 shares, ~€352).
  GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso has been fully unreadable since 12-22 (seven briefing nights).** The monthly row-read counter should reset
    on 01-01; until then every Turso-backed check here is blind: new trades, cash, data quality, MF ranks, fresh
    candidate screens and the trade-idea recorder. If you traded since 12-22, this briefing does not know.
  - The bearish overlay (2 puts + ORCL short) is ~€2,484, 12% of net value, and most of it is the NBIS put, now in the
    money. Today's print was only 5 contracts, so the real bid may differ a lot from $23.20.
  - BIRK is $0.78 (3%) above its ~$25.3 exit trigger, and could join the exit list.
  - Four standing full-exit signals (~€3,103, 18% of the long book) remain unexecuted, and no stop orders are in place.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).
  - Year-end: Thu 12-31 is a half day on LSE/Euronext (Xetra closed), and markets close 01-01. Liquidity is thin.

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near the mid (≈ +€1,345 net at $23.20).
  2. REL: take the free ride, sell 31 of 40 (≈ €1,190 net; RSI 70.8). WKL: take it too, sell 11 of 15 (≈ €1,009 net).
  3. ORCL short: cover all 5 (≈ +€149 net), or tighten the stop to ~$122.0.
  4. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,103 together, ≈ −€1,029).
  5. BIRK: exit on a close below ~$25.3.
  6. New ideas (carried from 12-22): REP €1,000 at ~€28.95; HPQ €1,000 on a dip to ~$31.5; CON €750 only on a dip
     to ~€75.
  7. After the 01-01 reset (or a plan upgrade), re-run the Turso checks, then close the expired ORCL $120 put from the
     IBKR statement.
════════════════════════════════════════════════════════
