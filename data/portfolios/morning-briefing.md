⚠ PIPELINE HEALTH WARNING ⚠
ERROR: check_pipeline_health.py failed on its first Turso query (libsql KeyError 'result'). Turso has blocked all reads since the 500M row-read cap was hit on 12-22 (fifth briefing night running: 12-23, 12-24, 12-27, 12-28). check_data_quality.py and trading_portfolio_turso_view.py failed the same way, so task freshness, data_quality, MF ranks, the candidate screen and the trades/cash_ledger check could not be read tonight.
Figures below may be based on stale data — verify before acting on any recommendation.

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-28
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Monday 12-28, ~23:40 CET (the Monday 23:30 slot). The first trading session since Thu 12-24.
Prices come from a direct Yahoo fetch (Turso is unreadable). US, Xetra and Euronext have **Mon 12-28 closes**.
**LSE was closed today** for the substitute Boxing Day holiday, so KLR, GSK and REL carry Thu 12-24 closes.
**Turso is still unreadable**, so I could not check for new trades or cash entries. Positions are assumed unchanged
from 12-22.
FX: EUR/USD 1.0673 (was 1.0696) | GBP/EUR 1.1967 (was 1.1949).

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,263 (estimated: long equity €17,102 + options ~€2,093 + ORCL short unrealized +€173 + cash €1,895)
                    **+€144 vs Sunday night's €21,119** (long equity +€63, NBIS put +€83, PLTR put −€13, ORCL short +€12).
  Available Cap:    €1,895.31 cash (last confirmed 12-22; Turso not readable tonight)
  Best Performer:   IQV +67.9% (ACN +52.0%, SAP +40.2%, WKL +36.7%, REL +28.9%, ZOE +25.5%)
  Worst Performer:  ERO −42.7% (SFM −38.4%, FLUT −19.4%, ADBE −17.1%, PRX −16.9%)
  Largest Position: LULU (9.8% of long book; GSK 9.4%, REL 9.3%, WKL 8.5%, SAP 7.8%, ACN 7.5%)
  FX:               EUR/USD 1.0673 | GBP/EUR 1.1967

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +67.9%     │ 63.5    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +52.0%     │ 49.4    │ ↓     │ Watch    │ FR qualifies      │ —   │
  │ SAP      │ +40.2%     │ 51.6    │ ↓     │ Watch    │ FR by a hair      │ 371 │
  │ WKL      │ +36.7%     │ 67.5    │ ↑     │ Hold     │ FR, RSI > 65      │ 201 │
  │ REL      │ +28.9%     │ 67.1    │ ↑     │ Hold     │ FR, LSE shut, c/f │ 354 │
  │ ZOE      │ +25.5%     │ 61.6    │ ↑     │ Hold     │ FR now qualifies  │ —   │
  │ KLR      │ +19.9%     │ 50.6    │ ↓     │ Watch    │ LSE shut, c/f     │ 61  │
  │ GSK      │ −0.6%      │ 52.0    │ ↑     │ Watch    │ MACD bearish, c/f │ 46  │
  │ EDEN     │ −3.6%      │ 57.0    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ LULU     │ −12.2%     │ 52.5    │ ↓     │ Watch    │ +3.0%, > $96      │ 49  │
  │ QXO-PB   │ −13.0%     │ 44.5    │ ↓     │ Watch    │ MACD bearish      │ —   │
  │ BIRK     │ −13.9%     │ 41.0    │ ↓     │ Watch    │ −2.5%, stop ~$25.3│ 237 │
  │ PRX      │ −16.9%     │ 59.7    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ ADBE     │ −17.1%     │ 42.2    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ FLUT     │ −19.4%     │ 55.5    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −38.4%     │ 45.9    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −42.7%     │ 35.9    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +23.8%     │ 55.2    │ ↑     │ Hold     │ trend up (bad)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  c/f = price carried from Thu 12-24 (LSE closed 12-28). **MF ranks are carried from 12-22** (Turso unreadable).
  Changes vs Sunday night: **ZOE crossed +25% (+2.8% today), so its free ride now qualifies**. SAP's free ride qualifies
  by a hair: 2 free shares, but it lapses below €191.38. WKL's RSI eased from 71.3 to 67.5, so it is no longer overbought.
  LULU rose +3.0% to $99.08, clear of its $96 trigger. No mechanical Exit or Trim signals.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 9.8%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.0% | Healthcare (GSK, ZOE, IQV) 20.9% | Info services (REL, WKL) 17.8% |
                   Consumer (LULU, SFM, BIRK) 16.3% | Industrials (QXO-PB, KLR) 7.5% | Fintech EDEN 6.7% | Internet/SOTP PRX 6.0% |
                   Materials ERO 3.3% | iGaming FLUT 0.4%
  Currency split:  EUR 43.6% | USD 35.6% | GBp 20.8% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Mon 12-28 closes (UK: 12-24) and tonight's
  FX (commission $5 ≈ €4.68). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover.** $117.71 (−1.9% today), still above its $116.52 SMA50 with a bullish MACD (RSI 55.2).
    The short is +$184 (+€173, +23.8%), helped by today's dip. Covering nets ≈ +€132 after CGT (€36) and commission.
    If you keep it, the stop is ~$126.9 (close + 1.5×ATR $6.11).
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($207.25, −1.0%). Expected proceeds: ~$1,036 (~€971).
    Realized ≈ −€204. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($49.36). Expected proceeds: ~$494 (~€463). Realized ≈ −€293. No CGT.
  ERO: **Full Exit**, $19.95 is under the $31.50 stop (RSI 35.9). Expected proceeds: ~$599 (~€561). Realized ≈ −€422.
  EDEN: **Full Exit on the €25.77 floor** (€25.57, +0.2%). It is mechanically Hold (above its SMA50, MACD bullish), so a
    close above €25.77 would withdraw this. Expected proceeds: ~€1,151. Realized ≈ −€48.
  The four exits total ~€3,146 gross (18% of the long book), for about −€967 realized.
  LULU: Watch. $99.08 (+3.0%), above the $96 trigger but under its $101.91 SMA50. Stop ~$93.2.
  BIRK: Watch. $27.61 (−2.5%), MACD still bullish, RSI 41.0. Stop ~$25.3 (close − 1.5×ATR).
  PRX: Hold. €34.21 (−1.2%), above the €33.03 line and its SMA50.
  SAP: Hold all 7. €191.64 (+1.0%), stop ~€184.6. See Free Ride below.
  ACN: Hold. €214.50 (+0.9%). See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€70, so a $5 commission would be ~7%.
  KLR: No action. 2,900p (LSE shut today), all 10 shares are free-ridden, and a sale (~€347) would break the 1%
    commission rule. Stop ~2,768p.

  NBIS put: NBIS $93.86 (−1.4%), $3.86 out of the money on the $90 strike. The contract last traded at $21.34
    (23 contracts; ~€1,999, 4.2× the €479 cost). Closing at ~$21.34 nets ≈ +€1,196 after CGT (~€319) and commission.
    One contract, all or nothing. **Lean close** with a limit near the mid, after checking the real bid.
  PLTR put: **Write-off, hold.** Last trade $1.00 (~€94, 13% of the €715 cost), 81 days left, PLTR $206.82 (RSI 67.2).
    Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. The closest is EDEN (above its SMA50,
  MACD bullish), but its RSI is 57.0 and it sits under its own exit floor.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen could not run tonight, so these are **carried from the 12-22 screen and re-priced from Yahoo**.
  Nothing new was screened.
  REP:  Enter at ~€28.37, 35 shares ≈ €993 — Turso 5/5 on 12-22, MF#50
        Stop: €27.25 | Size: €1,000
  HPQ:  Enter on a dip to ~$31.5 (last $32.70, RSI 62.4) — Turso 5/5 on 12-22, MF#37
        Stop: $30.72 (from $32.70) | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 68.1 is extended, last €78.46) — Turso 5/5 on 12-22, MF#117
        Stop: €72.78 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€3,146. **The Pending Trade Idea
  recorder could not run (Turso)**, but all three already have live cards from 12-22 or earlier, so it would have skipped
  them anyway.

