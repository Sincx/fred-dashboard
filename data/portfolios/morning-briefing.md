════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-10
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: run at ~09:00 CET on Thu 12-10. This is the delayed 12-09 23:30 slot (app closed at the scheduled time).
The last briefing ran at 20:15 CET on 12-09. Turso check: no new trades or cash_ledger entries for trading-portfolio
since 10-01, so this is not a duplicate. The difference from last night is the **US 12-09 closes** (ADBE results day).
Pipeline health: **OK, all tracked tasks healthy.** refresh-technicals is running again, so Turso holds US/UK/EU 12-09
closes for every holding. Every figure below comes from Turso (trading_portfolio_turso_view.py), not a direct pull.
UK/EU prices are the same 12-09 closes as last night. EU markets had only just opened at run time.
FX: EUR/USD 1.0875 (was 1.0818) | GBP/EUR 1.1983 (was 1.1990).
Options: ORCL and PLTR puts use the options-MTM marks in Turso (trailing vol 63.5% / 65.6%). NBIS is still a hand
Black-Scholes mark at 80% vol, because its Turso row lacks strike/expiry/type.
Row-level data quality: check_data_quality.py printed nothing in 10 minutes and was stopped. This is the same hang
seen on 12-09 and 09-29, so the row-level results are unknown. Known holding gaps are unchanged: EDEN/ZOE/FLUT/QXO-PB
have no MF rank.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€22,990 (estimated: long equity €17,238 + options ~€3,603 + ORCL short unrealized +€254 + cash €1,895)
                    **−€366 vs €23,356 on 12-09**, almost all from options (−€350). NBIS +8.2% to $100.11 (put −€248).
                    ORCL +2.2% to $99.35 (put −€211). The PLTR put was +€107, mostly from a higher vol input (65.6% vs 53.9%).
                    Long equity was flat (−€4): ADBE −5.7%, IQV −2.0%; LULU +3.7%, QXO-PB +2.7%, ERO +1.1%.
  Available Cap:    €1,895.31 cash
  Best Performer:   ACN +62.6% (IQV +59.0%, SAP +41.3%, WKL +33.1%)
  Worst Performer:  ERO −35.7% (SFM −35.5%, FLUT −23.3%, PRX −22.0%)
  Largest Position: GSK (9.7% of long book; LULU 9.6%, REL 9.3%, WKL 8.2%, ACN 8.0%, SAP 7.8%)
  FX:               EUR/USD 1.0875 | GBP/EUR 1.1983 | all holdings on 12-09 closes

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ ACN      │ +62.6%     │ 56.1    │ ↑     │ Hold     │ earnings 12-17    │ 77  │
  │ IQV      │ +59.0%     │ 49.6    │ ↓     │ Watch    │ slipped < SMA50   │ 701 │
  │ SAP      │ +41.3%     │ 47.4    │ ↓     │ Watch    │ —                 │ 425 │
  │ WKL      │ +33.1%     │ 67.7    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +28.9%     │ 73.9    │ ↑     │ Hold     │ overbought; FR    │ 288 │
  │ ZOE      │ +22.5%     │ 60.8    │ ↑     │ Hold     │ —                 │ —   │
  │ KLR      │ +22.2%     │ 51.1    │ ↓     │ Watch    │ > 2,900p          │ 57  │
  │ GSK      │ +2.9%      │ 61.6    │ ↑     │ Hold     │ —                 │ 47  │
  │ BIRK     │ +1.3%      │ 40.8    │ ↓     │ Watch    │ Exit cleared      │ 268 │
  │ EDEN     │ −5.8%      │ 46.4    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −6.0%      │ 50.2    │ ↑     │ Hold     │ back > SMA50      │ —   │
  │ LULU     │ −11.7%     │ 44.0    │ ↓     │ Watch    │ Exit cleared      │ 35  │
  │ ADBE     │ −16.7%     │ 33.0    │ ↓     │ EXIT     │ results; AH −3.7% │ 23  │
  │ PRX      │ −22.0%     │ 47.4    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −23.3%     │ 42.8    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −35.5%     │ 46.5    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −35.7%     │ 36.9    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +35.7%     │ 38.7    │ ↓     │ Hold     │ earnings 12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended. P&L% uses the
  reconciled real fills. All rows are on 12-09 closes. MF# is the full-universe rank from Turso; ACN's comes from the
  US listing. ORCL (S) is the short: the script's mechanical "Exit" (RSI < 40, below SMA50, MACD bearish) is a bearish
  reading, which means the short is working, so it shows here as Hold.
  Changes vs 12-09 (US moved from 12-08 to 12-09 closes):
  - **ADBE is back to a mechanical Exit.** It closed at $208.10 (−5.7%) into its results, with RSI 33.0, below SMA50
    ($238.41) and MACD bearish. It then fell to **$200.49 after hours (−3.7%)**. What the results said wasn't checked.
  - **LULU Exit cleared → Watch.** $99.64 (+3.7%), RSI 44.0. It's still below SMA50 ($102.21) with MACD bearish.
  - **BIRK Exit cleared → Watch.** $32.50, RSI 40.8, 0.8 points above the Exit line.
  - **IQV slipped back below SMA50** ($260.69 vs $264.00, −2.0%), so Hold → Watch. MACD is still bullish.
  - **QXO-PB back above SMA50** ($36.02 vs $35.89, +2.7%), so Watch → Hold.
  - ORCL $99.35 (+2.2%). NBIS $100.11 (+8.2%). PLTR $188.41 (+2.2%).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.7%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.4% | Healthcare (GSK, ZOE, IQV) 20.6% | Info services (REL, WKL) 17.5% |
                   Consumer (LULU, SFM, BIRK) 16.7% | Industrials (QXO-PB, KLR) 7.8% | Fintech EDEN 6.5% | Internet/SOTP PRX 5.6% |
                   Materials ERO 3.6% | iGaming FLUT 0.4%
  Currency split:  EUR 42.8% | USD 36.3% | GBp 21.0% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  Recommendations only; nothing has been executed. Proceeds use 12-09 closes at today's FX (commission $5 ≈ €4.60).
  No Trim signals: no position is ≥20% weight, so the Trim rule can't fire.

  ADBE: **Full Exit (mechanical Exit, plus the $230.20 stop broken since 12-01).** Expected proceeds: ~$1,041 at the
    12-09 close (~€952), ~$1,002 (~€917) at the $200.49 after-hours print. Realized ≈ −€197 / −€232 after commission. No CGT.
  ERO: **Full Exit**, $9.11 under the $31.50 stop (RSI 36.9). Expected proceeds: ~$672 (~€613). Realized ≈ −€347. No CGT.
  PRX: **Full Exit on the €33.03 line** (€32.01). Expected proceeds: ~€956. Realized ≈ −€276. No CGT.
    A close back above €33.03 would withdraw this.
  SFM: **Full Exit on the stop** ($60.85, broken since 10-29). $51.69. Expected proceeds: ~$517 (~€471). Realized ≈ −€266.
  EDEN: **Full Exit on the floor rule** (€25.00, below €25.77 since 11-17). Expected proceeds: ~€1,120. Realized ≈ −€73.
    A close back above €25.77 would withdraw this.
  LULU: **Exit withdrawn → Watch.** It bounced to $99.64 (RSI 44). Sell all 18 (~€1,645, ≈ −€223) on a close back
    below ~$96 with RSI < 40.
  BIRK: **Exit withdrawn → Watch** (RSI 40.8). Sell all 25 (~€742, ≈ break-even) on a close below ~$32 with RSI < 40.
  FLUT: Watch, no action. One share worth ~€65; a flat $5 commission would be ~7%.

  ORCL put: **Bank it (lean), your call.** ORCL $99.35, $20.65 in the money, 8 days to the 12-18 expiry. Turso mark
    $20.63/sh (~€1,897, 1.9× the €982 cost), which is almost pure intrinsic value. Closing nets ≈ +€719 after CGT (~€192)
    and commission, down from ≈ +€885 last night as ORCL bounced +2.2%. Results on 12-14 fall four days before expiry.
    A rebound to $110 would cut the put's value by about half.
  NBIS put: NBIS $100.11 (+8.2%), now $10.11 out of the money. Hand mark ~$15.85/sh (~€1,457, 3.0× the €479 cost) at
    80% vol, 189 days left. Closing nets ≈ +€768 after CGT (~€205) and commission. Check the real bid; there's a case
    for taking half the gain off.
  PLTR put: Hold, or treat it as a write-off. Turso mark $2.70/sh (~€248) at 65.6% vol, 35% of the €715 cost, 99 days.
    PLTR is $188.41, above SMA50. The thesis needs PLTR to fall ~34% by March.
  ORCL short: Hold. Unrealized +$276 (+€254, +35.7%). The cover line is still a close above ~$130.03. Tightening it to
    ~$110 (close + 1.5×ATR $7.07) before the 12-14 results would protect most of the gain.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No name combines RSI 35–50, price above SMA50 and a bullish MACD. QXO-PB is closest (RSI 50.2, just
  above SMA50, MACD bullish), but it is a preferred share at −6% and doesn't need adding.

  ── NEW POSITIONS ──────────────────────────────────────
  IAG:  Enter at ~456.5p (RSI 59.0, above SMA50, MACD bullish) — Turso screen 5/5, MF#16
        Stop: 443.1p | Size: €1,000
  NEM:  Enter at ~$114.58 (RSI 56.2, 2.1% above SMA50, MACD bullish) — Turso screen 5/5, MF#18 (new today)
        Stop: $107.92 | Size: €1,000
  CTSH: Enter at ~$63.59 (RSI 51.8, 0.6% above SMA50, MACD bullish) — Turso screen 5/5, MF#78
        Stop: $59.85 | Size: €1,000
  Cash of €1,895 covers one of these. The five recommended exits would add ~€4,100. NEM was recorded as a new Pending
  Trade Idea. IAG and CTSH already have live cards (the recorder skipped them as duplicates). IAG's card dates from
  11-26 and expires around now, so approve or reject it today.

