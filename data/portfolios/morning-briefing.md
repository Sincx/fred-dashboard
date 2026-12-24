⚠ PIPELINE HEALTH WARNING ⚠
ERROR: check_pipeline_health.py failed on its first Turso query (libsql KeyError 'result'). Turso has blocked all reads since the 500M row-read cap was hit on 12-22 (third night running). Task freshness, data_quality, MF ranks, the candidate screen and the trades/cash_ledger check could not be read tonight.
Figures below may be based on stale data — verify before acting on any recommendation.

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-24
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Thursday 12-24, 23:40 CET (the Thursday 23:30 slot). The last briefing was Wednesday night's 12-23 run.
**Turso is still unreadable**, because the monthly row-read cap was exceeded. The pipeline health check, data quality,
portfolio view, MF lookup, candidate screen and Pending Trade Idea recorder all failed again.
**Positions are assumed unchanged from 12-22.** I could not check Turso for new trades or cash entries.
**Prices: Thu 12-24 half-day closes from a direct Yahoo fetch**, with RSI/MACD/SMA50/ATR recomputed. Xetra and Oslo were
closed on Christmas Eve, so **SAP, ACN, ZOE (and CON, EQNR) are carried from Wed 12-23**. Markets are closed 12-25 and
most are closed 12-26, so the next fresh prices are Mon 12-28 (LSE reopens 12-29).
FX: EUR/USD 1.0700 (was 1.0678) | GBP/EUR 1.1943 (was 1.1944).
A quiet half-day: the long book rose ~€80 (BIRK +2.9%, ADBE +2.1%, IQV +1.6%, SFM +1.5%, FLUT +1.4%, QXO-PB +1.1%;
ERO −0.8%, REL −0.3%), but the NBIS put's last print fell to $20.50 (from $22.20), so net value is down ~€100.

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,119 (estimated: long equity €17,039 + options ~€2,023 + ORCL short unrealized +€161 + cash €1,895)
                    **−€100 vs Wednesday night's €21,219.** Long equity +€80. NBIS put −€163 (last trade $20.50).
                    PLTR put −€7. ORCL short −€11.
  Available Cap:    €1,895.31 cash (last confirmed 12-22; Turso not readable tonight)
  Best Performer:   IQV +68.7% (ACN +50.6%, SAP +38.8%, WKL +37.7%, REL +28.9%)
  Worst Performer:  ERO −42.6% (SFM −38.2%, FLUT −20.1%, ADBE −16.2%, PRX −15.9%)
  Largest Position: GSK and LULU (9.5% of long book each; REL 9.3%, WKL 8.6%, SAP 7.8%, ACN 7.5%)
  FX:               EUR/USD 1.0700 | GBP/EUR 1.1943

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +68.7%     │ 65.5    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +50.6%     │ 47.9    │ ↓     │ Watch    │ FR qualifies (c/f)│ —   │
  │ SAP      │ +38.8%     │ 49.2    │ ↓     │ Watch    │ Xetra shut, c/f   │ 371 │
  │ WKL      │ +37.7%     │ 71.3    │ ↑     │ Hold     │ FR, RSI > 70      │ 201 │
  │ REL      │ +28.9%     │ 67.1    │ ↑     │ Hold     │ FR, RSI > 65      │ 354 │
  │ ZOE      │ +22.0%     │ 56.8    │ ↑     │ Hold     │ Xetra shut, c/f   │ —   │
  │ KLR      │ +19.9%     │ 50.6    │ ↓     │ Watch    │ at 2,900p line    │ 61  │
  │ GSK      │ −0.6%      │ 52.0    │ ↑     │ Watch    │ MACD bearish      │ 46  │
  │ EDEN     │ −3.8%      │ 56.2    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ BIRK     │ −11.7%     │ 43.5    │ ↓     │ Watch    │ MACD now bullish  │ 237 │
  │ QXO-PB   │ −11.8%     │ 46.1    │ ↓     │ Watch    │ —                 │ —   │
  │ LULU     │ −14.8%     │ 47.6    │ ↓     │ Watch    │ > $96 trigger     │ 49  │
  │ PRX      │ −15.9%     │ 63.4    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ ADBE     │ −16.2%     │ 43.9    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ FLUT     │ −20.1%     │ 54.1    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −38.2%     │ 46.7    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −42.6%     │ 36.1    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +22.3%     │ 58.1    │ ↑     │ Hold     │ trend up (bad)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  c/f = price carried from Wed 12-23 (Xetra closed 12-24). **MF ranks are carried from 12-22** (Turso unreadable).
  Changes vs Wednesday night: **LULU Watch* → Watch**. It closed at $96.18, above the $96 trigger, and its MACD turned
  bullish, so the exit is withdrawn. **BIRK Exit → Watch** (MACD turned bullish, RSI 43.5), so its exit is withdrawn too.
  **KLR** closed exactly on the 2,900p line (no longer under it). WKL RSI 71.3 (overbought). REL's free ride needs
  32 shares again.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK/LULU 9.5%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.0% | Healthcare (GSK, ZOE, IQV) 20.8% | Info services (REL, WKL) 18.0% |
                   Consumer (LULU, SFM, BIRK) 16.1% | Industrials (QXO-PB, KLR) 7.6% | Fintech EDEN 6.7% | Internet/SOTP PRX 6.1% |
                   Materials ERO 3.3% | iGaming FLUT 0.4%
  Currency split:  EUR 43.5% | USD 35.6% | GBp 20.8% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Thu 12-24 closes and tonight's FX
  (commission $5 ≈ €4.67). There are no Trim signals, because no position is ≥20% weight. Markets are shut until
  Mon 12-28, so all of these are for next week.

  ORCL short (5 sh): **Cover.** $120.04 (+1.9%), now $3 above its $116.85 SMA50 with a bullish MACD (RSI 58.1). The short
    is +$173 (+€161, +22.3%), down ~€11 on the day as the trend keeps working against it. Covering nets ≈ +€123 after
    CGT (€34) and commission. If you keep it, the stop is ~$129.4 (close + 1.5×ATR $6.23).
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($209.30, +2.1%). Expected proceeds: ~$1,047 (~€978).
    Realized ≈ −€194. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($49.56). Expected proceeds: ~$496 (~€463). Realized ≈ −€291. No CGT.
  ERO: **Full Exit**, $19.99 is under the $31.50 stop. Expected proceeds: ~$600 (~€561). Realized ≈ −€420. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€25.51). It is mechanically Hold (above its SMA50, MACD bullish), so a close
    above €25.77 would withdraw this. Expected proceeds: ~€1,148. Realized ≈ −€51.
  The four remaining exits total ~€3,150 gross (18% of the long book), for about −€956 realized.
  **Withdrawn tonight:** LULU (closed above $96; now Watch with a stop ~$90.3) and BIRK (MACD bullish; Watch, stop ~$26.0).
  PRX: Hold. €34.63, above the €33.03 line and its SMA50.
  SAP: Hold all 7 with a stop at ~€182.5 (price carried from 12-23).
  ACN: Hold. See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€69, so a $5 commission would be ~7%.
  KLR: No action. 2,900p is back at the line, all 10 shares are free-ridden, and a sale (~€346) would break the 1%
    commission rule. Stop ~2,768p.

  NBIS put: NBIS $95.17 (−0.1%), $5.17 out of the money on the $90 strike. The contract last traded at $20.50
    (7 contracts; ~€1,916, 4.0× the €479 cost), down from $22.20 though NBIS barely moved, so the prints are noisy.
    Closing at ~$20.50 nets ≈ +€1,130 after CGT (~€302) and commission. One contract, all or nothing. **Lean close**
    next week with a limit near the mid, after checking the real bid.
  PLTR put: **Write-off, hold.** Last trade $1.15 (~€107, 15% of the €715 cost), 85 days left, PLTR $208.16 (RSI 68.7).
    Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. EDEN is above its SMA50 with a bullish
  MACD, but its RSI is 56.2 and it sits under its own exit floor.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen could not run tonight, so these are **carried from the 12-22 screen and re-priced from Yahoo**.
  Nothing new was screened.
  HPQ:  Enter at ~$32.94, 32 shares ≈ €985 — Turso 5/5 on 12-22, MF#37
        Stop: $30.94 | Size: €1,000
  REP:  Enter at ~€27.95, 35 shares ≈ €978 — Turso 5/5 on 12-22, MF#50
        Stop: €26.79 | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 69.6 is extended, last €78.72, carried from 12-23) — Turso 5/5 on 12-22, MF#117
        Stop: €72.68 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€3,150. **The Pending Trade Idea recorder
  failed (Turso)**, but all three already have live cards from 12-22 or earlier, so it would have skipped them anyway.