INVESTMENT OPPORTUNITIES
  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€28.37 | Stop: €27.25 (1.5×ATR €0.75) | Size: €1,000 (35 sh) | RSI: 53.9 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy (fundamentals as of 12-22).
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). +1.5% today to €28.37,
  now just €0.28 under its €28.65 SMA50. A close above €28.65 would confirm the entry. Oil-price risk.

  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$31.5 dip (last $32.70) | Stop: $30.72 (1.5×ATR $1.32) | Size: €1,000 (~32 sh) | RSI: 62.4 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Tech is 21.0% and would fall to ~16% if the ADBE exit goes through. −0.7% today, still 8.2% above its
  $30.22 SMA50. Adds USD.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.46) | Stop: €72.78 (1.5×ATR €1.48) | Size: €750 | RSI: 68.1 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Auto parts/tyres in EUR. 9.3% above its €71.78 SMA50 with RSI 68.1. Watch only; enter near the
  €74.75 SMA20 / ~€75.

  Not re-checked as candidates: MU ($746.26, RSI 48.4, below SMA50), IAG (MACD bearish, LSE shut), MONY (RSI 68.4,
  MACD bearish), EQNR (NOK 389.5, below its SMA50).

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.14 → ~€1,069 proceeds covers cost basis (€1,066)
  Free position: 4 shares at zero effective cost | Current value: ~€389
  Status: **Lean execute.** RSI 67.5 is above 65 (no longer above 70; no formal Trim signal, because the weight is 8.5%).
    Nets ~€1,004 after CGT (~€60) and commission. It lapses below ~€96.92, where 12 shares would be needed.

  REL: Sell 32 of 40 shares at 3,332p → ~£1,066 (~€1,276) proceeds covers cost basis (~£1,034 / €1,238)
  Free position: 8 shares at zero effective cost | Current value: ~€319
  Status: **Lean execute** once LSE reopens Tue 12-29. RSI 67.1 is above 65 (+28.9%) with a bullish MACD. Nets
    ~€1,211 after CGT (~€60) and commission.

  ACN: Sell 4 of 6 shares at €214.50 → ~€858 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€429
  Status: **Monitor.** It qualifies (+52.0%), but RSI 49.4 is below its SMA50 with a bearish MACD. Execute at the next
    RSI extension. It lapses below ~€211.65.

  ZOE: Sell 12 of 15 shares at €79.32 → ~€952 proceeds covers cost basis (€948)  ← **new tonight**
  Free position: 3 shares at zero effective cost | Current value: ~€238
  Status: **Monitor.** It qualifies after +2.8% today (+25.5%), but RSI 61.6 is under 65. Nets ~€907 after CGT (~€41)
    and commission. It lapses below ~€79.02, so one weak day takes it off the list.

  SAP: Sell 5 of 7 shares at €191.64 → ~€958 proceeds covers cost basis (€957)
  Free position: 2 shares at zero effective cost | Current value: ~€383
  Status: **Monitor.** It qualifies by €0.26 (lapses below €191.38). It is below its SMA50 and RSI is 51.6, so it is
    not a sell.

  IQV: ✅ Already free-ridden (3 shares, ~€774).
  KLR: ✅ Already free-ridden (10 shares, ~€347).
  GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso has been fully unreadable since 12-22 (five briefing nights)** and will stay so until the plan is upgraded or the monthly read
    counter resets (likely 01-01). Until then, every Turso-backed check here is blind: new trades, cash, data quality,
    MF ranks and fresh candidate screens. If you traded since 12-22, this briefing does not know.
  - The bearish overlay (2 puts + ORCL short) is ~€2,266, 11% of net value, and most of it is the NBIS put. Its prints
    are thin and swing ±€150 a day, so the real bid may differ a lot.
  - The ORCL short stays above its SMA50 with a bullish MACD. Today's −1.9% helped, but the trend is still against it.
  - Four standing full-exit signals (~€3,146, 18% of the long book) remain unexecuted, and no stop orders are in place.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).
  - Holiday trading: thin liquidity into year end. Thu 12-31 is a half day on LSE/Euronext, and markets close 01-01.

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near the mid (≈ +€1,196 net at $21.34).
  2. WKL: take the free ride, sell 11 of 15 (≈ €1,004 net). REL: on Tue 12-29 (LSE reopens), lean take it too, sell
     32 of 40 (≈ €1,211 net).
  3. ORCL short: cover all 5 (≈ +€132 net), or set a stop at ~$126.9.
  4. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,146 together, ≈ −€967).
  5. ZOE, ACN, SAP: free rides qualify. Monitor and execute on an RSI push above 65.
  6. New ideas (carried from 12-22): REP €1,000 at ~€28.37 (best after a close above €28.65); HPQ €1,000 on a dip to
     ~$31.5; CON €750 only on a dip to ~€75.
  7. Restore Turso reads (plan upgrade or monthly reset), then close the expired ORCL $120 put from the IBKR statement.
════════════════════════════════════════════════════════
