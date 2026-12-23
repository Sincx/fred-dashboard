⚠ PIPELINE HEALTH WARNING ⚠
ERROR: check_pipeline_health.py failed on its first Turso query (libsql KeyError 'result'). Turso is blocking all reads after the 500M row-read cap was hit on 12-22, so task freshness, data_quality, MF ranks, the candidate screen and the trades/cash_ledger check could not be read tonight.
Figures below may be based on stale data — verify before acting on any recommendation.

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-23
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Wednesday 12-23, 23:40 CET (the Wednesday 23:30 slot). The last briefing was Tuesday night's 12-22 run.
**Turso is unreadable tonight**, because the monthly row-read cap was exceeded. Every Turso-backed step failed: the pipeline
health check, data quality, the portfolio view, the MF lookup, the candidate screen and the Pending Trade Idea recorder.
**Positions are assumed unchanged from 12-22.** I could not check Turso for new trades or cash entries. If you traded on
12-23, this briefing does not know about it.
**Prices: Wed 12-23 closes from a direct Yahoo fetch** for every holding, with RSI/MACD/SMA50/ATR recomputed. Yahoo is
missing the US 12-22 daily bar, so US TA runs on a series without that one day (a small effect). The US day moves below
compare with Tuesday's 12-22 Yahoo closes from last night's briefing.
FX: EUR/USD 1.0678 (was 1.0705) | GBP/EUR 1.1944 (was 1.1952).
A quiet up day: the long book rose ~€175 (LULU +4.1%, ACN +1.8%, PRX +1.7%, QXO-PB +1.4%, SAP +1.2%, GSK +1.1%; ZOE −0.7%,
ADBE −0.4%). NBIS rose +2.5% to $95.31. ORCL was −0.2% at $117.82.

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,219 (estimated: long equity €16,959 + options ~€2,193 + ORCL short unrealized +€172 + cash €1,895)
                    **+€173 vs Tuesday night's €21,046.** Long equity +€175. NBIS put +€13 (last trade $22.20).
                    PLTR put −€16. ORCL short +€2.
  Available Cap:    €1,895.31 cash (last confirmed 12-22; Turso not readable tonight)
  Best Performer:   IQV +66.1% (ACN +50.6%, SAP +38.8%, WKL +37.3%, REL +29.3%)
  Worst Performer:  ERO −42.1% (SFM −39.1%, FLUT −21.2%, ADBE −17.9%, PRX −16.3%)
  Largest Position: GSK and LULU (9.5% of long book each; REL 9.4%, WKL 8.6%, SAP 7.8%, ACN 7.5%)
  FX:               EUR/USD 1.0678 | GBP/EUR 1.1944

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +66.1%     │ 61.6    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +50.6%     │ 47.9    │ ↓     │ Watch    │ FR qualifies      │ —   │
  │ SAP      │ +38.8%     │ 49.2    │ ↓     │ Watch    │ +1.2% Wed         │ 371 │
  │ WKL      │ +37.3%     │ 70.8    │ ↑     │ Hold     │ FR, RSI > 70      │ 201 │
  │ REL      │ +29.3%     │ 68.6    │ ↑     │ Hold     │ FR, MACD bullish  │ 354 │
  │ ZOE      │ +22.0%     │ 56.8    │ ↑     │ Hold     │ —                 │ —   │
  │ KLR      │ +19.6%     │ 49.6    │ ↓     │ Watch    │ 8p < 2,900p line  │ 61  │
  │ GSK      │ −1.0%      │ 50.6    │ ↑     │ Watch    │ MACD bearish      │ 46  │
  │ EDEN     │ −4.3%      │ 54.8    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −12.8%     │ 44.6    │ ↓     │ Watch    │ +1.4% Wed         │ —   │
  │ BIRK     │ −14.2%     │ 39.6    │ ↓     │ EXIT     │ RSI 39.6          │ 237 │
  │ LULU     │ −15.4%     │ 45.9    │ ↓     │ Watch*   │ < $96 trigger     │ 49  │
  │ PRX      │ −16.3%     │ 62.4    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ ADBE     │ −17.9%     │ 38.8    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ FLUT     │ −21.2%     │ 51.8    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −39.1%     │ 43.4    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −42.1%     │ 36.7    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +23.8%     │ 56.1    │ ↑     │ Hold     │ trend up (bad)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  All rows use Wed 12-23 closes (direct Yahoo). **MF ranks are carried from 12-22**, because Turso could not be read tonight.
  Changes vs Tuesday night: **LULU Exit → Watch*** (+4.1% to $95.47, RSI 45.9, but still $0.53 under the $96 trigger).
  **REL Watch → Hold** (MACD crossed bullish). **EDEN Watch* → Hold*** (back above its SMA50, still under the floor).
  **GSK** closed back above its SMA50 (still Watch, MACD bearish). **ACN's free ride qualifies again** (sell 4 of 6).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK/LULU 9.5%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.0% | Healthcare (GSK, ZOE, IQV) 20.8% | Info services (REL, WKL) 18.0% |
                   Consumer (LULU, SFM, BIRK) 16.0% | Industrials (QXO-PB, KLR) 7.6% | Fintech EDEN 6.7% | Internet/SOTP PRX 6.1% |
                   Materials ERO 3.3% | iGaming FLUT 0.4%
  Currency split:  EUR 43.6% | USD 35.4% | GBp 20.9% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Wed 12-23 closes and tonight's FX
  (commission $5 ≈ €4.68). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover.** $117.82, still just above its $117.57 SMA50 with a bullish MACD (RSI 56.1). The short is
    +$184 (+€172, +23.8%). Covering nets ≈ +€131 after CGT (€36) and commission. If you keep it, the stop is ~$128.0
    (close + 1.5×ATR $6.79).
  LULU: **Full Exit, sell all 18, but it is now marginal.** The mechanical Exit cleared after a +4.1% day (RSI 45.9), but
    $95.47 is still under the $96 trigger. Expected proceeds: ~$1,718 (~€1,609). Realized ≈ −€298. No CGT. If it closes
    above $96, drop the exit and hold it as Watch with a stop near $88.9 (close − 1.5×ATR).
  BIRK: **Full Exit**, sell all 25 (RSI 39.6, below SMA50, MACD bearish). Expected proceeds: ~$688 (~€645).
    Realized ≈ −€111. No CGT.
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($205.06). Expected proceeds: ~$1,025 (~€960).
    Realized ≈ −€214. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($48.84). Expected proceeds: ~$488 (~€457). Realized ≈ −€298. No CGT.
  ERO: **Full Exit**, $20.16 is under the $31.50 stop. Expected proceeds: ~$605 (~€566). Realized ≈ −€416. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€25.40). It is mechanically Hold now (just above its SMA50), so a close back
    above €25.77 would withdraw this. Expected proceeds: ~€1,143. Realized ≈ −€56.
  The six full exits total ~€5,380 gross (32% of the long book), for about −€1,393 realized. With the ORCL put's −€982,
    the carry-forward loss covers the gains from the free rides, the NBIS put or the ORCL cover.
  PRX: Hold. €34.44, above the €33.03 line and its SMA50.
  SAP: Hold all 7 with a stop at ~€182.5 (close − 1.5×ATR €4.82).
  ACN: Hold. See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€68, so a $5 commission would be ~7%.
  KLR: **Optional.** 2,892p is 8p under the 2,900p sell-all-10 line. All 10 shares are free-ridden, and at ~€345 the
    commission is ~1.4%, above the 1% minimum-trade rule. Sell only if it breaks lower (stop ~2,764p).

  NBIS put: NBIS bounced +2.5% to $95.31, $5.31 out of the money on the $90 strike. The contract last traded at $22.20
    (only 2 contracts; ~€2,079, 4.3× the €479 cost). Closing at ~$22 nets ≈ +€1,259 after CGT (~€336) and commission.
    One contract, all or nothing. **Lean close** with a limit near the last trade, and check the real bid first, because
    tonight's print is thin.
  PLTR put: **Write-off, hold.** Last trade $1.22 (~€114, 16% of the €715 cost), 86 days left, PLTR $207.83 (RSI 69.2).
    Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. EDEN is closest (above SMA50, MACD
  bullish) but its RSI is 54.8, and it sits under its own exit floor.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen could not run tonight, so these are **carried from the 12-22 screen and re-priced live from Yahoo**.
  Nothing new was screened.
  HPQ:  Enter at ~$32.02, 33 shares ≈ €990 — Turso 5/5 on 12-22, MF#37
        Stop: $29.99 | Size: €1,000
  REP:  Enter at ~€28.08, 35 shares ≈ €983 — Turso 5/5 on 12-22, MF#50
        Stop: €26.85 | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 69.6 is extended, last €78.72) — Turso 5/5 on 12-22, MF#117
        Stop: €72.68 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€5,380. **The Pending Trade Idea recorder
  failed (Turso)**, but all three already have live cards from 12-22 or earlier, so it would have skipped them anyway.

