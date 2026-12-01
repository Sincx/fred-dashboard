⚠ PIPELINE HEALTH WARNING ⚠
STALE/ERROR: refresh-technicals: stale — last successful signal 112h ago
STALE/ERROR: options-mark-to-market: stale — last successful signal 112h ago
STALE/ERROR: crypto-prices: stale — last successful signal 112h ago
Figures below may be based on stale data — verify before acting on any recommendation.
(Mitigated in this briefing: every price, TA figure and option mark below comes from a direct yfinance pull of Tue 12-01
closes, run through the pipeline's own indicators.py and options_pricing.py code. Turso's own rows stop at 11-25/11-26.)
════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-01
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: the scheduled 23:30 run (started 23:39 CET). This is the first briefing since 11-26: the Sunday and Monday
runs didn't happen, so it covers three sessions (Fri 11-27 US half-day, Mon 11-30, Tue 12-01).
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01.
Prices: all holdings on **Tue 12-01 closes** from a direct yfinance pull. Turso `prices` stops at US/UK/EU 11-26 (the view
script still served 11-25 rows), because refresh-technicals hasn't run since ~11-27. The pipeline gap noted on 11-27 is still open.
FX: EUR/USD 1.0861 (was 1.0975, a stronger dollar) | GBP/EUR 1.1984.
Options: Black-Scholes using options_pricing.py functions on 12-01 underlyings (ORCL 63.4% trailing vol, PLTR 66.5%).
NBIS is still a hand estimate at 80% vol, kept for continuity. Its own trailing vol is 129%, which would put the mark much higher (see below).
Row-level data quality (check_data_quality.py, finished after write time): 1 auto-recovered, 113 still failing, 112 at
3+ days (NEEDS MANUAL REVIEW). The only holdings affected are the known gaps: ACN/ZOE fundamentals (no sa_prefix), QXO-PB
fundamentals (no source) and the NBIS option mark (missing strike/expiry). None changes a price or TA figure here.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€21,941 (estimated: long equity €16,876 + options ~€2,961 + ORCL short unrealized +€209 + cash €1,895)
                    **−€1,458 vs €23,399 on 11-26.** Options −€1,222 as the AI-infra names bounced hard: NBIS +22% in
                    three sessions to $103.64 (now $13.64 OTM on the $90 put), ORCL +5.2% to $109.23, PLTR +10.4% to $180.55.
                    Long book −€214: SFM −6.2%, BIRK −4.9%, ADBE −4.2%, LULU −3.3%, ACN −3.0%, SAP −2.2%, GSK −1.3%;
                    PRX +2.4%, QXO-PB +1.1%. The stronger dollar softened the US losses. No cause was checked for any move.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +54.0% (ACN +50.6%, SAP +38.8%)
  Worst Performer:  SFM −37.6% (ERO −36.7%, FLUT −25.6%, PRX −25.1%)
  Largest Position: LULU (10.2% of long book; GSK 9.5%, REL 8.7%, SAP 7.9%, WKL 7.8%, ACN 7.6%)
  FX:               EUR/USD 1.0861 | GBP/EUR 1.1984 | all holdings on Tue 12-01 closes

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +54.0%     │ 41.9    │ ↓     │ Watch    │ Exit cleared      │ 701 │
  │ ACN      │ +50.6%     │ 48.3    │ ↑     │ Watch    │ FR live; 12-17    │ 77  │
  │ SAP      │ +38.8%     │ 39.9    │ ↓     │ EXIT     │ RSI just < 40     │ 425 │
  │ WKL      │ +24.0%     │ 55.4    │ ↑     │ Watch    │ FR at > €88.60    │ 146 │
  │ REL      │ +18.8%     │ 59.8    │ ↑     │ Watch    │ MACD bearish      │ 288 │
  │ ZOE      │ +17.1%     │ 52.7    │ ↑     │ Watch    │ MACD bearish      │ —   │
  │ KLR      │ +15.4%     │ 34.4    │ ↓     │ EXIT     │ < 2,900p rule hit │ 57  │
  │ BIRK     │ +6.0%      │ 45.6    │ ↓     │ Watch    │ slipped < SMA50   │ 268 │
  │ GSK      │ −1.1%      │ 55.5    │ ↑     │ Hold     │ MACD bullish      │ 47  │
  │ QXO-PB   │ −4.3%      │ 52.9    │ ↑     │ Hold     │ MACD now bullish  │ —   │
  │ EDEN     │ −5.0%      │ 48.0    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ LULU     │ −7.9%      │ 48.0    │ ↑     │ Watch    │ earnings 12-08    │ 35  │
  │ ADBE     │ −10.7%     │ 39.1    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ PRX      │ −25.1%     │ 37.6    │ ↓     │ EXIT     │ < €33.03 line     │ 596 │
  │ FLUT     │ −25.6%     │ 35.4    │ ↓     │ EXIT     │ 1 share           │ —   │
  │ ERO      │ −36.7%     │ 33.1    │ ↓     │ EXIT     │ < $31.50 stop     │ 71  │
  │ SFM      │ −37.6%     │ 41.1    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ORCL (S) │ +29.3%     │ 42.7    │ ↓     │ Watch    │ earnings 12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop or floor is broken, so the exit is still recommended. P&L% uses the reconciled
  real fills. Earnings dates are Yahoo's calendar, not confirmed with the companies. MF# is the full-universe rank
  (unchanged); EDEN, ZOE, FLUT and QXO-PB have none, and ACN's is from its US listing.
  Changes vs 11-26:
  - **ADBE: new mechanical Exit, and the $230.20 stop has broken.** $223.14 (−4.2% over three sessions), RSI 39.1, below
    SMA50 ($240.70), MACD bearish. Earnings are 12-09.
  - **SAP: back to mechanical Exit, but only just** (RSI 39.9). €189.78 (−2.2%), below SMA50 (€198.79), MACD bearish. The
    free ride no longer qualifies: covering cost now takes 6 of 7 shares, which leaves only 1 free.
  - **IQV: Exit cleared → Watch** (RSI 41.9). $252.39, still below SMA50 ($264.92), MACD bearish.
  - **QXO-PB: MACD turned bullish → Hold.** $36.67, now just above SMA50 ($36.40).
  - **BIRK: slipped below SMA50** ($33.99 vs $34.24), so it is still Watch. **GSK: MACD still bullish, still Hold** (1,919.5p, −1.3%).
  - PRX +2.4% to €30.76 (RSI 37.6), still €2.27 under the €33.03 line. EDEN €25.21, €0.56 under the €25.77 floor.
  - KLR 2,770p, its eighth straight close under 2,900p. SFM $49.99, at a new low for this holding.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest LULU 10.2%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.5% | Healthcare (GSK, ZOE, IQV) 20.2% | Consumer (LULU, SFM, BIRK) 17.6% |
                   Info services (REL, WKL) 16.5% | Industrials (QXO-PB, KLR) 8.0% | Fintech EDEN 6.7% | Internet/SOTP PRX 5.5% |
                   Materials ERO 3.6% | iGaming FLUT 0.4%
  Currency split:  EUR 42.0% | USD 37.8% | GBp 20.2% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  Recommendations only; nothing has been executed. Proceeds are at Tue 12-01 closes, with realized P&L at today's FX.
  No Trim signals: no position is ≥20% weight, so the Trim rule can't fire.

  ADBE: **Full Exit (new).** Mechanical Exit plus a close $7.06 under the $230.20 stop. Selling ahead of the 12-09 earnings
    also removes the event risk; the alternative is to hold through and accept it.
  Expected proceeds: ~$1,116 (~€1,027). Realized ≈ −€128 after commission. No CGT.
  ERO: **Full Exit.** RSI 33.1, below SMA50 ($31.36), MACD bearish; $9.47 under the $31.50 stop.
  Expected proceeds: ~$661 (~€608). Realized ≈ −€358 after commission. No CGT.
  SFM: **Full Exit on the stop** ($60.85, broken since 10-29). RSI 41.1, below SMA50 ($58.49), MACD bullish.
  Expected proceeds: ~$500 (~€460). Realized ≈ −€283 after commission. No CGT.
  PRX: **Full Exit**, on the mechanical signal and the €33.03 rule.
  Expected proceeds: ~€923. Realized ≈ −€314 after commission. No CGT.
  EDEN: **Full Exit on the floor rule** (below €25.77 since 11-17). RSI 48.0, below SMA50 (€26.31), MACD bullish.
  Expected proceeds: ~€1,134. Realized ≈ −€64 after commission. No CGT. A close back above €25.77 would withdraw this.
  SAP: **Trim 4 of 7 (~57%)** on the renewed mechanical Exit. RSI 39.9 is right at the line, so this is marginal; one more
    weak day would confirm it.
  Expected proceeds: ~€759; gain ~€212, CGT €45, commission ~€5, net ~€710. Keep 3 shares (~€569). Sell all on a close below €176.9.
  KLR: **Full Exit of the 10 free shares; the 2,900p rule fired.** ~€332 gross; gain ~€44, CGT €9, net ~€318. The
    commission is ~1.4% of value, above the 1% guideline, so it's a small judgement call.
  IQV: **Sale recommendation withdrawn**, because the mechanical Exit cleared (RSI 41.9). The 3 free shares (~€697) are at
    zero cost; sell them if the Exit returns. Sold now they would net ~€641 after CGT (€51) and commission.
  FLUT: mechanical Exit, no action. One share worth ~€63; a flat $5 commission would be ~7%.

  ORCL put: **Hold; the close rule has not fired, but the edge is shrinking.** ORCL $109.23, $10.77 in the money. Mark ~$12.88/sh
    (~€1,186), 121% of the €982 cost, 17 days left. Closing nets ≈ +€157 after CGT (~€43) and commission (it was ≈ +€482
    on 11-26). Earnings 12-14 (Yahoo) fall four days before expiry. It is an earnings lottery: hold, or bank ~€157.
  NBIS put: **Now $13.64 out of the money after NBIS rose 22%.** Hand mark ~$15.24/sh (~€1,403, 2.9× the €479 cost) at 80% vol;
    the 129% trailing vol would give ~$27.65 (~€2,546). Closing at the 80% mark nets ≈ +€725 after CGT (~€194) and
    commission, against ≈ +€1,189 on 11-26. 198 days left. Your call. The thesis is intact but the move is against it;
    check the real bid before deciding.
  PLTR put: Hold. Mark ~$4.04/sh (~€372), 52% of the €715 cost, 108 days left. PLTR +7.2% today to $180.55.
  ORCL short: Hold. Cover the 5 shares on a close above ~$130.03. Unrealized +$227 (+€209, +29.3%).

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No name combines RSI 35–50, price above SMA50 and a bullish MACD. QXO-PB has the trend and MACD but RSI 52.9;
  LULU (RSI 48.0, above SMA50) has a bearish MACD.

  ── NEW POSITIONS ──────────────────────────────────────
  WSE:  Enter at ~$11.64 (RSI 55.4, 2.7% above SMA50, MACD bullish) — Turso screen 4/5, MF#2, corroborated by wiki-mention
        Stop: $11.01 | Size: €750 (starter: no Magic Formula pass)
  HPQ:  Enter at ~$30.54 (RSI 53.2, at SMA50 $30.53, MACD bullish) — Turso screen 4/5, MF#30, P/E ~11, 4.2% yield
        Stop: $28.44 | Size: €750 (starter)
  EVO:  Enter at ~881 SEK (RSI 60.3, 5.5% above SMA50, MACD bullish) — Turso screen 4/5, MF#40, P/E ~13.5
        Stop: 862 SEK | Size: €750 (starter)
  Cash is €1,895, and the recommended sales above would add ~€5,150 net. HPQ and EVO were recorded as new Pending Trade
  Ideas. WSE already has an active card (dedup skipped it). GIS is dropped: its MACD turned bearish and it closed just under
  SMA50. IAG's MACD is still bearish (450.8p, RSI 56.8) and it fell out of the screen's top 10.