INVESTMENT OPPORTUNITIES
  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$32.94 | Stop: $30.94 (1.5×ATR $1.34) | Size: €1,000 (32 sh) | RSI: 64.0 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Tech is 21.0% and would fall to ~16% if the ADBE exit goes through. +2.9% to $32.94, 9.1% above its
  $30.18 SMA50, so it is getting extended (RSI 64). Better on a dip toward ~$31.5. Adds USD.

  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€27.95 | Stop: €26.79 (1.5×ATR €0.77) | Size: €1,000 (35 sh) | RSI: 50.1 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy at 50 (fundamentals as of 12-22).
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). −0.5% Thursday, above
  its €27.77 SMA20 but under its €28.67 SMA50. For confirmation, wait for a close above €28.67. Oil-price risk.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.72, 12-23) | Stop: €72.68 (1.5×ATR €1.54) | Size: €750 | RSI: 69.6 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Auto parts/tyres in EUR. No trade on 12-24 (Xetra closed). 9.9% above its SMA50 with RSI 69.6.
  Watch only; enter near the €74.32 SMA20 / ~€75.

  Not re-checked as candidates: MU ($760.19, RSI 49.9, below SMA50), IAG (MACD bearish), MONY (RSI 68.4, MACD bearish),
  EQNR (below SMA50, Oslo closed).

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.88 → ~€1,077 proceeds covers cost basis (€1,066)
  Free position: 4 shares at zero effective cost | Current value: ~€392
  Status: **Execute now.** RSI 71.3 is overbought (no formal Trim signal, because the weight is 8.6%). Nets ~€1,010 after
    CGT (~€62) and commission.

  REL: Sell 32 of 40 shares at 3,332p → ~£1,066 (~€1,273) proceeds covers cost basis (~£1,034 / €1,235)
  Free position: 8 shares at zero effective cost | Current value: ~€318
  Status: **Lean execute.** RSI 67.1 is above 65 (+28.9%) with a bullish MACD. The −0.3% day means 32 shares are needed
    again instead of 31. Nets ~€1,209 after CGT (~€60) and commission.

  ACN: Sell 4 of 6 shares at €212.50 → ~€850 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€425
  Status: **Monitor.** It qualifies (+50.6%, 2 free shares; price carried from 12-23), but RSI 47.9 is below its SMA50
    with a bearish MACD. Execute at the next RSI extension. It lapses below ~€211.7, where 5 shares would be needed.

  IQV: ✅ Already free-ridden (3 shares, ~€776).
  KLR: ✅ Already free-ridden (10 shares, ~€346).
  SAP (sell 6 of 7) leaves only 1 free share. ZOE is +22.0% (under the 25% line). GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso has been fully unreadable for three nights** and will stay so until the plan is upgraded or the monthly read
    counter resets (likely 01-01). Until then, every Turso-backed check here is blind: new trades, cash, data quality,
    MF ranks and fresh candidate screens.
  - The bearish overlay (2 puts + ORCL short) is ~€2,184, 10% of net value, and most of it is the NBIS put. Its prints
    are thin (7 contracts today) and swing ±€150 a day with no move in NBIS, so the real bid may differ a lot.
  - The ORCL short keeps moving against you: ORCL is above its SMA50 with a bullish MACD and up 1.9% today.
  - Four standing full-exit signals (~€3,150, 18% of the long book) remain unexecuted, and no stop orders are in place.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).
  - Holiday trading: markets are closed 12-25 (and most 12-26); liquidity stays thin into year end.

NEXT ACTIONS
  1. NBIS put: on Mon 12-28, check the real bid; lean close with a limit near the mid (≈ +€1,130 net at $20.50).
  2. WKL: take the free ride, sell 11 of 15 (≈ €1,010 net). REL: lean take it too, sell 32 of 40 (≈ €1,209 net).
  3. ORCL short: cover all 5 (≈ +€123 net), or set a stop at ~$129.4.
  4. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,150 together, ≈ −€956).
  5. LULU and BIRK: exits withdrawn. Hold as Watch with stops at ~$90.3 (LULU) and ~$26.0 (BIRK).
  6. New ideas (carried from 12-22): REP €1,000 at ~€27.95 (better after a close above €28.67); HPQ €1,000 on a dip to
     ~$31.5; CON €750 only on a dip to ~€75.
  7. Restore Turso reads (plan upgrade or monthly reset), then close the expired ORCL $120 put from the IBKR statement.
════════════════════════════════════════════════════════