INVESTMENT OPPORTUNITIES
  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$32.02 | Stop: $29.99 (1.5×ATR $1.36) | Size: €1,000 (33 sh) | RSI: 60.4 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Tech is 21.0% and would fall to ~16% if the ADBE exit goes through. +3.0% to $32.02, 6.3% above its $30.11
  SMA50. A low-multiple cash-return name, not an AI bet. Adds USD.

  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€28.08 | Stop: €26.85 (1.5×ATR €0.82) | Size: €1,000 (35 sh) | RSI: 51.3 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy at 51 (fundamentals as of 12-22).
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). Flat Wednesday, above its
  €27.75 SMA20 but under its €28.71 SMA50. For confirmation, wait for a close above €28.71. Oil-price risk.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.72) | Stop: €72.68 (1.5×ATR €1.54) | Size: €750 | RSI: 69.6 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Auto parts/tyres in EUR. +1.5% to €78.72, 9.9% above its €71.62 SMA50 with RSI 69.6, so it is more
  extended than last night. Watch only; enter near the €74.32 SMA20 / ~€75.

  Not re-checked tonight: MU and IAG (dropped off the 12-22 screen), and MONY (4/5, RSI now 71.2). EQNR is still below its
  SMA50.

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.62 → ~€1,074 proceeds covers cost basis (€1,066)
  Free position: 4 shares at zero effective cost | Current value: ~€390
  Status: **Execute now.** RSI 70.8 is overbought (no formal Trim signal, because the weight is 8.6%). Nets ~€1,008 after
    CGT (~€61) and commission.

  REL: Sell 31 of 40 shares at 3,342p → ~£1,036 (~€1,237) proceeds covers cost basis (~£1,034 / €1,235)
  Free position: 9 shares at zero effective cost | Current value: ~€359
  Status: **Lean execute.** RSI 68.6 is above 65 (+29.3%), and the MACD has now crossed bullish. The rise to 3,342p means
    31 shares now cover the cost instead of 32. Nets ~€1,174 after CGT (~€59) and commission.

  ACN: Sell 4 of 6 shares at €212.50 → ~€850 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€425
  Status: **Monitor.** This qualifies again (+50.6%, 2 free shares), but RSI 47.9 is below its SMA50 with a bearish MACD.
    Hold the thesis and execute at the next RSI extension. It lapses again below ~€211.7, where 5 shares would be needed.

  IQV: ✅ Already free-ridden (3 shares, ~€765).
  KLR: ✅ Already free-ridden (10 shares, ~€345).
  SAP (sell 6 of 7) leaves only 1 free share. ZOE is +22.0% (under the 25% line). GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso is fully unreadable** until the plan is upgraded or the monthly read counter resets. Until then, every
    Turso-backed check in this briefing is blind: new trades, cash, data quality, MF ranks and fresh candidate screens.
  - The bearish overlay (2 puts + ORCL short) is ~€2,365, 11% of net value, and most of it is the NBIS put. The NBIS put's
    last print was only 2 contracts, so the real bid may be well below $22.
  - Six standing full-exit signals (~€5,380, 32% of the long book) remain unexecuted, and no stop orders are in place on
    any position. LULU and EDEN are both close to clearing their triggers.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).
  - Holiday trading: 12-24 sessions are short and 12-25/26 are closed in most markets, so liquidity is thin for any exits.

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near $22 (≈ +€1,259 net).
  2. WKL: take the free ride, sell 11 of 15 (≈ €1,008 net). REL: lean take it too, sell 31 of 40 (≈ €1,174 net).
  3. ORCL short: cover all 5 (≈ +€131 net), or set a stop at ~$128.0.
  4. BIRK: sell all. LULU: sell all unless it closes above $96.
  5. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,126 together, ≈ −€984).
  6. New ideas (carried from 12-22): HPQ €1,000 at ~$32.02; REP €1,000 at ~€28.08 (better after a close above €28.71);
     CON €750 only on a dip to ~€75.
  7. Restore Turso reads (plan upgrade or monthly reset), then close the expired ORCL $120 put from the IBKR statement.
════════════════════════════════════════════════════════