INVESTMENT OPPORTUNITIES
  5/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2,
        EY 20.1%, ROIC 27.5% | MF#16
  Entry: ~456.5p | Stop: 443.1p (1.5×ATR ~8.9p) | Size: €1,000 | RSI: 59 | MACD: Bullish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bullish MACD; RSI healthy at 59.
  Portfolio fit: Industrials are only 7.8% and GBp is 21%, so it adds a cheap cyclical away from the USD-heavy picks.
  Airline exposure (fuel, demand).

  5/5 · NEM (S&P 500, Materials — Newmont) — Magic Formula pass, P/E 12.4, EY 13.8%, ROIC 29.4%, yield 1.0% | MF#18
  Entry: ~$114.58 | Stop: $107.92 (1.5×ATR $4.44) | Size: €1,000 | RSI: 56 | MACD: Bullish
  Conviction: MF#18; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 56.
  Portfolio fit: Materials is 3.6% (ERO only, and ERO is a recommended exit), so NEM would replace it with a
  higher-quality miner. Gold has little correlation with the software/consumer names. Adds USD. +5.8% over 5 days,
  so a pullback toward the ~$108 SMA20 would be a better entry.

  5/5 · CTSH (S&P 500, Technology — Cognizant) — Magic Formula pass, P/E 11.9, EY 12.1%, ROIC 17.2%, yield 2.0% | MF#78
  Entry: ~$63.59 | Stop: $59.85 (1.5×ATR $2.49) | Size: €1,000 | RSI: 52 | MACD: Bullish
  Conviction: MF#78; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 52.
  Portfolio fit: Tech is 21.4%. Treat it as an ADBE replacement (cheaper, services rather than software); without the
  ADBE sale, tech would reach ~26%. Adds USD.

  Also considered: **BMY** (5/5, MF#54; RSI 51, bullish, but healthcare is 20.6% and would hit ~25%. Its 12-03 card is
    still live), **BAMNB** (5/5, MF#36; RSI 67, extended), **STR** (5/5, MF#38; RSI 64), **GAMA** and **IMB** (5/5; RSI
    69–70, near overbought), **AUTO** and **MO** (4/5, no pass). **CF and APA (12-02 picks) still have live cards that should
    be rejected**: both failed live TA on 12-09.

