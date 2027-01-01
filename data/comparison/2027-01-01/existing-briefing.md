⚠ PIPELINE HEALTH WARNING ⚠
STALE/ERROR: refresh-technicals: stale — last successful signal 250h ago
STALE/ERROR: options-mark-to-market: stale — last successful signal 250h ago
STALE/ERROR: crypto-prices: stale — last successful signal 250h ago
Figures below may be based on stale data — verify before acting on any recommendation.
(Turso reads came back on 01-01 after the 12-22 row-read block, but it still has no price rows after 12-22. Every price
and TA figure below comes from a direct Yahoo fetch of the Thu 12-31 closes; SAP, ACN and ZOE use Wed 12-30 because Xetra
was shut on 12-31.)

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-31
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: the Thursday 12-31 23:30 slot ran late, at 17:33 CET on Fri 01-01, because the app was closed. Markets are
shut on 01-01, so these are the last closes of 2026. **Turso is readable again**, so the checks it blocks all ran tonight
for the first time since 12-22. There are **no new trades or cash entries** in Turso (latest trade 10-01, latest cash
line 10-01), so positions and cash are unchanged.
FX: EUR/USD 1.0552 (was 1.0603) | GBP/EUR 1.2021 (was 1.1981). The weaker dollar trims the EUR value of USD holdings.

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,572 (estimated: long equity €17,090 + options ~€2,381 + ORCL short unrealized +€206 + cash €1,895)
                    **+€140 vs Wednesday night's €21,432** (NBIS put +€87, long equity +€37, ORCL short +€12, PLTR put +€4).
  Available Cap:    €1,895.31 cash (confirmed in Turso tonight: no cash movements since 10-01)
  Best Performer:   IQV +66.5% (ACN +54.4%, SAP +43.0%, WKL +38.0%, REL +29.7%, ZOE +22.9%)
  Worst Performer:  ERO −42.0% (SFM −39.6%, FLUT −21.8%, BIRK −20.2%, ADBE −19.1%, PRX −17.1%)
  Largest Position: LULU (9.8% of long book; GSK 9.4%, REL 9.4%, WKL 8.6%, SAP 8.0%, ACN 7.7%)
  FX:               EUR/USD 1.0552 | GBP/EUR 1.2021

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +66.5%     │ 58.7    │ ↑     │ Hold     │ free-ridden       │ 715 │
  │ ACN      │ +54.4%     │ 52.0    │ ↓     │ Watch    │ FR qualifies      │ —   │
  │ SAP      │ +43.0%     │ 56.3    │ ↓     │ Watch    │ FR qualifies      │ 369 │
  │ WKL      │ +38.0%     │ 69.1    │ ↑     │ Hold     │ FR, RSI > 65      │ 200 │
  │ REL      │ +29.7%     │ 66.1    │ ↑     │ Hold     │ FR, RSI > 65      │ 354 │
  │ ZOE      │ +22.9%     │ 56.5    │ ↑     │ Hold     │ FR lapsed (<25%)  │ —   │
  │ KLR      │ +22.8%     │ 56.0    │ ↓     │ Watch    │ free-ridden       │ 62  │
  │ GSK      │ −1.2%      │ 49.5    │ ↑     │ Watch    │ MACD bearish      │ 46  │
  │ EDEN     │ −3.8%      │ 55.6    │ ↑     │ Hold*    │ < €25.77 floor    │ —   │
  │ LULU     │ −12.6%     │ 51.9    │ ↓     │ Watch    │ +0.8%, > $96      │ 49  │
  │ QXO-PB   │ −16.7%     │ 39.7    │ ↓     │ EXIT     │ NEW mech. Exit    │ —   │
  │ PRX      │ −17.1%     │ 58.3    │ ↑     │ Hold     │ > €33.03 line     │ —   │
  │ ADBE     │ −19.1%     │ 38.2    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ BIRK     │ −20.2%     │ 34.6    │ ↓     │ Watch    │ 1.1% above $25.3  │ 238 │
  │ FLUT     │ −21.8%     │ 49.6    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −39.6%     │ 42.6    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −42.0%     │ 40.4    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +28.2%     │ 47.3    │ ↓     │ Watch    │ < SMA50 (good)    │ 556 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * The mechanical signal is not Exit, but a standing stop, floor or trigger is broken, so the sale is still recommended.
  MF ranks are live from Turso again (`mf_rank_lookup.py`); they are within a few places of the 12-22 values.
  Changes vs Wednesday night: **QXO-PB turned into a mechanical Exit**, the first one in weeks. It fell 1.7% to $31.91,
  RSI dropped to 39.7 (under 40) below its $35.27 SMA50, and the MACD is bearish. **BIRK −1.9% to $25.58**, now only
  $0.28 (1.1%) above the ~$25.3 exit trigger. **REL's RSI fell back from 70.8 to 66.1** (−0.9% to 3,354p). ORCL fell
  another 2.1% to $111.04, which helps the short. NBIS fell 2.6% to $85.94, so the $90 put is now $4.06 in the money. ERO
  +5.0% (still far below its stop). No Trim or Add signals.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 9.8%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.3% | Healthcare (GSK, ZOE, IQV) 20.7% | Info services (REL, WKL) 18.0% |
                   Consumer (LULU, SFM, BIRK) 16.0% | Industrials (QXO-PB, KLR) 7.4% | Fintech EDEN 6.7% | Internet/SOTP PRX 6.0% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.8% | USD 35.2% | GBp 20.9% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use the 12-31 closes (SAP/ACN/ZOE 12-30) and
  tonight's FX (commission $5 ≈ €4.74). There are no Trim signals, because no position is ≥20% weight.

  QXO-PB: **Full Exit — NEW mechanical Exit signal** (RSI 39.7 < 40, $31.91 below the $35.27 SMA50, MACD bearish). Sell all
    30. Expected proceeds: ~$957 (~€907). Realized ≈ −€186 after commission. No CGT. It is a preferred share, so check the
    bid/ask spread and use a limit order.
  ORCL short (5 sh): **Cover, or hold with a stop.** $111.04 (−2.1%), $4.49 below its $115.53 SMA50 (RSI 47.3, MACD still
    bullish). The short is +$218 (+€206, +28.2%). Covering nets ≈ +€158 after CGT and commission. If you keep it, tighten
    the stop to ~$119.7 (close + 1.5×ATR $5.79).
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5 ($202.20, +0.2%, RSI 38.2). Expected proceeds: ~$1,011
    (~€958). Realized ≈ −€231. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($48.45, −0.1%). Expected proceeds: ~$485 (~€459). Realized ≈ −€305. No CGT.
  ERO: **Full Exit**, $20.19 (+5.0%) is still far under the $31.50 stop. Expected proceeds: ~$606 (~€574). Realized ≈ −€420.
  EDEN: **Full Exit on the €25.77 floor** (€25.51, −0.1%). It is mechanically Hold (above its SMA50, MACD bullish), so a
    close above €25.77 would withdraw this. Expected proceeds: ~€1,148. Realized ≈ −€51.
  The five exits total ~€4,046 gross (23.7% of the long book), for about −€1,193 realized.
  BIRK: Watch. $25.58 (−1.9%), RSI 34.6, MACD still bullish. **A close below ~$25.3 (1.1% away) is the exit trigger.**
    Exiting at $25.3 would bring in ~€600 (≈ −€165 realized).
  LULU: Watch. $98.66 (+0.8%), above the $96 trigger but under its $101.90 SMA50. Stop ~$93.3.
  PRX: Hold. €34.05 (flat), above the €33.03 line and its SMA50.
  SAP: Hold all 7. €195.50 (12-30), stop ~€189.3. See Free Ride below.
  ACN: Hold. €217.90 (12-30). See Free Ride below.
  FLUT: Watch, no action. One share is worth ~€68, so a $5 commission would be ~7%.
  KLR: No action. 2,946p (+0.3%), all 10 shares are free-ridden, and a sale (~€354) would break the 1% commission rule.
    Stop ~2,826p.

  NBIS put: NBIS $85.94 (−2.6%), now **$4.06 in the money** on the $90 strike. The contract last traded at $24.00
    (8 contracts; ~€2,275, 4.7× the €479 cost). Closing at ~$24.00 nets ≈ +€1,414 after CGT (~€377) and commission.
    One contract, all or nothing. **Lean close** with a limit near the mid, after checking the real bid (the prints are thin).
  PLTR put: **Write-off, hold.** Last trade $1.12 (~€106, 15% of the €715 cost), 78 days left, PLTR $210.54 (−1.1%,
    RSI 67.6). Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. GSK (above its SMA50, RSI 49.5) is the
  closest, but its MACD is bearish.

  ── NEW POSITIONS ──────────────────────────────────────
  The Turso screen ran tonight (first time since 12-22), but its prices still stop at 12-22, so it returned the same top
  three. All three were re-priced from Yahoo's 12-31 closes.
  REP:  Enter at ~€29.45, 34 shares ≈ €1,001 — Turso 5/5, MF#50; +1.7% to a new 20-day closing high, above its €28.63 SMA50
        Stop: €28.42 | Size: €1,000
  HPQ:  Enter at ~$31.83 (RSI 56.5, above its $30.32 SMA50; it reached the $31.5 area on 12-31) — Turso 5/5, MF#37
        Stop: $30.02 | Size: €1,000 (~33 sh)
  CON:  Enter on a pullback to ~€75.00 (RSI 68.6 is extended, last €78.90 on 12-30) — Turso 5/5, MF#117
        Stop: €73.00 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€4,046. The Pending Trade Idea recorder ran
  and skipped all three: each already has an active card.

