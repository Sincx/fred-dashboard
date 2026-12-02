════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-02
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Wednesday's 23:30 slot, run at 00:13 CET on Thu 12-03. The last briefing was the 12-01 23:39 run.
Pipeline health: OK, all tracked tasks healthy. refresh-technicals is running again.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01.
Prices: all holdings on **Wed 12-02 closes** from a direct yfinance pull, with TA from the pipeline's own indicators.py.
Yahoo's daily 12-02 bar for the five Euronext/Xetra lines (SAP, EDEN, PRX, WKL, ZOE) came back with no close, so their
12-02 bar was built from 30-minute intraday data (last bar ≈ close). Treat those as approximate. Turso `prices` lags as usual:
US/EU on 12-01, UK on 11-30. Today's 07:17 refresh-technicals run fills that in, so the synced Last Price cells still show Turso's rows.
FX: EUR/USD 1.0841 (was 1.0861) | GBP/EUR 1.2001.
Options: Black-Scholes with options_pricing.py functions on 12-02 underlyings. NBIS is still a hand mark at 80% vol (see below).
Row-level data quality: check_data_quality.py was still running at write time (it's slow and retries every failing row).
The only holdings in the known gaps are ACN/ZOE fundamentals, QXO-PB fundamentals and the NBIS option mark. No price or TA figure here comes from Turso.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€22,032 (estimated: long equity €16,983 + options ~€2,935 + ORCL short unrealized +€218 + cash €1,895)
                    **+€91 vs €21,941 on 12-01.** Long equity +€107: IQV +3.5%, KLR +2.7%, WKL +2.1%, REL +2.1%,
                    GSK +1.4%, SFM +1.3%, ACN +1.0%; ZOE −1.4%, FLUT −1.2%, ERO −1.1%. ORCL short +€9 (ORCL −1.9% to $107.19).
                    Options −€26: the ORCL put +€131 and the NBIS put +€33, but the PLTR put −€190, mostly because its
                    trailing-vol input fell from 66.5% to 55.7% (PLTR itself only +1.8%). No cause was checked for any move.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +59.3% (ACN +52.2%, SAP +38.4%)
  Worst Performer:  ERO −37.4% (SFM −36.8%, FLUT −26.5%, PRX −25.0%)
  Largest Position: LULU (10.2% of long book; GSK 9.6%, REL 8.9%, WKL 7.9%, SAP 7.8%, ACN 7.6%)
  FX:               EUR/USD 1.0841 | GBP/EUR 1.2001 | all holdings on Wed 12-02 closes

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +59.3%     │ 51.1    │ ↓     │ Watch    │ $3.59 < SMA50     │ 701 │
  │ ACN      │ +52.2%     │ 50.0    │ ↑     │ Watch    │ FR live; 12-17    │ 77  │
  │ SAP      │ +38.4%     │ 39.3    │ ↓     │ EXIT     │ 2nd day < 40      │ 425 │
  │ WKL      │ +26.6%     │ 59.9    │ ↑     │ Watch    │ FR now qualifies  │ 146 │
  │ REL      │ +21.3%     │ 65.1    │ ↑     │ Hold     │ MACD now bullish  │ 288 │
  │ KLR      │ +18.5%     │ 41.9    │ ↓     │ Watch*   │ < 2,900p rule     │ 57  │
  │ ZOE      │ +15.4%     │ 48.8    │ ↑     │ Watch    │ MACD bearish      │ —   │
  │ BIRK     │ +5.4%      │ 44.9    │ ↓     │ Watch    │ just < SMA50      │ 268 │
  │ GSK      │ +0.3%      │ 59.4    │ ↑     │ Hold     │ MACD bullish      │ 47  │
  │ QXO-PB   │ −5.0%      │ 51.5    │ ↓     │ Watch    │ slipped < SMA50   │ —   │
  │ EDEN     │ −5.4%      │ 47.1    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ LULU     │ −7.9%      │ 48.1    │ ↑     │ Watch    │ earnings 12-08    │ 35  │
  │ ADBE     │ −10.8%     │ 38.9    │ ↓     │ EXIT     │ earnings 12-09    │ 23  │
  │ PRX      │ −25.0%     │ 37.9    │ ↓     │ EXIT     │ < €33.03 line     │ 596 │
  │ FLUT     │ −26.5%     │ 34.2    │ ↓     │ EXIT     │ 1 share           │ —   │
  │ SFM      │ −36.8%     │ 43.0    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −37.4%     │ 32.5    │ ↓     │ EXIT     │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +30.6%     │ 41.3    │ ↓     │ Watch    │ earnings 12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended. P&L% uses the
  reconciled real fills. Earnings dates are Yahoo's calendar, not confirmed with the companies. MF# is the full-universe
  rank. EDEN, ZOE, FLUT and QXO-PB have none. ACN's comes from its US listing: the EU line now returns null, and 77 is
  unchanged from the US lookup.
  Changes vs 12-01:
  - **SAP: mechanical Exit holds for a second session** (RSI 39.3, €189.14 ≈ −0.3%, below SMA50 €198.84, MACD bearish).
    That was the confirmation the 12-01 briefing asked for, so the 4-of-7 trim moves from "if it holds" to recommended.
  - **WKL: free ride qualifies** (P&L +26.6%, over the 25% threshold). €89.74 (+2.1%) clears the €88.60 trigger.
  - **REL: MACD turned bullish → Hold.** 3,137p (+2.1%), RSI 65.1, which is the highest in the book and nearing overbought.
  - **QXO-PB: slipped back under SMA50** ($36.40 vs $36.70) → Watch, though MACD is still bullish.
  - **IQV +3.5% to $261.15** (RSI 51.1), now $3.59 under SMA50. KLR +2.7% to 2,844p: the ninth straight close under
    2,900p, though RSI 41.9 means the mechanical Exit has cleared.
  - ADBE $222.81 (RSI 38.9), still $7.39 under the $230.20 stop. EDEN €25.10, €0.67 under the €25.77 floor.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 10.2%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.4% | Healthcare (GSK, ZOE, IQV) 20.3% | Consumer (LULU, SFM, BIRK) 17.5% |
                   Info services (REL, WKL) 16.8% | Industrials (QXO-PB, KLR) 7.9% | Fintech EDEN 6.7% | Internet/SOTP PRX 5.4% |
                   Materials ERO 3.6% | iGaming FLUT 0.4%
  Currency split:  EUR 41.8% | USD 37.7% | GBp 20.5% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  Recommendations only; nothing has been executed. Proceeds are at Wed 12-02 closes, with realized P&L at today's FX
  (commission $5 ≈ €4.61). No Trim signals: no position is ≥20% weight, so the Trim rule can't fire.

  SAP: **Trim 4 of 7 (~57%). The mechanical Exit is now confirmed for a second session.**
  Expected proceeds: ~€757; gain ~€210, CGT €44, commission ~€5, net ~€708. Keep 3 shares (~€567). Sell all on a close below €176.9.
  ADBE: **Full Exit.** Mechanical Exit, and $7.39 under the $230.20 stop. Earnings 12-09: selling first removes the event risk.
  Expected proceeds: ~$1,114 (~€1,028). Realized ≈ −€129 after commission. No CGT.
  ERO: **Full Exit.** RSI 32.5, below SMA50 ($31.05), MACD bearish; $9.71 under the $31.50 stop.
  Expected proceeds: ~$654 (~€603). Realized ≈ −€365 after commission. No CGT.
  PRX: **Full Exit**, on the mechanical signal and the €33.03 rule (€30.80, RSI 37.9).
  Expected proceeds: ~€924. Realized ≈ −€312 after commission. No CGT.
  SFM: **Full Exit on the stop** ($60.85, broken since 10-29). $50.65, RSI 43.0, below SMA50 ($58.13), MACD bullish.
  Expected proceeds: ~$507 (~€467). Realized ≈ −€277 after commission. No CGT.
  EDEN: **Full Exit on the floor rule** (below €25.77 since 11-17). €25.10, RSI 47.1, below SMA50 (€26.26), MACD bullish.
  Expected proceeds: ~€1,130. Realized ≈ −€69 after commission. No CGT. A close back above €25.77 would withdraw this.
  KLR: **Sell the 10 free shares: the 2,900p rule is still broken**, though the mechanical Exit has cleared (RSI 41.9).
  ~€341 gross; gain ~€53, CGT €11, net ~€326. Commission is ~1.4% of value, over the 1% guideline: a judgement call.
  IQV: no sale. Watch (RSI 51.1). The 3 free shares (~€723) are at zero cost.
  FLUT: mechanical Exit, no action. One share worth ~€62; a flat $5 commission would be ~7%.

  ORCL put: **Hold; the close rule has not fired. Banking it is now worth more than yesterday.** ORCL $107.19, $12.81 in the
    money. Mark ~$14.28/sh (~€1,317) at 63.2% trailing vol: 134% of the €982 cost, 16 days left. Closing nets ≈ +€260 after
    CGT (~€70) and commission (≈ +€157 on 12-01). Earnings 12-14 (Yahoo) fall four days before expiry: hold through the
    event, or bank ~€260.
  NBIS put: NBIS $102.32 (−1.3%), $12.32 out of the money. Hand mark ~$15.57/sh (~€1,436, 3.0× the €479 cost) at 80% vol.
    The 122% trailing vol would give ~$26.27 (~€2,423). Closing at the 80% mark nets ≈ +€752 after CGT (~€201) and
    commission. 197 days left. Your call; check the real bid.
  PLTR put: Hold. Mark ~$1.97/sh (~€182), 25% of the €715 cost, 107 days left, with PLTR $183.84, above SMA50. The drop
    from $4.04 is mostly the vol input (66.5% → 55.7% trailing) as high-vol days rolled out of the window. At 80% vol it
    would be ~$6.26. The thesis needs PLTR to fall roughly 30% by March.
  ORCL short: Hold. Cover the 5 shares on a close above ~$130.03. Unrealized +$237 (+€218, +30.6%).

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No name combines RSI 35–50, price above SMA50 and a bullish MACD. GSK and REL have the trend and MACD,
  but RSI is 59 and 65. LULU and ZOE (above SMA50, RSI 48–49) have bearish MACDs.

  ── NEW POSITIONS ──────────────────────────────────────
  CF:   Enter at ~$121.36 (RSI 55.1, 2.8% above SMA50, MACD bullish) — Turso screen 5/5, MF#29, Magic Formula pass
        Stop: $115.83 | Size: €1,000
  APA:  Enter at ~$48.02 (RSI 56.5, 3.2% above SMA50, MACD bullish) — Turso screen 5/5, MF#51, Magic Formula pass
        Stop: $45.78 | Size: €1,000
  BMY:  Enter at ~$63.08 (RSI 56.0, 3.0% above SMA50, MACD bullish) — Turso screen 5/5, MF#54, Magic Formula pass
        Stop: $60.52 | Size: €1,000
  Cash of €1,895 covers one of these. The recommended sales above would add ~€5,100 net. All three were recorded as
  new Pending Trade Ideas: CF's and APA's earlier cards had expired, so these aren't duplicates. Last run's starters
  (WSE, HPQ, EVO) dropped to 4/5 behind four Magic Formula passes. They are still valid, and their cards are live until expiry.

INVESTMENT OPPORTUNITIES
  5/5 · CF (S&P 500, Materials — CF Industries) — Magic Formula pass, P/E 9.2, EY 15.1%, ROIC 24.5%, yield 2.0% | MF#29
  Entry: ~$121.36 | Stop: $115.83 (1.5×ATR $3.69) | Size: €1,000 | RSI: 55 | MACD: Bullish
  Conviction: MF#29; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 54.
  Portfolio fit: Materials is 3.6% (ERO, on an exit recommendation), so this would replace ERO's commodity exposure
  with a cheaper, higher-quality name. Adds USD (37.7%).

  5/5 · APA (S&P 500, Energy — APA Corp) — Magic Formula pass, P/E 11.2, EY 15.6%, ROIC 18.5%, yield 1.9% | MF#51
  Entry: ~$48.02 | Stop: $45.78 (1.5×ATR $1.49) | Size: €1,000 | RSI: 57 | MACD: Bullish
  Conviction: MF#51; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 55.
  Portfolio fit: the book has no energy today, so it adds a new sector. Oil-price sensitive. Adds USD.

  5/5 · BMY (S&P 500, Healthcare — Bristol-Myers Squibb) — Magic Formula pass, P/E 13.8, EY 10.2%, ROIC 23.6%,
        yield 4.0% | MF#54
  Entry: ~$63.08 | Stop: $60.52 (1.5×ATR $1.71) | Size: €1,000 | RSI: 56 | MACD: Bullish
  Conviction: MF#54; Magic Formula pass; bullish MACD; RSI healthy at 51.
  Portfolio fit: healthcare is 20.3% and would rise to ~24.8%, just under the 25% cap. Enter after a sale or skip it. Adds USD.

  Also considered: **CTSH** (5/5, MF#78, P/E 11.9; RSI 54, MACD bullish live). It's a fine setup, but Tech is 21.4%
    and would go to ~26% until ADBE is sold. **IAG** (4/5, MF#16) still has a bearish MACD (453.3p). **WISE.L** (4/5,
    MF#1) is 7% above SMA50, RSI 62.5. **AF** (MACD bearish) and **ALFA** (MACD bearish live) were skipped. The screen's
    ratings use Turso's 12-01 (US) and 11-30 (UK/EU) rows; the TA above is live 12-02. Earnings dates for the three new
    picks weren't checked.

FREE RIDE OPPORTUNITIES
  ACN: Sell 4 of 6 shares at €214.70 → ~€859 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€429
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 50.0, no Trim signal). It nets ~€792 after CGT
  (€62) and commission, so cost is covered before tax only. Earnings 12-17.

  WKL: Sell 12 of 15 shares at €89.74 → ~€1,077 proceeds covers cost basis (€1,063)  ← newly qualifies
  Free position: 3 shares at zero effective cost | Current value: ~€269
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 59.9, under the 65 lean-execute level). It nets
  ~€1,025 after CGT (€48) and commission, so cost is covered before tax only.

  IQV: ✅ Already free-ridden (3 shares, ~€723).
  KLR: ✅ Already free-ridden (10 shares, ~€341; the 2,900p sale rule is still live, see above).
  SAP: doesn't qualify (covering cost takes 6 of 7 shares, leaving 1 free). See the trim above instead.

PORTFOLIO RISKS TO WATCH
  - Seven recommended sales total ~€5,250 gross, 31% of the long book: about −€1,150 realized on the five losers and
    +€263 on SAP and KLR (pre-CGT), so roughly −€880 net. Every day they wait has added to the loss on ERO and ADBE.
  - Event cluster in the next 15 days: LULU 12-08 (largest holding, 10.2%), ADBE 12-09, ORCL 12-14 (four days before the
    ORCL put expires), ACN 12-17.
  - The bearish overlay (3 puts + ORCL short) is ~€3,153, 14.3% of net value. The PLTR put is only 25% of cost with a
    falling vol input. NBIS is $12 out of the money.
  - Nine of 17 longs (~42% of the book) are below SMA50, and 12 of 17 have a bearish MACD.
  - Data: five EU closes were rebuilt from intraday bars after Yahoo returned an empty 12-02 daily close. Turso lags one
    or two sessions until the 07:17 refresh. No stop orders are in place on any position.

NEXT ACTIONS
  1. SAP: trim 4 of 7 (~€708 net). The Exit is confirmed for a second day. Sell all below €176.9.
  2. ADBE: sell all 5 (~€1,028, ≈ −€129) before the 12-09 earnings. The stop has been broken since 12-01.
  3. ERO, PRX, SFM: execute the Full Exits (~€1,994 together, ≈ −€954). EDEN: sell all 45 (~€1,130, ≈ −€69) unless it
     closes back above €25.77.
  4. ORCL put: bank ≈ €260 net now or hold through the 12-14 earnings (expiry 12-18). NBIS put: check the real bid (≈ €752 net at the 80% mark).
  5. KLR: sell the 10 free shares (~€326 net) or reset the 2,900p line. WKL and ACN free rides: monitor for an RSI push towards 65.
  6. New ideas (€1,000 each, cash covers one now): CF ~$121.36, APA ~$48.02, BMY ~$63.08 (BMY only after a sale, because of healthcare weight).
  7. LULU earnings 12-08: reassess after. Fill in the NBIS put's strike, expiry and type in Turso so options_pricing can mark it.
════════════════════════════════════════════════════════