FREE RIDE OPPORTUNITIES
  REL: Sell 32 of 40 shares at 3,332p → ~€1,278 proceeds covers cost basis (€1,239)
  Free position: 8 shares at zero effective cost | Current value: ~€319
  Status: Execute recommended — RSI 73.9, overbought. There's no formal Trim signal because weight is 9.3%, under 20%.
  Nets ~€1,213 after CGT (€60) and commission, so cost is covered before tax only.

  WKL: Sell 12 of 15 shares at €94.32 → ~€1,132 proceeds covers cost basis (€1,063)
  Free position: 3 shares at zero effective cost | Current value: ~€283
  Status: Execute recommended (lean) — RSI 67.7, above 65 and nearing overbought. Nets ~€1,068 after CGT (€59)
  and commission, which covers cost after tax too.

  ACN: Sell 4 of 6 shares at €229.40 → ~€918 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€459
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 56.1). Earnings 12-17. Nets ~€839 after CGT (€74).

  SAP: Sell 5 of 7 shares at €193.22 → ~€966 proceeds covers cost basis (€957)
  Free position: 2 shares at zero effective cost | Current value: ~€386
  Status: Monitor — RSI 47.4, below SMA50. Nets ~€902 after CGT (€59), covering cost before tax only.

  IQV: ✅ Already free-ridden (3 shares, ~€719).
  KLR: ✅ Already free-ridden (10 shares, ~€352).
  ZOE (+22.5%) and GSK don't qualify (P&L under 25%).

