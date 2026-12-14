════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-14
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Monday 12-14, 23:40 CET (the Monday 23:30 slot). The last briefing was the Sun 12-13 23:40 run.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01, so nothing new to narrate.
Pipeline health: **OK, all tracked tasks healthy.**
**Prices are still the Fri 12-11 closes for every holding.** Monday 12-14's closes reach Turso with tomorrow's 07:17
refresh-technicals run, and Massive also refuses today's bars until end of day. So every signal, RSI and stop below is
unchanged from Sunday night. Only FX and option time decay moved.
FX: EUR/USD 1.0747 (was 1.0792) | GBP/EUR 1.1957 (was 1.1974). The weaker euro lifts the USD holdings by about 0.4% in EUR.
Options: ORCL and PLTR use Turso's Black-Scholes marks, re-dated 12-14 (62.8% and 65.6% vol). NBIS is a hand Black-Scholes
mark at 80% vol, because Turso still has no strike or expiry for it.
ORCL's results were pencilled in for ~12-14, but the date is still unconfirmed. If they came out after Monday's close, none
of it is in these numbers. Check ORCL pre-market before acting on the ORCL put or short.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€23,330 (estimated: long equity €16,758 + options ~€4,410 + ORCL short unrealized +€267 + cash €1,895)
                    **+€31 vs Sunday night's €23,299**, all from FX and time decay. Long equity +€20 (weaker euro), options
                    +€11 (ORCL put +€10, NBIS put +€4, PLTR put −€4), ORCL short +€1.
  Available Cap:    €1,895.31 cash
  Best Performer:   ACN +56.4% (IQV +56.0%, SAP +34.0%, WKL +32.1%)
  Worst Performer:  ERO −41.3% (SFM −38.8%, FLUT −26.2%, PRX −21.7%, BIRK −21.3%)
  Largest Position: GSK (9.8% of long book; LULU 9.6%, REL 9.3%, WKL 8.4%, ACN 7.9%, SAP 7.6%)
  FX:               EUR/USD 1.0747 | GBP/EUR 1.1957 | all holdings on Fri 12-11 closes (Turso)

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ ACN      │ +56.4%     │ 50.3    │ ↑     │ Watch    │ earnings 12-17    │ 77  │
  │ IQV      │ +56.0%     │ 45.1    │ ↓     │ Watch    │ —                 │ 701 │
  │ SAP      │ +34.0%     │ 37.1    │ ↓     │ EXIT     │ trim 4 of 7       │ 425 │
  │ WKL      │ +32.1%     │ 65.7    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +25.9%     │ 64.4    │ ↑     │ Hold     │ FR, RSI < 65      │ 288 │
  │ ZOE      │ +22.3%     │ 58.2    │ ↑     │ Hold     │ —                 │ —   │
  │ KLR      │ +18.6%     │ 45.3    │ ↓     │ Watch    │ < 2,900p (2,868p) │ 57  │
  │ GSK      │ +1.5%      │ 56.4    │ ↑     │ Hold     │ —                 │ 47  │
  │ QXO-PB   │ −4.9%      │ 51.3    │ ↑     │ Hold     │ —                 │ —   │
  │ EDEN     │ −8.6%      │ 39.4    │ ↓     │ EXIT     │ < €25.77 floor    │ —   │
  │ LULU     │ −15.2%     │ 40.1    │ ↓     │ Watch*   │ < $96 trigger     │ 35  │
  │ ADBE     │ −16.8%     │ 35.1    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ BIRK     │ −21.3%     │ 24.0    │ ↓     │ EXIT     │ −23% gap held     │ 268 │
  │ PRX      │ −21.7%     │ 49.3    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −26.2%     │ 39.0    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −38.8%     │ 39.2    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −41.3%     │ 31.1    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +37.1%     │ 37.4    │ ↓     │ Hold     │ results ~12-14?   │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor, line or trigger is broken, so the sale is still recommended.
  MF# is the full-universe rank from Turso (unchanged tonight). EDEN, ZOE, FLUT and QXO-PB have no MF rank (no fundamentals
  in Turso).
  ORCL (S) is the short. Its bearish reading (RSI < 40, below SMA50, MACD bearish) means the short is working, so it shows
  as Hold.
  Changes vs Sunday night: **none.** Both runs read the same Fri 12-11 bars.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.8%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.3% | Healthcare (GSK, ZOE, IQV) 21.0% | Info services (REL, WKL) 17.7% |
                   Consumer (LULU, SFM, BIRK) 15.8% | Industrials (QXO-PB, KLR) 8.1% | Fintech EDEN 6.5% | Internet/SOTP PRX 5.8% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.2% | USD 35.7% | GBp 21.2% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use the 12-11 closes at tonight's FX
  (commission $5 ≈ €4.65). There are no Trim signals, because no position is ≥20% weight. All carried over from Sunday,
  so check Monday's actual prices first.

  SAP: **Trim 50%, sell 4 of 7 (mechanical Exit).** Expected proceeds: ~€732. Gross gain €186, CGT €39, net ≈ +€142 after
    commission. Keep 3 shares with a stop at ~€175.80 (close − 1.5×ATR €4.90).
  ADBE: **Full Exit** (mechanical Exit; the $230.20 stop has been broken since 12-01). Expected proceeds: ~$1,039 (~€967).
    Realized ≈ −€200. No CGT.
  LULU: **Full Exit**, sell all 18 (below the $96 trigger since 12-10). Expected proceeds: ~$1,722 (~€1,603).
    Realized ≈ −€292. No CGT.
  BIRK: **Full Exit**, sell all 25 (RSI 24.0 after the −23% gap). Expected proceeds: ~$631 (~€587). Realized ≈ −€164.
    No CGT. The cause of the gap is still unchecked.
  EDEN: **Full Exit** (mechanical Exit, below the €25.77 floor). Expected proceeds: ~€1,091. Realized ≈ −€108. No CGT.
  ERO: **Full Exit**, $11.05 under the $31.50 stop. Expected proceeds: ~$614 (~€571). Realized ≈ −€405. No CGT.
  PRX: **Full Exit on the €33.03 line** (€32.23). Expected proceeds: ~€967. Realized ≈ −€273. No CGT.
  SFM: **Full Exit on the $60.85 stop** ($49.04). Expected proceeds: ~$490 (~€456). Realized ≈ −€294. No CGT.
  The seven full exits total ~€6,242 gross (37% of the long book), for about −€1,736 realized. That loss carries forward
  against CGT and more than covers the SAP trim's gain.
  FLUT: Watch, no action. One share is worth ~€63, so a $5 commission would be ~7%.
  KLR: **Optional.** 2,868p is below the 2,900p sell-all-10 line, but all 10 shares are free-ridden and at ~€343 the
    commission is 1.36%, above the 1% minimum-trade rule. Sell only if it breaks lower.

  ORCL put: **Bank it (lean). Your call, and check ORCL pre-market first.** On Friday's $97.18 close it is $22.82 in the
    money with 4 days to the 12-18 expiry. Turso mark ~$22.77/sh (~€2,119, 2.2× the €982 cost). Closing nets ≈ +€893
    after CGT (~€239) and commission. If ORCL reported on 12-14 and bounced, the put loses about $1 per $1 of rally.
  NBIS put: NBIS $84.29, $5.71 in the money on the $90 strike. Hand mark ~$21.35/sh (~€1,986, 4.1× the €479 cost) at 80%
    vol, 185 days left. Closing nets ≈ +€1,186 after CGT (~€316) and commission. Check the real bid; taking half off is
    reasonable.
  PLTR put: Hold, or treat it as a write-off. Turso mark ~$3.28/sh (~€305, 43% of the €715 cost), 95 days left. PLTR $179.83.
  ORCL short: Hold. Unrealized +$287 (+€267, +37.1%). Cover line ~$107.00 (close + 1.5×ATR $6.56).

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD (QXO-PB RSI 51.3; ACN MACD bearish and
  reporting 12-17).

  ── NEW POSITIONS ──────────────────────────────────────
  IAG:  Enter at ~470.6p (starter). The 460p reclaim held on 12-11 — Turso 5/5, MF#16
        Stop: 457.5p | Size: €750 (RSI 66.3 > 65)
  STR:  Enter at ~€113.20 with a limit order (RSI 63.8, MACD bullish, above SMA50) — Turso 5/5, MF#38
        Stop: €108.79 | Size: €1,000
  MONY: Wait for a pullback to ~225p (235p now, RSI 70.0, extended) — Turso 5/5, MF#22
        Stop: 212.6p | Size: €750
  Cash of €1,895 covers IAG plus STR; the recommended exits would add ~€6,242. All three ideas already have live Pending
  Trade Idea cards, so the recorder skipped them as duplicates.

