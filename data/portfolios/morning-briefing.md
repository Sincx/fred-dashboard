⚠ PIPELINE HEALTH WARNING ⚠
ERROR: check_pipeline_health.py failed on its first Turso query (libsql KeyError 'result'). Turso has blocked all reads since the 500M row-read cap was hit on 12-22 (sixth briefing night running: 12-23, 12-24, 12-27, 12-28, 12-29). check_data_quality.py, trading_portfolio_turso_view.py and record_briefing_recommendation.py failed the same way, so task freshness, data_quality, MF ranks, the candidate screen, the Pending Trade Ideas recorder and the trades/cash_ledger check could not run tonight.
Figures below may be based on stale data — verify before acting on any recommendation.

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-29
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Tuesday 12-29, ~23:40 CET (the Tuesday 23:30 slot). Prices come from a direct Yahoo fetch (Turso is
unreadable). **Every holding has a Tue 12-29 close**, including LSE, which reopened today after the Boxing Day holiday.
**Turso is still unreadable**, so I could not check for new trades or cash entries. Positions are assumed unchanged
from 12-22.
FX: EUR/USD 1.0629 (was 1.0673) | GBP/EUR 1.1977 (was 1.1967).

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,288 (estimated: long equity €17,059 + options ~€2,149 + ORCL short unrealized +€185 + cash €1,895)
                    **+€25 vs Monday night's €21,263** (long equity −€43, NBIS put +€52, ORCL short +€12, PLTR put +€4).
  Available Cap:    €1,895.31 cash (last confirmed 12-22; Turso not readable tonight)
  Best Performer:   IQV +68.6% (ACN +51.8%, SAP +41.3%, WKL +37.9%, REL +30.0%, ZOE +23.4%)
  Worst Performer:  ERO −43.7% (SFM −39.6%, FLUT −19.2%, ADBE −17.9%, BIRK −17.4%, PRX −17.1%)
  Largest Position: LULU (9.7% of long book; GSK 9.5%, REL 9.4%, WKL 8.6%, SAP 7.9%, ACN 7.5%)
  FX:               EUR/USD 1.0629 | GBP/EUR 1.1977

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +68.6%     │ 64.3    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +51.8%     │ 49.2    │ ↓     │ Watch    │ FR qualifies      │ —   │
  │ SAP      │ +41.3%     │ 53.5    │ ↓     │ Watch    │ FR qualifies      │ 371 │
  │ WKL      │ +37.9%     │ 68.9    │ ↑     │ Hold     │ FR, RSI > 65      │ 201 │
  │ REL      │ +30.0%     │ 69.2    │ ↑     │ Hold     │ FR, RSI > 65      │ 354 │
  │ ZOE      │ +23.4%     │ 57.5    │ ↑     │ Hold     │ FR lapsed (<25%)  │ —   │
  │ KLR      │ +22.8%     │ 56.5    │ ↓     │ Watch    │ free-ridden       │ 61  │
  │ GSK      │ −0.7%      │ 51.4    │ ↑     │ Watch    │ MACD bearish      │ 46  │
  │ EDEN     │ −3.4%      │ 57.7    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ LULU     │ −13.3%     │ 50.3    │ ↓     │ Watch    │ −1.3%, > $96      │ 49  │
  │ QXO-PB   │ −13.8%     │ 43.5    │ ↓     │ Watch    │ MACD bearish      │ —   │
  │ PRX      │ −17.1%     │ 58.1    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ BIRK     │ −17.4%     │ 37.4    │ ↓     │ Watch    │ −4.0%, stop $25.3 │ 237 │
  │ ADBE     │ −17.9%     │ 40.3    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ FLUT     │ −19.2%     │ 55.7    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −39.6%     │ 42.1    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −43.7%     │ 34.4    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +25.4%     │ 52.3    │ ↓     │ Watch    │ < SMA50 (good)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  **MF ranks are carried from 12-22** (Turso unreadable).
  Changes vs Monday night: **ZOE's free ride lapsed** (−1.6% to €78.02, P&L +23.4%, under the 25% bar). **ORCL closed
  below its SMA50** ($115.26 vs $116.26), so the short moves Hold → Watch, which favours the short. **BIRK −4.0% to $26.50**
  (RSI 37.4), $1.20 above the ~$25.3 stop. WKL (68.9) and REL (69.2) are both close to overbought. KLR +1.7% on LSE's
  reopening, back above 2,900p. No mechanical Exit or Trim signals (ERO's RSI is 34.4 but its MACD is still bullish).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 9.7%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.1% | Healthcare (GSK, ZOE, IQV) 20.9% | Info services (REL, WKL) 18.0% |
                   Consumer (LULU, SFM, BIRK) 16.0% | Industrials (QXO-PB, KLR) 7.5% | Fintech EDEN 6.8% | Internet/SOTP PRX 6.0% |
                   Materials ERO 3.2% | iGaming FLUT 0.4%
  Currency split:  EUR 43.7% | USD 35.4% | GBp 21.0% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Tue 12-29 closes and tonight's FX
  (commission $5 ≈ €4.70). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover, or hold with a stop.** $115.26 (−2.1%), now just below its $116.26 SMA50 (RSI 52.3, MACD
    still bullish). The short is +$196 (+€185, +25.4%). Covering nets ≈ +€141 after CGT (€39) and commission. If you keep
    it, tighten the stop to ~$123.7 (close + 1.5×ATR $5.61). The close below the SMA50 is the first sign the trend is
    turning in the short's favour.
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($205.01, −1.1%). Expected proceeds: ~$1,025 (~€964).
    Realized ≈ −€216. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($48.38, −2.0%). Expected proceeds: ~$484 (~€455). Realized ≈ −€304. No CGT.
  ERO: **Full Exit**, $19.61 is under the $31.50 stop (RSI 34.4). Expected proceeds: ~$588 (~€553). Realized ≈ −€434.
  EDEN: **Full Exit on the €25.77 floor** (€25.62, +0.2%). It is mechanically Hold (above its SMA50, MACD bullish), so a
    close above €25.77 would withdraw this. Expected proceeds: ~€1,153. Realized ≈ −€46.
  The four exits total ~€3,125 gross (18% of the long book), for about −€1,000 realized.
  BIRK: Watch. $26.50 (−4.0%), RSI 37.4, MACD still bullish. A close below ~$25.3 is the exit trigger.
  LULU: Watch. $97.78 (−1.3%), still above the $96 trigger but under its $101.93 SMA50. Stop ~$93.2.
  PRX: Hold. €34.03 (−0.5%), above the €33.03 line and its SMA50.
  SAP: Hold all 7. €193.16 (+0.8%), stop ~€186.7. See Free Ride below.
  ACN: Hold. €214.20 (−0.1%). See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€70, so a $5 commission would be ~7%.
  KLR: No action. 2,948p (+1.7%), all 10 shares are free-ridden, and a sale (~€353) would break the 1% commission
    rule. Stop ~2,831p.

  NBIS put: NBIS $91.11 (−2.9%), only $1.11 out of the money on the $90 strike. The contract last traded at $21.80
    (43 contracts; ~€2,051, 4.3× the €479 cost). Closing at ~$21.80 nets ≈ +€1,237 after CGT (~€329) and commission.
    One contract, all or nothing. **Lean close** with a limit near the mid, after checking the real bid.
  PLTR put: **Write-off, hold.** Last trade $1.04 (~€98, 14% of the €715 cost), 80 days left, PLTR $208.53 (RSI 68.2).
    Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. The closest is EDEN (above its SMA50,
  MACD bullish), but its RSI is 57.7 and it sits under its own exit floor.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen could not run tonight, so these are **carried from the 12-22 screen and re-priced from Yahoo**.
  Nothing new was screened.
  REP:  Enter at ~€28.71, 35 shares ≈ €1,005 — Turso 5/5 on 12-22, MF#50; **closed above its SMA50 today (entry confirmed)**
        Stop: €27.62 | Size: €1,000
  HPQ:  Enter on a dip to ~$31.5 (last $32.68, RSI 62.3) — Turso 5/5 on 12-22, MF#37
        Stop: $29.75 (from $31.5) | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 66.4 is extended, last €78.18) — Turso 5/5 on 12-22, MF#117
        Stop: €72.96 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€3,125. **The Pending Trade Idea
  recorder failed (Turso KeyError)**, but all three already have live cards from 12-22 or earlier, so it would have
  skipped them anyway.