INVESTMENT OPPORTUNITIES
  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€29.45 | Stop: €28.42 (1.5×ATR €0.69) | Size: €1,000 (34 sh) | RSI: 62.4 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD.
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). Oil-price risk.

  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6%, yield 4.0% | MF#37
  Entry: ~$31.83 | Stop: $30.02 (1.5×ATR $1.20) | Size: €1,000 (~33 sh) | RSI: 56.5 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD.
  Portfolio fit: Tech is 21.3% and would fall to ~16% if the ADBE exit goes through. Adds USD on a weaker dollar.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €78.90) | Stop: €73.00 (1.5×ATR €1.37) | Size: €750 | RSI: 68.6 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI extended.
  Portfolio fit: Auto parts/tyres in EUR. 9.4% above its €72.15 SMA50 with RSI 68.6. Watch only; enter near ~€75.

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.80 → ~€1,076 proceeds covers cost basis (€1,063)
  Free position: 4 shares at zero effective cost | Current value: ~€391
  Status: **Lean execute.** RSI 69.1, just under 70 and the highest in the book. Nets ~€1,009 after CGT (~€62) and
    commission.

  REL: Sell 31 of 40 shares at 3,354p → ~£1,040 (~€1,250) proceeds covers cost basis (~£1,034 / €1,243)
  Free position: 9 shares at zero effective cost | Current value: ~€363
  Status: **Lean execute.** RSI fell back to 66.1 from 70.8, but it is still above 65. Nets ~€1,185 after CGT (~€60) and
    commission.

  ACN: Sell 4 of 6 shares at €217.90 → ~€872 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€436
  Status: **Monitor.** It qualifies (+54.4%), but RSI 52.0 is below its SMA50 with a bearish MACD. It lapses below ~€211.65.

  SAP: Sell 5 of 7 shares at €195.50 → ~€978 proceeds covers cost basis (€957)
  Free position: 2 shares at zero effective cost | Current value: ~€391
  Status: **Monitor.** It qualifies (+43.0%; lapses below €191.38). It is below its SMA50 and RSI is 56.3, so it is not a
    sell.

  ZOE: **Still does not qualify** (€77.70, P&L +22.9%, under 25%). It needs a close above ~€79.0.
  IQV: ✅ Already free-ridden (3 shares, ~€776).
  KLR: ✅ Already free-ridden (10 shares, ~€354).
  GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - **Turso reads are back, but refresh-technicals, options-mark-to-market and crypto-prices have not written anything
    for 250h.** Until they run again, the Turso screen and the wiki's synced price cells stay on 12-22 prices.
  - **Data quality:** `check_data_quality.py` still lists ~40 tickers as NEEDS MANUAL REVIEW (fundamentals, 16–35
    straight failures). Three are holdings: **ACN and ZOE** (no stockanalysis prefix; a known gap, hence no MF#) and
    **QXO-PB** (a preferred share with no fundamentals source). None of this affects tonight's prices.
  - Five standing full-exit signals (~€4,046, 23.7% of the long book) remain unexecuted, and no stop orders are in place.
    BIRK is 1.1% from becoming the sixth.
  - The bearish overlay (2 puts + ORCL short) is ~€2,587, 12% of net value, and most of it is the in-the-money NBIS put.
    Its prints are thin (8 contracts on 12-31), so the real bid may be well below $24.00.
  - Turso still shows the expired ORCL put as open (a dead €982 row at zero value).

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near the mid (≈ +€1,414 net at $24.00).
  2. QXO-PB: full exit on the new mechanical Exit signal (~€907, ≈ −€186), with a limit order.
  3. WKL: take the free ride, sell 11 of 15 (≈ €1,009 net; RSI 69.1). REL: sell 31 of 40 (≈ €1,185 net; RSI 66.1).
  4. ORCL short: cover all 5 (≈ +€158 net), or tighten the stop to ~$119.7.
  5. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,139 together, ≈ −€1,007). BIRK: exit on a close
     below ~$25.3.
  6. New ideas: REP €1,000 at ~€29.45; HPQ €1,000 at ~$31.83; CON €750 only on a dip to ~€75.
  7. Check why refresh-technicals has not run since 12-22 now that Turso reads are back. Then close the expired ORCL $120
     put from the IBKR statement.
════════════════════════════════════════════════════════