PORTFOLIO RISKS TO WATCH
  - The bearish overlay is still the biggest swing factor. The 3 puts plus the ORCL short are worth ~€3,857, 17% of net
    value, and gave back €361 overnight as ORCL and NBIS bounced. The ORCL put (~€1,897) expires 12-18, four days after
    ORCL's 12-14 results.
  - ADBE will likely open below its close after the results (AH $200.49). Five standing exits total ~€4,112 gross, 24%
    of the long book, for about −€1,159 realized (no CGT).
  - Results on 12-14 (ORCL) and 12-17 (ACN).
  - 11 of 17 longs are below SMA50. Only 3 (ADBE, LULU, BIRK) have a bearish MACD.
  - Data: row-level data quality is unknown (check_data_quality.py hangs). No stop orders are in place on any position.

NEXT ACTIONS
  1. ADBE: sell all 5 at the open (≈ −€197 to −€232). It's a mechanical Exit, the stop has been broken since 12-01, and it
     fell after hours on its results.
  2. ORCL put: bank ≈ €719 net before the 12-14 results rather than holding into the 12-18 expiry. NBIS put: check the
     real bid (≈ €768 net at the 80% mark).
  3. ERO, PRX, SFM, EDEN: execute the standing-rule exits (~€3,160 together, ≈ −€962).
  4. REL: take the free ride (sell 32 of 40 at RSI 73.9). WKL: take it too (sell 12 of 15, covers cost after tax).
  5. New ideas (€1,000 each; cash covers one now): IAG ~456.5p first (card expiring), then CTSH ~$63.59 if ADBE is sold,
     then NEM on a pullback toward ~$108–110. Reject the CF and APA cards.
  6. LULU and BIRK: sell on a close below ~$96 / ~$32 with RSI < 40. ACN results 12-17: reassess its free ride after them.
════════════════════════════════════════════════════════
