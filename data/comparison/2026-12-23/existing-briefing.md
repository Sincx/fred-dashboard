════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-22
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Tuesday 12-22, 23:39 CET (the Tuesday 23:30 slot). The last briefing was Monday night's 12-21 run.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01, so there is nothing new to narrate.
Pipeline health: **OK, all tracked tasks healthy.**
**Prices: Tue 12-22 closes from a direct Yahoo fetch.** Turso has Mon 12-21 US bars. Its UK/EU holdings showed Fri 12-18
when the portfolio view ran, but 12-22 rows had landed by the time the wiki was synced. RSI/MACD/SMA50/ATR below are
recomputed on Tuesday's closes. The wiki now shows UK/EU 12-22 and US 12-21 prices.
FX: EUR/USD 1.0705 (was 1.0708) | GBP/EUR 1.1952 (was 1.1932).
A good day: the long book rose ~€146 (REL +2.1%, WKL +2.0%, LULU +2.0%, ADBE +1.6%, SFM +1.6%, BIRK +1.5%, GSK +1.3%;
SAP −1.4%, QXO-PB −1.5%). NBIS fell another −6.4% to $93.03, lifting the NBIS put again. ORCL −2.4% ($118.06).

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€21,046 (estimated: long equity €16,784 + options ~€2,196 + ORCL short unrealized +€170 + cash €1,895)
                    **+€376 vs Monday night's €20,670.** NBIS put +€198 (last trade $22.12, from $20.00). PLTR put +€10.
                    ORCL short +€13. Long equity +€153.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +65.8% (ACN +47.9%, SAP +37.1%, WKL +37.1%, REL +28.7%)
  Worst Performer:  ERO −42.3% (SFM −39.3%, FLUT −22.1%, LULU −18.7%, PRX −17.7%)
  Largest Position: GSK and REL (9.5% of long book each; LULU 9.2%, WKL 8.7%, SAP 7.8%, ACN 7.5%)
  FX:               EUR/USD 1.0705 | GBP/EUR 1.1952

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +65.8%     │ 61.1    │ ↑     │ Hold     │ free-ridden       │ 719 │
  │ ACN      │ +47.9%     │ 45.1    │ ↓     │ Watch    │ —                 │ —   │
  │ SAP      │ +37.1%     │ 46.4    │ ↓     │ Watch    │ −1.4% Tue         │ 371 │
  │ WKL      │ +37.1%     │ 70.4    │ ↑     │ Hold     │ FR, RSI > 70      │ 201 │
  │ REL      │ +28.7%     │ 67.6    │ ↑     │ Watch    │ FR, RSI > 65      │ 354 │
  │ ZOE      │ +22.9%     │ 58.4    │ ↑     │ Hold     │ MACD now bullish  │ —   │
  │ KLR      │ +18.6%     │ 46.4    │ ↓     │ Watch    │ < 2,900p line     │ 61  │
  │ GSK      │ −2.1%      │ 46.5    │ ↓     │ Watch    │ 1p under SMA50    │ 46  │
  │ EDEN     │ −4.3%      │ 54.7    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −14.0%     │ 42.9    │ ↓     │ Watch    │ −1.5% Tue         │ —   │
  │ BIRK     │ −14.8%     │ 38.6    │ ↓     │ EXIT     │ RSI 39            │ 237 │
  │ ADBE     │ −17.6%     │ 39.7    │ ↓     │ Watch*   │ < $230.20 stop    │ 14  │
  │ PRX      │ −17.7%     │ 59.3    │ ↑     │ Hold     │ > SMA50, > €33.03 │ —   │
  │ LULU     │ −18.7%     │ 39.1    │ ↓     │ EXIT     │ < $96 trigger     │ 49  │
  │ FLUT     │ −22.1%     │ 50.2    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −39.3%     │ 42.7    │ ↓     │ Watch*   │ < $60.85 stop     │ 130 │
  │ ERO      │ −42.3%     │ 36.3    │ ↓     │ Watch*   │ < $31.50 stop     │ 31  │
  │ ORCL (S) │ +23.6%     │ 56.4    │ ↑     │ Hold     │ trend up (bad)    │ 594 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop or floor is broken, so the sale is still recommended.
  All rows on Tue 12-22 closes (direct Yahoo). EDEN, ZOE, ACN, FLUT, QXO-PB and now PRX have no MF rank.
  **MF ranks moved tonight** because the monthly universe and fundamentals refresh re-ran on 12-22 (for example ADBE 23 → 14,
  ERO 71 → 31, LULU 35 → 49, WKL 148 → 201, REL 288 → 354, and PRX dropped out). This is a data refresh, not an error.
  Changes vs Monday night: **ADBE Exit → Watch*** (MACD crossed to bullish, but $205.89 is still far under the $230.20
  stop). **PRX Watch → Hold** (€33.86 is back above its €33.55 SMA50). **ZOE Watch → Hold** (MACD turned bullish).
  **WKL RSI 70.4** is overbought (still Hold, because the position is under 20%). **REL RSI 67.6.** GSK closed 1.4p under its SMA50.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK/REL 9.5%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.0% | Healthcare (GSK, ZOE, IQV) 21.0% | Info services (REL, WKL) 18.2% |
                   Consumer (LULU, SFM, BIRK) 15.7% | Industrials (QXO-PB, KLR) 7.5% | Fintech EDEN 6.8% | Internet/SOTP PRX 6.1% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.8% | USD 35.2% | GBp 21.0% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Tue 12-22 closes and tonight's FX
  (commission $5 ≈ €4.67). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover.** ORCL −2.4% to $118.06 but still above its $117.57 SMA50 with a bullish MACD (RSI 56.4).
    The short is +$182 (+€170, +23.6%). Covering nets ≈ +€130 after CGT (€36) and commission. If you keep it, the stop
    is ~$128.2 (close + 1.5×ATR $6.75).
  LULU: **Full Exit**, sell all 18 (mechanical Exit; $91.71 is below the $96 trigger). Expected proceeds: ~$1,651
    (~€1,542). Realized ≈ −€360. No CGT.
  BIRK: **Full Exit**, sell all 25 (RSI 38.6, below SMA50, MACD bearish). Expected proceeds: ~$683 (~€638).
    Realized ≈ −€116. No CGT.
  ADBE: **Full Exit on the broken $230.20 stop**, sell all 5. The mechanical signal eased to Watch on a bullish MACD
    cross, and its MF rank improved to 14, but $205.89 is still 11% under the stop. Expected proceeds: ~$1,029 (~€962).
    Realized ≈ −€210. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($48.67). Expected proceeds: ~$487 (~€455). Realized ≈ −€299. No CGT.
  ERO: **Full Exit**, $20.09 is under the $31.50 stop. Expected proceeds: ~$603 (~€563). Realized ≈ −€417. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€25.39). Expected proceeds: ~€1,143. Realized ≈ −€56.
  The six full exits total ~€5,303 gross (32% of the long book), for about −€1,458 realized. With the ORCL put's −€982,
    the carry-forward loss comfortably covers the gains from the free rides, the NBIS put or the ORCL cover.
  PRX: Hold. Now above both the €33.03 line and its SMA50; sell only on a close back below €33.03.
  SAP: Hold all 7 with a stop at ~€180.2 (close − 1.5×ATR €4.87).
  ACN: Hold. RSI 45.1, below its SMA50; the free ride leaves only 1 share.
  FLUT: Watch, no action. One share is worth ~€67, so a $5 commission would be ~7%.
  KLR: **Optional.** 2,868p is below the 2,900p sell-all-10 line, but all 10 shares are free-ridden and at ~€343 the
    commission is ~1.4%, above the 1% minimum-trade rule. Sell only if it breaks lower (stop ~2,737p).

  NBIS put: NBIS fell −6.4% again to $93.03, now only $3.03 out of the money on the $90 strike. The contract last traded
    at $22.12 (9 contracts; ~€2,066, 4.3× the €479 cost). Closing at ~$22 nets ≈ +€1,249 after CGT (~€333) and commission.
    One contract, all or nothing. **Lean close** with a limit near the last trade. NBIS has fallen 12% in two sessions;
    a bounce like 12-17's +9% would take ~€300 off this mark.
  PLTR put: **Write-off, hold.** Last trade $1.39 (~€130, 18% of the €715 cost), 87 days left, PLTR $205.75. Selling
    recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. SAP, KLR, FLUT, SFM, ERO and ADBE have
  bullish MACDs but sit below their SMA50.

  ── NEW POSITIONS ──────────────────────────────────────
  HPQ:  Enter at ~$31.78, 33 shares ≈ €980 — Turso 5/5, MF#37
        Stop: $29.72 | Size: €1,000
  REP:  Enter at ~€28.04, 35 shares ≈ €981 — Turso 5/5, MF#50
        Stop: €26.79 | Size: €1,000
  CON:  Enter on a pullback to ~€75.00 (RSI 66.5 is extended) — Turso 5/5, MF#117
        Stop: €72.65 | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€5,303. HPQ already had a live Pending
  Trade Idea card, so the recorder skipped it; REP and CON got new cards tonight.
  **MU and IAG dropped off the screen:** Turso downgraded both to a technical "Hold" rating (MU −3.3% to $773.92, now
  below its SMA50; IAG MACD still bearish). Their open cards stay until they expire. MONY slipped to 4/5 (it no longer passes
  the Magic Formula after the refresh, MF#43) with RSI 69.7.

INVESTMENT OPPORTUNITIES
  5/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula pass, P/E 11.9, EY 10.6%, ROIC 32.6% | MF#37
  Entry: ~$31.78 | Stop: $29.72 (1.5×ATR $1.37) | Size: €1,000 (33 sh) | RSI: 59.5 | MACD: Bullish
  Conviction: MF#37; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 57.
  Portfolio fit: Tech is 21.0% and would fall to ~16% if the ADBE exit goes through, so there is room. +2.2% Tuesday, 5.6%
  above its $30.11 SMA50. A low-multiple cash-return name, not an AI bet. Adds USD.

  5/5 · REP (STOXX 600, Energy — Repsol) — Magic Formula pass, P/E 5.3, EY 27.0%, ROIC 18.5% | MF#50
  Entry: ~€28.04 | Stop: €26.79 (1.5×ATR €0.83) | Size: €1,000 (35 sh) | RSI: 51.0 | MACD: Bullish
  Conviction: MF#50; Magic Formula pass; bullish MACD; RSI healthy at 51.
  Portfolio fit: The book has no energy exposure, so this diversifies, and it is in EUR (no FX). It sits just above its
  €27.71 SMA20 but under its €28.75 SMA50. For confirmation, wait for a close above €28.75. Oil-price risk.

  5/5 · CON (STOXX 600, Consumer Discretionary — Continental) — Magic Formula pass, P/E 18.2, EY 12.0%, ROIC 15.1% | MF#117
  Entry: ~€75.00 pullback (last €77.56) | Stop: €72.65 (1.5×ATR €1.57) | Size: €750 | RSI: 66.5 | MACD: Bullish
  Conviction: MF#117; Magic Formula pass; bullish MACD; RSI healthy at 67.
  Portfolio fit: Auto parts/tyres in EUR. The consumer bucket (15.7%) shrinks a lot if LULU/BIRK/SFM go. It is 8.6% above its
  €71.45 SMA50 with RSI 66.5, so this is a watch candidate. Enter near the €73.80 SMA20 / ~€75.

  Skipped: **EQNR** (5/5, MF#34, energy): its 39% earnings yield looks distorted (NOK price vs USD reporting), and it is below its
  SMA50, so REP is the cleaner energy pick. **AUTO**, **WSE**, **BAMNB**, **WISE**, **GTT**, **COST**, **CKN** are 4/5
  (ranked, no MF pass). WISE (68.2) and BAMNB (66.0) are extended.

FREE RIDE OPPORTUNITIES
  WKL: Sell 11 of 15 shares at €97.42 → ~€1,072 proceeds covers cost basis (€1,066)
  Free position: 4 shares at zero effective cost | Current value: ~€390
  Status: **Execute now.** RSI 70.4 is overbought (no formal Trim signal, because the weight is 8.7%). The rise to €97.42
    means 11 shares now cover the cost instead of 12. Nets ~€1,006 after CGT (~€61) and commission.

  REL: Sell 32 of 40 shares at 3,327p → ~£1,065 (~€1,273) proceeds covers cost basis (~£1,034 / €1,236)
  Free position: 8 shares at zero effective cost | Current value: ~€318
  Status: **Lean execute.** RSI 67.6 is above 65 (+28.7%). Nets ~€1,208 after CGT (~€60) and commission. MACD is still
    bearish, so momentum is not confirmed.

  IQV: ✅ Already free-ridden (3 shares, ~€762).
  KLR: ✅ Already free-ridden (10 shares, ~€343).
  ACN (sell 5 of 6) and SAP (sell 6 of 7) leave 1 free share each. ZOE (+22.9%) is close to the 25% line (sell 13 of 15
  would leave 2). GSK is under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - The bearish overlay (2 puts + ORCL short) is ~€2,366, 11% of net value, and most of it is the NBIS put, now $3 from
    the money. A sharp NBIS bounce would hit the mark fast.
  - Six standing full-exit signals (~€5,303, 32% of the long book) remain unexecuted, and no stop orders are in place on
    any position.
  - Turso still shows the expired ORCL put as open. Until it's closed from the statement, Turso-derived options totals
    include a dead €982 row at zero value.
  - Row-level data quality: no rows auto-recovered tonight. Holdings affected: ACN and ZOE (EU fundamentals, "no
    sa_prefix") and QXO-PB (US fundamentals), each at 35 consecutive failures (NEEDS MANUAL REVIEW), which is why they
    have no MF rank. The other persistent failures are Nordic/EU fundamentals and crypto rows.
  - Price timing: Turso US is on Mon 12-21 (Tuesday's US bars land at the 07:17 refresh). UK/EU reached 12-22 only partway
    through this run, so tonight's figures come from Yahoo.

NEXT ACTIONS
  1. NBIS put: check the real bid; lean close with a limit near $22 (≈ +€1,249 net).
  2. WKL: take the free ride, sell 11 of 15 (≈ €1,006 net). REL: lean take it too, sell 32 of 40 (≈ €1,208 net).
  3. ORCL short: cover all 5 (≈ +€130 net), or set a stop at ~$128.2.
  4. LULU, BIRK: sell all (≈ −€476 realized together).
  5. ADBE, SFM, ERO, EDEN: execute the standing stop/floor exits (~€3,122 together, ≈ −€982).
  6. New ideas: HPQ €1,000 at ~$31.78; REP €1,000 at ~€28.04 (better after a close above €28.75); CON €750 only on a dip
     to ~€75. Approve or reject the Pending Trade Idea cards (MU and IAG fell off the screen).
  7. Close the expired ORCL $120 put in Turso from the IBKR statement (−€982 realized).
════════════════════════════════════════════════════════
