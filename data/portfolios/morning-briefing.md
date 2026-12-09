⚠ PIPELINE HEALTH WARNING ⚠
STALE/ERROR: refresh-technicals: stale — last successful signal 181h ago
STALE/ERROR: options-mark-to-market: stale — last successful signal 181h ago
STALE/ERROR: crypto-prices: stale — last successful signal 181h ago
STALE/ERROR: magic-formula-screen: stale — last successful signal 179h ago
STALE/ERROR: filings-refresh: stale — last successful signal 179h ago
Figures below may be based on stale data — verify before acting on any recommendation.
(Holdings and the three picks below were re-priced live from yfinance, so they're current. The Turso screen
ratings, MF ranks and synced wiki price cells are still on Turso's 12-01 (US/EU) / 12-02 (UK) rows.)

════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-09
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: run at 20:15 CET on Wed 12-09, the first briefing since the 12-02 run (00:13 CET 12-03). The 12-03 to 12-08
slots didn't run, and refresh-technicals hasn't run since ~12-02 either. That makes 7.5 days of no Turso prices.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01. Not a duplicate run.
Prices: direct yfinance pull. **UK/EU on Wed 12-09 closes. US on Tue 12-08 closes**: the US market was still open
at run time, so today's US prints are intraday and quoted separately where they matter (ADBE −5.4% intraday).
TA from the pipeline's own indicators.py on those bars.
FX: EUR/USD 1.0818 (was 1.0841) | GBP/EUR 1.1990 (was 1.2001).
Options: Black-Scholes with options_pricing.py functions on 12-08 underlyings and trailing vol. NBIS is still a hand mark at 80% vol.
Row-level data quality: check_data_quality.py printed nothing and was killed at the 15-minute timeout. This is the same hang
seen on 09-29, so the row-level results are unknown. Known holding gaps are unchanged: ACN-EU/ZOE/EDEN/FLUT/QXO-PB have no MF rank, and the NBIS option row
lacks strike/expiry/type.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€23,356 (estimated: long equity €17,242 + options ~€3,953 + ORCL short unrealized +€265 + cash €1,895)
                    **+€1,324 vs €22,032 on 12-02, over five US sessions and six UK/EU sessions.** Options +€1,018:
                    ORCL fell to $97.18 (−9.4% on 12-04 alone; cause not checked), so the ORCL put is now $22.82 in the
                    money (+€791). NBIS fell to $92.54 (put +€269). The PLTR put was −€41. ORCL short +€47.
                    Long equity +€259: REL +6.2%, WKL +5.1%, ACN +6.8%, ZOE +6.1%, PRX +3.9%, KLR +3.2%, GSK +2.6%;
                    LULU −7.5% (earnings week), BIRK −4.9%, ADBE −1.0%.
  Available Cap:    €1,895.31 cash
  Best Performer:   ACN +62.6% (IQV +62.3%, SAP +41.3%, WKL +33.1%)
  Worst Performer:  ERO −36.4% (SFM −36.1%, FLUT −22.6%, PRX −22.0%)
  Largest Position: GSK (9.7% of long book; LULU 9.3%, REL 9.3%, WKL 8.2%, ACN 8.0%, SAP 7.8%)
  FX:               EUR/USD 1.0818 | GBP/EUR 1.1990 | UK/EU on Wed 12-09 closes, US on Tue 12-08 closes

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ ACN      │ +62.6%     │ 56.1    │ ↑     │ Hold     │ earnings 12-17    │ 77  │
  │ IQV      │ +62.3%     │ 55.5    │ ↑     │ Hold     │ back > SMA50      │ 701 │
  │ SAP      │ +41.3%     │ 47.4    │ ↓     │ Watch    │ Exit cleared      │ 425 │
  │ WKL      │ +33.1%     │ 67.7    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +28.9%     │ 73.9    │ ↑     │ Hold     │ overbought; FR    │ 288 │
  │ ZOE      │ +22.5%     │ 60.7    │ ↑     │ Hold     │ MACD now bullish  │ —   │
  │ KLR      │ +22.2%     │ 51.1    │ ↓     │ Watch    │ back > 2,900p     │ 57  │
  │ GSK      │ +2.9%      │ 61.6    │ ↑     │ Hold     │ —                 │ 47  │
  │ BIRK     │ +0.2%      │ 38.7    │ ↓     │ EXIT     │ new, day 1        │ 268 │
  │ EDEN     │ −5.8%      │ 46.4    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −8.5%      │ 45.9    │ ↓     │ Watch    │ < SMA50           │ —   │
  │ ADBE     │ −11.7%     │ 40.6    │ ↓     │ Watch*   │ earnings TODAY    │ 23  │
  │ LULU     │ −14.8%     │ 37.5    │ ↓     │ EXIT     │ new, post-results │ 35  │
  │ PRX      │ −22.0%     │ 47.1    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −22.6%     │ 44.1    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −36.1%     │ 44.9    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −36.4%     │ 35.5    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +37.1%     │ 36.3    │ ↓     │ Hold     │ earnings 12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended. P&L% uses the
  reconciled real fills. US rows are on Tue 12-08 closes. Earnings dates are Yahoo's calendar. MF# is the full-universe rank
  (Turso, unchanged since 12-01 because magic-formula-screen is stale). ACN's comes from the US listing.
  Changes vs 12-02:
  - **New mechanical Exits: LULU and BIRK.** LULU $96.12: RSI 37.5, below SMA50 ($102.15), MACD bearish. It gapped −5.5% on
    12-07, then traded ~2× normal volume on 12-08 and again today (intraday $96.04, flat) around its results. What the
    results said wasn't checked. BIRK $32.14: RSI 38.7, below SMA50 ($34.33), MACD bearish. It's bouncing to $32.47 intraday.
  - **Exits cleared: SAP, PRX, ERO, ADBE (for now).** SAP €193.22: MACD turned bullish and RSI is 47.4, so the trim
    recommended on 12-02 is withdrawn. Still below SMA50 (€199.35) and above the €176.9 sell-all line. PRX and ERO MACDs
    turned bullish, but their standing lines are still broken. ADBE closed 12-08 at $220.58 (RSI 40.6). It is −5.4% to
    $208.67 intraday before tonight's results, which would put RSI back under 40.
  - **KLR closed back above 2,900p** (2,934p, +2.7%) for the first time after nine-plus closes below, so the 12-02
    sell-the-free-shares call is withdrawn.
  - **IQV back above SMA50** ($266.06 vs $264.17), MACD bullish → Hold. **ZOE MACD turned bullish** → Hold.
  - **REL RSI 73.9**, the first overbought reading in the book since October. That makes its free ride executable (see below).
  - ORCL short: RSI 36.3 on $97.18, MACD bearish. The short is now +37.1%.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.7%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.7% | Healthcare (GSK, ZOE, IQV) 20.7% | Info services (REL, WKL) 17.5% |
                   Consumer (LULU, SFM, BIRK) 16.3% | Industrials (QXO-PB, KLR) 7.7% | Fintech EDEN 6.5% | Internet/SOTP PRX 5.6% |
                   Materials ERO 3.6% | iGaming FLUT 0.4%
  Currency split:  EUR 42.9% | USD 36.1% | GBp 21.0% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  Recommendations only; nothing has been executed. Proceeds use 12-09 (UK/EU) / 12-08 (US) closes at today's FX
  (commission $5 ≈ €4.62). No Trim signals: no position is ≥20% weight, so the Trim rule can't fire.

  ADBE: **Full Exit, before tonight's results if still possible.** The $230.20 stop has been broken since 12-01, and
    it's −5.4% intraday. Expected proceeds: ~$1,103 at the 12-08 close (~€1,020), ~$1,043 (~€964) at the intraday print.
    Realized ≈ −€140 / −€196 after commission. No CGT.
  LULU: **Full Exit (new mechanical Exit, the largest US holding).** Expected proceeds: ~$1,730 (~€1,599).
    Realized ≈ −€284 after commission. No CGT. If you'd rather confirm first: sell on a second close below ~$96 with RSI < 40.
  BIRK: **Full Exit (new mechanical Exit).** Expected proceeds: ~$804 (~€743), roughly break-even (≈ −€3 after commission).
    Today's bounce to $32.47 makes waiting one close for confirmation reasonable.
  ERO: **Full Exit**, $9.36 under the $31.50 stop (RSI 35.5; MACD turned bullish, so the mechanical Exit has cleared).
    Expected proceeds: ~$664 (~€614). Realized ≈ −€356 after commission. No CGT.
  PRX: **Full Exit on the €33.03 line** (€32.01, +2.1% today; mechanical Exit cleared). Expected proceeds: ~€960.
    Realized ≈ −€276 after commission. No CGT. A close back above €33.03 would withdraw this.
  SFM: **Full Exit on the stop** ($60.85, broken since 10-29). $51.21. Expected proceeds: ~$512 (~€473).
    Realized ≈ −€273 after commission. No CGT.
  EDEN: **Full Exit on the floor rule** (€25.00, below €25.77 since 11-17). Expected proceeds: ~€1,125.
    Realized ≈ −€73 after commission. No CGT. A close back above €25.77 would withdraw this.
  SAP: **trim withdrawn.** The mechanical Exit cleared (MACD bullish). Hold above the €176.9 sell-all line. Its free ride
    now qualifies (see below).
  KLR: **sale withdrawn.** It's back above 2,900p. It's already free-ridden: 10 shares worth ~€352 at zero cost.
  FLUT: Watch, no action. One share worth ~€66; a flat $5 commission would be ~7%.

  ORCL put: **Bank it (lean), your call. It's now worth 2.15× cost.** ORCL $97.18, $22.82 in the money, 10 days to expiry.
    Mark ~$22.81/sh (~€2,108) at 65.7% trailing vol, which is almost pure intrinsic value. Closing nets ≈ +€885 after CGT
    (~€237) and commission, up from ≈ +€260 on 12-02. Earnings 12-14 fall four days before the 12-18 expiry. ORCL is
    weak (RSI 36), so a post-earnings bounce could take back a large part of this. The close rule (a close above
    the $120 strike) is far away.
  NBIS put: NBIS $92.54 (12-08; $95.95 intraday), only $2.54 out of the money. Hand mark ~$18.44/sh (~€1,705, 3.6× the
    €479 cost) at 80% vol. The 113.7% trailing vol would give ~$26.68 (~€2,466). Closing at the 80% mark nets ≈ +€964 after
    CGT (~€257) and commission. 191 days left. Check the real bid; there is a case for taking half the gain off.
  PLTR put: Hold, or treat it as a write-off. Mark ~$1.52/sh (~€141) at 53.9% vol, 20% of the €715 cost, 101 days left.
    PLTR is $184.42, above SMA50. It's ~$5.73 at 80% vol. The thesis needs PLTR to fall ~32% by March.
  ORCL short: Hold. Unrealized +$287 (+€265, +37.1%). The cover line is still a close above ~$130.03. Consider tightening it
    to ~$107.8 (close + 1.5×ATR) ahead of the 12-14 results, so most of the gain is protected.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No name combines RSI 35–50, price above SMA50 and a bullish MACD. The closest are IQV and ACN (above
  SMA50, MACD bullish, RSI 55–56). Neither needs adding: both are already the top performers.

  ── NEW POSITIONS ──────────────────────────────────────
  IAG:  Enter at ~456.5p (RSI 59.0, 5.4% above SMA50, MACD now bullish live) — Turso screen 4/5 → 5/5 on live TA, MF#16
        Stop: 443.1p | Size: €1,000
  BMY:  Enter at ~$62.08 (RSI 49.9, 1.2% above SMA50, MACD bullish) — Turso screen 5/5, MF#54, Magic Formula pass
        Stop: $59.59 | Size: €1,000
  CTSH: Enter at ~$64.30 (RSI 53.7, 1.9% above SMA50, MACD bullish) — Turso screen 5/5, MF#78, Magic Formula pass
        Stop: $60.47 | Size: €1,000
  Cash of €1,895 covers one of these. The recommended exits above would add ~€6,500. CTSH was recorded as a new Pending
  Trade Idea. IAG and BMY already have live cards (the recorder skipped them as duplicates). **CF and APA (12-02 picks)
  have failed live TA:** both are below SMA50 with a bearish MACD (CF $116.58, RSI 44.5; APA $44.69, RSI 43.9). Their
  pending cards should be rejected, not approved.

INVESTMENT OPPORTUNITIES
  5/5 (live) · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2,
        EY 20.1%, ROIC 27.5% | MF#16
  Entry: ~456.5p | Stop: 443.1p (1.5×ATR 8.9p) | Size: €1,000 | RSI: 59 | MACD: Bullish (live; Turso's 11-30 row still bearish)
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation.
  Portfolio fit: Industrials are only 7.7% and GBp is 21%, so it adds a cheap cyclical away from the USD-heavy picks.
  Airline exposure (fuel, demand). Results ~02-26.

  5/5 · BMY (S&P 500, Healthcare — Bristol-Myers Squibb) — Magic Formula pass, P/E 13.8, EY 10.2%, ROIC 23.6%,
        yield 4.0% | MF#54
  Entry: ~$62.08 | Stop: $59.59 (1.5×ATR $1.66) | Size: €1,000 | RSI: 50 | MACD: Bullish
  Conviction: MF#54; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 51.
  Portfolio fit: healthcare is 20.7% and would rise to ~25%, at the cap. Enter after a sale or skip it. Adds USD. Results ~02-04.

  5/5 · CTSH (S&P 500, Technology — Cognizant) — Magic Formula pass, P/E 11.9, EY 12.1%, ROIC 17.2%, yield 2.0% | MF#78
  Entry: ~$64.30 | Stop: $60.47 (1.5×ATR $2.55) | Size: €1,000 | RSI: 54 | MACD: Bullish
  Conviction: MF#78; Magic Formula pass; bullish MACD; RSI healthy at 51.
  Portfolio fit: Tech is 21.7%. It would reach ~26% unless ADBE is sold, so treat it as an ADBE replacement (cheaper,
  services rather than software). Adds USD. Results ~02-03.

  Also considered: **WSE** (4/5, MF#2, no pass; RSI 59.6, bullish), **HPQ** (4/5, MF#30; RSI 54.8, bullish, but −2.7%
    intraday), **WISE.L** (4/5, MF#1; RSI 62.9, 7.6% above SMA50, extended), **ALFA.L** (4/5; RSI 57, bullish), **BBY.L**
    (RSI 71.2, overbought), **APP** and **AF** (MACD bearish live). The screen's ratings are on Turso's stale 12-01/11-30 rows.
    Every pick above was re-checked on live bars.

FREE RIDE OPPORTUNITIES
  REL: Sell 32 of 40 shares at 3,332p → ~€1,278 proceeds covers cost basis (€1,240)  ← newly qualifies
  Free position: 8 shares at zero effective cost | Current value: ~€320
  Status: Execute recommended — RSI 73.9, overbought. There's no formal Trim signal because weight is 9.3%, under 20%.
  Nets ~€1,213 after CGT (€60) and commission, so cost is covered before tax only.

  WKL: Sell 12 of 15 shares at €94.32 → ~€1,132 proceeds covers cost basis (€1,063)
  Free position: 3 shares at zero effective cost | Current value: ~€283
  Status: Execute recommended (lean) — RSI 67.7, above the 65 level and nearing overbought. Nets ~€1,068 after CGT (€59)
  and commission, which covers cost after tax too.

  ACN: Sell 4 of 6 shares at €229.40 → ~€918 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€459
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 56.1). Earnings 12-17. Nets ~€839 after CGT (€74),
  just short of cost after tax.

  SAP: Sell 5 of 7 shares at €193.22 → ~€966 proceeds covers cost basis (€957)  ← newly qualifies (2 free shares)
  Free position: 2 shares at zero effective cost | Current value: ~€386
  Status: Monitor — RSI 47.4, below SMA50. Nets ~€902 after CGT (€59), covering cost before tax only.

  IQV: ✅ Already free-ridden (3 shares, ~€738).
  KLR: ✅ Already free-ridden (10 shares, ~€352).
  ZOE (+22.5%) and GSK don't qualify (P&L under 25%).

PORTFOLIO RISKS TO WATCH
  - The bearish overlay is now the biggest swing factor. The 3 puts plus the ORCL short are worth ~€4,218, 18% of net value.
    The ORCL put alone is ~€2,108, 10 days from expiry, with ORCL results on 12-14 while the stock is weak (RSI 36).
    A rebound to $110 would cut the put's value by about half.
  - Seven recommended exits total ~€6,534 gross, 38% of the long book, for about −€1,405 realized (no CGT). Waiting has
    cost money on ERO, SFM and LULU, but helped PRX and SAP this week.
  - Results tonight (ADBE, −5.4% into the print) and on 12-14 (ORCL) and 12-17 (ACN).
  - 11 of 17 longs are below SMA50, although only 3 (ADBE, LULU, BIRK) now have a bearish MACD, down from 12 on 12-02.
  - Data: the pipeline has been dark for 7.5 days (refresh-technicals, options-MTM, MF screen, filings). Turso prices,
    MF ranks and the screen's own ratings are all stale. No stop orders are in place on any position.

NEXT ACTIONS
  1. ADBE: sell all 5 before tonight's results if you can (≈ −€140 to −€196). The stop has been broken since 12-01.
  2. ORCL put: bank ≈ €885 net now, rather than holding through the 12-14 results into the 12-18 expiry. NBIS put: check
     the real bid (≈ €964 net at the 80% mark).
  3. LULU and BIRK: new mechanical Exits. Sell (LULU ≈ −€284, BIRK ≈ flat) or wait for one confirming close.
     ERO, PRX, SFM, EDEN: execute the standing-rule exits (~€3,172 together, ≈ −€978).
  4. REL: take the free ride (sell 32 of 40 at RSI 73.9). WKL: take it too (sell 12 of 15, covers cost after tax).
  5. New ideas (€1,000 each; cash covers one now): IAG ~456.5p first, then CTSH ~$64.30 if ADBE is sold, then BMY
     ~$62.08 after a sale. Reject the CF and APA cards.
  6. Restart refresh-technicals and the rest of the pipeline. It has been stale since ~12-02, so Turso, the MF screen
     and the wiki price cells are a week old. ACN results 12-17: reassess its free ride after them.
════════════════════════════════════════════════════════