INVESTMENT OPPORTUNITIES
  4/5 · WSE (wiki-mentioned, Technology — Wise plc, US listing) — Magic Formula ranked (no pass), P/E 22.0 | MF#2
  Entry: ~$11.64 | Stop: $11.01 (1.5×ATR $0.42) | Size: €750 | RSI: 55 | MACD: Bullish
  Conviction: MF#2; Magic Formula ranked (no pass); corroborated by wiki-mention, briefing-recommendation; bullish MACD.
  Portfolio fit: payments overlap with EDEN (6.7%), which is on an exit recommendation, so this would roughly replace it.
  Adds USD (37.8%).

  4/5 · HPQ (S&P 500, Technology — HP Inc) — Magic Formula ranked (no pass), P/E 11.0, EY 12.0%, ROIC 27.6%, yield 4.2% | MF#30
  Entry: ~$30.54 | Stop: $28.44 (1.5×ATR $1.40) | Size: €750 | RSI: 53 | MACD: Bullish
  Conviction: MF#30; Magic Formula ranked (no pass); bullish MACD; RSI healthy. Its +11.5% jump on 11-25 has settled:
  $30.54, back onto SMA50.
  Portfolio fit: Tech/Software is 21.5%, but ADBE's recommended exit would bring it to ~16%. Hardware is not software
  exposure. Adds USD.

  4/5 · EVO (STOXX600, Consumer Discretionary — Evolution AB, Stockholm) — Magic Formula ranked (no pass), P/E 13.5,
        EY 9.3%, ROIC 32.1% | MF#40
  Entry: ~881 SEK | Stop: 862 SEK (1.5×ATR 12.9) | Size: €750 | RSI: 60 | MACD: Bullish
  Conviction: MF#40; Magic Formula ranked (no pass); bullish MACD (the screen's RSI 65 was on 11-25 data; it is 60 live).
  Portfolio fit: iGaming is 0.4% (one FLUT share). It adds SEK, a new currency exposure. The stop is tight (~2.2%).

  Also considered: **AF** (5/5, MF#63, P/E 2.6) — 16% above SMA50 and the MACD turned bearish live, so extended.
    **GAMA** (5/5) still looks bid-pinned (ATR 2.5p, RSI 70). **IMB** (4/5) is up 18% since 11-25 (RSI 80.9; cause not
    checked). **INCY** (P/E 62; MACD turned bearish), **AOS** (MACD bearish live) and **SUBC** (tied to the Saipem deal)
    were skipped. The screen's ratings are on Turso's 11-25 prices; the TA above is live 12-01.

FREE RIDE OPPORTUNITIES
  ACN: Sell 4 of 6 shares at €212.50 → ~€850 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€425
  Status: Monitor — RSI 48.3, no Trim signal. After CGT (€60 on the 4 sold) and commission it nets ~€785, so cost is
  covered before tax only. Earnings 12-17.

  SAP: no longer qualifies (covering cost takes 6 of 7 shares, leaving 1 free). See the trim above instead.
  WKL: P&L +24.0%, just under the 25% threshold; it qualifies above ~€88.60 (sell 12 of 15 at that price, keeping 3).
  IQV: ✅ Already free-ridden (3 shares, ~€697).
  KLR: ✅ Already free-ridden (10 shares, ~€332; the sale rule fired, see above).

PORTFOLIO RISKS TO WATCH
  - Seven recommended sales total ~€5,240 gross, 31% of the long book: about −€1,150 realized on the five losers and
    +€256 on SAP and KLR, so roughly −€890 net before CGT.
  - The bearish overlay lost €1,222 in three sessions. The ORCL put's profit cushion is down to ~€157 net, with 17 days
    left. NBIS is now out of the money. The overlay (3 puts plus the ORCL short) is ~€3,170, 14.4% of net value.
  - Ten of 17 longs (~44% of the book) are below SMA50, and 13 of 17 have a bearish MACD.
  - Event risk: LULU 12-08, ADBE 12-09, ORCL 12-14 (four days before the ORCL put expires), ACN 12-17.
  - Data: refresh-technicals, options-mark-to-market and crypto-prices haven't run for ~4.5 days. Turso, the dashboard's
    synced price cells and the screen all lag. No stop orders are in place on any position.

NEXT ACTIONS
  1. ADBE: sell all 5 (~€1,027, ≈ −€128). The stop is broken and the Exit is new; decide before the 12-09 earnings.
  2. ERO, SFM, PRX: execute the Full Exits (~€1,991 together, ≈ −€955).
  3. EDEN: sell all 45 (~€1,134, ≈ −€64) unless it closes back above €25.77 first.
  4. NBIS put: check the real bid; consider banking ≈ €725 net before the bounce erodes more of it.
  5. ORCL put: decide whether to bank ≈ €157 net now or hold through the 12-14 earnings (expiry 12-18).
  6. SAP: trim 4 of 7 (~€710 net) if the Exit holds for another session. Sell all below €176.9.
  7. KLR: sell the 10 free shares (~€318 net), or accept the thin economics and reset the line. IQV: hold the free shares.
  8. Optional starters (€750 each): WSE ~$11.64, HPQ ~$30.54, EVO ~881 SEK. Fill in the NBIS put's strike, expiry and
     type in Turso.
  9. Pipeline: refresh-technicals hasn't run since ~11-27. Check the scheduler or the app, because Turso-fed pages are stale.
════════════════════════════════════════════════════════