INVESTMENT OPPORTUNITIES
  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€28.71 | Stop: €27.62 (1.5×ATR €0.73) | Size: €1,000 (35 sh) | RSI: 56.7 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy (fundamentals as of 12-22).
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). +1.2% today to €28.71,
  closing above its €28.63 SMA50, the confirmation flagged last night. Oil-price risk.

  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$31.5 dip (last $32.68) | Stop: $29.75 (1.5×ATR $1.17) | Size: €1,000 (~33 sh) | RSI: 62.3 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Tech is 21.1% and would fall to ~16% if the ADBE exit goes through. Flat today, 8.0% above its
  $30.27 SMA50. Adds USD.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.18) | Stop: €72.96 (1.5×ATR €1.36) | Size: €750 | RSI: 66.4 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD (fundamentals as of 12-22).
  Portfolio fit: Auto parts/tyres in EUR. 8.7% above its €71.95 SMA50 with RSI 66.4. Watch only; enter near ~€75.

  Not re-checked as candidates: MU ($712.35, −4.5%, below SMA50), IAG (MACD bearish), MONY (RSI 71.5, MACD bearish),
  EQNR (NOK 396.4, below its SMA50).

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.74 → ~€1,075 proceeds covers cost basis (€1,063)
  Free position: 4 shares at zero effective cost | Current value: ~€391
  Status: **Lean execute.** RSI 68.9 is above 65 and near 70 (no formal Trim signal, because the weight is 8.6%).
    Nets ~€1,008 after CGT (~€62) and commission.

  REL: Sell 31 of 40 shares at 3,361p → ~£1,042 (~€1,248) proceeds covers cost basis (~£1,034 / €1,239)
  Free position: 9 shares at zero effective cost | Current value: ~€362
  Status: **Lean execute.** RSI 69.2 is above 65 (+30.0%) with a bullish MACD. LSE reopened today (+0.9%), and the higher
    price cut the sale from 32 to 31 shares. Nets ~€1,183 after CGT (~€60) and commission.

  ACN: Sell 4 of 6 shares at €214.20 → ~€857 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€428
  Status: **Monitor.** It qualifies (+51.8%), but RSI 49.2 is below its SMA50 with a bearish MACD. Execute at the next
    RSI extension. It lapses below ~€211.65.

  SAP: Sell 5 of 7 shares at €193.16 → ~€966 proceeds covers cost basis (€957)
  Free position: 2 shares at zero effective cost | Current value: ~€386
  Status: **Monitor.** It qualifies (+41.3%; lapses below €191.38). It is below its SMA50 and RSI is 53.5, so it is not a
    sell.

  ZOE: **No longer qualifies** (−1.6% to €78.02, P&L +23.4%, under 25%). It needs a close above ~€79.0 again.
  IQV: ✅ Already free-ridden (3 shares, ~€780).
  KLR: ✅ Already free-ridden (10 shares, ~€353).
  GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso has been fully unreadable since 12-22 (six briefing nights)** and will stay so until the plan is upgraded or the
    monthly read counter resets (likely 01-01). Until then, every Turso-backed check here is blind: new trades, cash,
    data quality, MF ranks, fresh candidate screens and the trade-idea recorder. If you traded since 12-22, this
    briefing does not know.
  - The bearish overlay (2 puts + ORCL short) is ~€2,334, 11% of net value, and most of it is the NBIS put, now nearly at
    the money. Its prints are thin (43 contracts today) and swing ±€150 a day, so the real bid may differ a lot.
  - BIRK is $1.20 above its ~$25.3 exit trigger after a −4.0% day, and could join the exit list.
  - Four standing full-exit signals (~€3,125, 18% of the long book) remain unexecuted, and no stop orders are in place.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).
  - Year-end trading: thin liquidity. Thu 12-31 is a half day on LSE/Euronext, and markets close 01-01.

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near the mid (≈ +€1,237 net at $21.80).
  2. WKL: take the free ride, sell 11 of 15 (≈ €1,008 net). REL: take it too, sell 31 of 40 (≈ €1,183 net).
  3. ORCL short: cover all 5 (≈ +€141 net), or tighten the stop to ~$123.7.
  4. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,125 together, ≈ −€1,000).
  5. BIRK: exit on a close below ~$25.3.
  6. New ideas (carried from 12-22): REP €1,000 at ~€28.71 (SMA50 confirmation met today); HPQ €1,000 on a dip to
     ~$31.5; CON €750 only on a dip to ~€75.
  7. Restore Turso reads (plan upgrade or monthly reset), then close the expired ORCL $120 put from the IBKR statement.
════════════════════════════════════════════════════════