INVESTMENT OPPORTUNITIES
  5/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2, EY 20.1%,
        ROIC 27.5% | MF#16
  Entry: ~470.6p | Stop: 457.5p (1.5×ATR 8.7p) | Size: €750 | RSI: 66.3 | MACD: Bullish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bullish MACD.
  Portfolio fit: Industrials are 8.1% and GBp is 21%, so it adds a cheap cyclical away from USD and tech, with airline risk
  (fuel, demand). Starter size because RSI is above 65.

  5/5 · STR (Morningstar-EU, Industrials — Strabag SE) — Magic Formula pass, P/E 12.4, EY 12.7%, ROIC 23.5% | MF#38
  Entry: ~€113.20 | Stop: €108.79 (1.5×ATR €2.94) | Size: €1,000 | RSI: 63.8 | MACD: Bullish
  Conviction: MF#38; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 64.
  Portfolio fit: EUR construction exposure that doesn't overlap the tech and consumer exits. Thin volume, so use a limit
  order. With IAG, Industrials would rise to ~18%.

  5/5 · MONY (FTSE 350, Communication Services — MONY Group) — Magic Formula pass, P/E 13.0, EY 11.0%, ROIC 33.6% | MF#22
  Entry: pullback to ~225p (235p now) | Stop: 212.6p (1.5×ATR 8.3p) | Size: €750 | RSI: 70.0 | MACD: Bullish
  Conviction: MF#22; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD.
  Portfolio fit: A new sector for the book (UK price comparison, high ROIC). Extended ~14% above SMA50, so watch, don't buy
  at market.

  Also considered: **BAMNB** (5/5, MF#36, RSI 65.1; a third Industrials pick), **GAMA** (5/5, RSI 66.9), and **AUTO**,
  **WSE**, **GTT**, **RMV** (4/5, no MF pass). **AF** is RSI 75.2, extended. The screen is identical to Sunday's.

FREE RIDE OPPORTUNITIES
  WKL: Sell 12 of 15 shares at €93.88 → ~€1,127 proceeds covers cost basis (€1,066)
  Free position: 3 shares at zero effective cost | Current value: ~€282
  Status: Execute recommended (lean) — RSI 65.7, above 65. Nets ~€1,065 after CGT (€57) and commission.

  REL: Sell 32 of 40 shares at 3,255p → ~€1,245 proceeds covers cost basis (€1,238)
  Free position: 8 shares at zero effective cost | Current value: ~€311
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 64.4). Nets ~€1,186 after CGT (€54) and commission,
  so it covers cost before tax only.

  ACN: Sell 4 of 6 shares at €220.70 → ~€883 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€441
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 50.3). Earnings 12-17.

  IQV: ✅ Already free-ridden (3 shares, ~€714).
  KLR: ✅ Already free-ridden (10 shares, ~€343).
  SAP no longer qualifies (covering cost takes 6 of 7, leaving 1 free share); ZOE and GSK are under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - Stale-by-design prices: this run reads Friday's closes. Monday's moves, including any ORCL results reaction, aren't
    priced in. Check live quotes before placing any of the orders below.
  - Eight standing sell signals (seven full exits worth ~€6,242, 37% of the long book, plus the SAP trim) remain
    unexecuted. The exits have been accumulating since October.
  - The bearish overlay (3 puts + ORCL short) is worth ~€4,677, 20% of net value. The ORCL put (~€2,119) expires Fri 12-18.
  - Results: ORCL around 12-14 (unconfirmed) and ACN on 12-17 (MACD bearish going in).
  - No stop orders are in place on any position. The NBIS option row in Turso still lacks strike/expiry/type, so its mark
    is a hand calculation.
  - Row-level data quality: check_data_quality.py found 240 non-ok rows. 3 auto-recovered (AIG, SPI, REC technicals),
    123 are still failing and 114 are at 3+ failures (not retried). **NEEDS MANUAL REVIEW:** ACN and ZOE (EU fundamentals,
    "no sa_prefix") and QXO-PB (US fundamentals), each still at 34 consecutive failures. This looks like a fixable mapping
    bug, and it is why these three have no or a borrowed MF rank. Still failing but benign: BIRK, ERO and SAP have no
    us-gaap filings (foreign filers), and PRX has no diluted share count. Prices are unaffected.

NEXT ACTIONS
  1. Tuesday pre-market: check ORCL's results status and price, then decide on the ORCL put (≈ +€893 net at Friday's mark)
     before the Friday 12-18 expiry.
  2. ADBE, LULU, BIRK, EDEN: sell all (≈ −€764 realized together). SAP: trim 4 of 7 (≈ +€142 net), stop ~€175.80 on the rest.
  3. ERO, PRX, SFM: execute the standing-rule exits (~€1,994 together, ≈ −€972).
  4. NBIS put: check the real bid (≈ +€1,186 net at the 80% mark) and consider closing half.
  5. WKL: lean take the free ride (sell 12 of 15). REL: wait for RSI back above 65.
  6. New ideas: IAG €750 starter at ~470p; STR €1,000 at ~€113 (limit); MONY on a pullback to ~225p. Approve or reject
     the Pending Trade Idea cards.
  7. ACN results 12-17: reassess its free ride after them.
════════════════════════════════════════════════════════
