════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-10
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: run at 23:40 CET on Thu 12-10, the regular 23:30 slot. The last briefing ran at ~09:00 CET today (the delayed 12-09 slot).
Turso check: there have been no new trades or cash_ledger entries for trading-portfolio since 10-01, so nothing new needed
narrating. This is still a separate slot with a full session of new prices, so it ran in full.
Pipeline health: **OK, all tracked tasks healthy.** Turso `prices` still ends at the 12-09 closes, as it does every night:
refresh-technicals runs at 07:17, so this is expected and not a failure. **Every price, RSI, SMA50 and MACD below is
therefore recomputed from a direct yfinance pull of the Thu 12-10 closes.** There are two exceptions: ACN is the EU
line's 12-09 price moved by the US listing's −1.5%, and ZOE is carried at 12-09 because Yahoo has no data for it.
FX: EUR/USD 1.0770 (was 1.0875) | GBP/EUR 1.1990. The dollar firmed about 1%, which lifts every USD line in EUR.
Options are hand Black-Scholes marks on the 12-10 closes (r 4%; ORCL 63.5% and PLTR 65.6% vol from Turso, NBIS 80%).
Row-level data quality: check_data_quality.py printed nothing in 10 minutes and was stopped. This is the same hang as
this morning and on 12-09, so the row-level results are unknown. EDEN/ZOE/FLUT/QXO-PB still have no MF rank.
**BIRK −23.0% today ($32.50 → $25.01).** Only yfinance shows this: Massive has no 12-10 bar yet and Yahoo news was down,
so the cause isn't checked (possibly results). Confirm it before acting.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€23,152 (estimated: long equity €16,747 + options ~€4,242 + ORCL short unrealized +€268 + cash €1,895)
                    **+€162 vs this morning's €22,990.** A broad sell-off on 12-10 cut long equity by €491, despite the
                    stronger dollar: BIRK −23%, ERO −6.5%, QXO-PB −6.0%, LULU −5.5%, FLUT −4.8%, SAP −3.4%.
                    The bearish overlay gained €653: NBIS −9.9% to $90.23 (put +€324), ORCL −2.6% to $96.76 (put +€255),
                    PLTR −4.0% (put +€61) and the ORCL short +€14.
  Available Cap:    €1,895.31 cash
  Best Performer:   ACN +60.1% (IQV +55.5%, SAP +36.5%, WKL +31.8%)
  Worst Performer:  ERO −39.8% (SFM −37.3%, FLUT −27.0%, PRX −23.6%, BIRK −22.0%)
  Largest Position: GSK (9.9% of long book; LULU 9.4%, REL 9.4%, WKL 8.4%, ACN 8.1%, SAP 7.8%)
  FX:               EUR/USD 1.0770 | GBP/EUR 1.1990 | all holdings on 12-10 closes (ZOE carried from 12-09)

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ ACN      │ +60.1%     │ 50.6    │ ↑     │ Hold     │ earnings 12-17    │ 77  │
  │ IQV      │ +55.5%     │ 44.7    │ ↓     │ Watch    │ −2.2%             │ 701 │
  │ SAP      │ +36.5%     │ 40.1    │ ↓     │ Watch    │ 0.1 pt from Exit  │ 425 │
  │ WKL      │ +31.8%     │ 65.4    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +26.7%     │ 66.7    │ ↑     │ Hold     │ FR, RSI > 65      │ 288 │
  │ ZOE      │ +22.5%     │ 60.8    │ ↑     │ Hold     │ carried 12-09     │ —   │
  │ KLR      │ +20.6%     │ 49.8    │ ↓     │ Watch    │ > 2,900p (2,916p) │ 57  │
  │ GSK      │ +1.3%      │ 55.9    │ ↑     │ Hold     │ —                 │ 47  │
  │ QXO-PB   │ −7.7%      │ 47.2    │ ↓     │ Watch    │ −6.0%, < SMA50    │ —   │
  │ EDEN     │ −8.3%      │ 39.9    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ LULU     │ −16.5%     │ 37.8    │ ↓     │ EXIT     │ < $96 trigger hit │ 35  │
  │ ADBE     │ −18.3%     │ 32.7    │ ↓     │ EXIT     │ post-results      │ 23  │
  │ BIRK     │ −22.0%     │ 22.8    │ ↓     │ EXIT     │ −23% (unverified) │ 268 │
  │ PRX      │ −23.6%     │ 44.2    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −27.0%     │ 36.7    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −37.3%     │ 43.7    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −39.8%     │ 31.6    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +37.4%     │ 36.3    │ ↓     │ Hold     │ earnings 12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended. All rows are on
  12-10 closes with TA recomputed from yfinance. MF# is the full-universe rank from Turso.
  ORCL (S) is the short. Its bearish reading (RSI < 40, below SMA50, MACD bearish) means the short is working, so it shows here as Hold.
  Changes vs this morning (12-09 → 12-10 closes):
  - **LULU Watch → EXIT.** It fell to $94.18 (−5.5%), with RSI 37.8, below SMA50 ($102.17) and MACD bearish. This morning's
    sell trigger (a close below ~$96 with RSI < 40) fired.
  - **BIRK Watch → EXIT.** It fell to $25.01 (−23.0%), with RSI 22.8 and MACD bearish. This morning's trigger (a close below
    ~$32 with RSI < 40) fired by a wide margin.
  - ADBE stays at EXIT: $204.02 (−2.0%) on the day after its results.
  - **SAP is 0.1 RSI pt from Exit** (RSI 40.1, below SMA50, and MACD turned bearish). Its free ride no longer qualifies.
  - QXO-PB Hold → Watch, after falling back below SMA50 ($35.35 vs $36.12).
  - ERO $20.94 (−6.5%, RSI 31.6). FLUT RSI 36.7. EDEN RSI 39.9. All of them are one condition short of a mechanical Exit.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.9%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.5% | Healthcare (GSK, ZOE, IQV) 21.0% | Info services (REL, WKL) 17.8% |
                   Consumer (LULU, SFM, BIRK) 15.7% | Industrials (QXO-PB, KLR) 8.0% | Fintech EDEN 6.5% | Internet/SOTP PRX 5.6% |
                   Materials ERO 3.5% | iGaming FLUT 0.4%
  Currency split:  EUR 43.4% | USD 35.3% | GBp 21.3% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use the 12-10 closes at today's FX
  (commission $5 ≈ €4.64). There are no Trim signals: no position is ≥20% weight, so the Trim rule can't fire.

  ADBE: **Full Exit** (mechanical Exit; the $230.20 stop has been broken since 12-01). Expected proceeds: ~$1,020 (~€947).
    Realized ≈ −€218 after commission. No CGT.
  LULU: **Full Exit (new tonight)**, sell all 18. Expected proceeds: ~$1,695 (~€1,574). Realized ≈ −€317. No CGT.
  BIRK: **Full Exit (new tonight), but confirm the −23% move and its cause first.** Sell all 25. Expected proceeds:
    ~$625 (~€581). Realized ≈ −€168. No CGT. RSI 22.8 is deeply oversold after a one-day gap, so a dead-cat bounce is
    possible. If the drop is a thesis-breaking guidance cut, sell anyway. If it's a data error, this withdraws.
  ERO: **Full Exit**, $10.56 under the $31.50 stop. Expected proceeds: ~$628 (~€583). Realized ≈ −€392. No CGT.
  PRX: **Full Exit on the €33.03 line** (€31.45). Expected proceeds: ~€944. Realized ≈ −€296. No CGT.
  SFM: **Full Exit on the $60.85 stop** ($50.28). Expected proceeds: ~$503 (~€467). Realized ≈ −€282. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€24.34). Expected proceeds: ~€1,095. Realized ≈ −€104. No CGT.
  Seven exits total ~€6,191 gross (37% of the long book), for about −€1,777 realized (losses carried forward against CGT).
  SAP: no action yet. A close with RSI < 40 makes it a mechanical Exit. It is still +36.5%, so trim rather than exit.
  FLUT: Watch, no action. One share is worth ~€62, so a $5 commission would be ~7.5%.

  ORCL put: **Bank it (lean), your call.** ORCL is at $96.76, $23.24 in the money, with 8 days to the 12-18 expiry.
    The hand mark is ~$23.17/sh (~€2,152, 2.2× the €982 cost). Closing nets ≈ +€919 after CGT (~€246) and commission,
    up from ≈ +€719 this morning. ORCL's 12-14 results fall four days before expiry; a rebound to $110 would cut the
    put's value roughly in half.
  NBIS put: NBIS fell to $90.23 (−9.9%), back at the money on the $90 strike. Hand mark ~$19.18/sh (~€1,781, 3.7× the
    €479 cost) at 80% vol, with 189 days left. Closing nets ≈ +€1,024 after CGT (~€273) and commission. Check the real
    bid first. Taking half the gain off is reasonable.
  PLTR put: Hold, or treat it as a write-off. Hand mark ~$3.32/sh (~€309, 43% of the €715 cost) with 99 days left. PLTR is
    $180.87, just under SMA50 ($181.31).
  ORCL short: Hold. Unrealized +$289 (+€268, +37.4%). Tightening the cover line to ~$107.40 (close + 1.5×ATR $7.07)
    before the 12-14 results would protect most of the gain.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. ACN (RSI 50.6, above SMA50, MACD
  bullish) misses by 0.6 RSI points, and its results are on 12-17, so there's no add.

  ── NEW POSITIONS ──────────────────────────────────────
  CTSH: Enter at ~$62.67 (RSI 50.5, $0.45 under SMA50, MACD bullish) — Turso screen 5/5, MF#78
        Stop: $60.18 | Size: €1,000
  IAG:  Enter on a close back above ~460p (455.2p, RSI 58.6, above SMA50; MACD crossed bearish today) — Turso 5/5, MF#16
        Stop: 441.9p | Size: €1,000
  NEM:  Wait. It's at ~$107.53 (−6.2%, now below its $112.08 SMA50). Enter on a close back above ~$112 — Turso 5/5, MF#18
        Stop: $103.09 | Size: €1,000
  Cash of €1,895 covers one of these. The seven recommended exits would add ~€6,190. The recorder was called for all three.
  They already have live Pending Trade Idea cards, so it should skip them as duplicates. IAG's card dates from 11-26 and
  is at or past its 10-day expiry.

INVESTMENT OPPORTUNITIES
  5/5 · CTSH (S&P 500, Technology — Cognizant) — Magic Formula pass, P/E 11.9, EY 12.1%, ROIC 17.2%, yield 2.0% | MF#78
  Entry: ~$62.67 | Stop: $60.18 (1.5×ATR $2.49) | Size: €1,000 | RSI: 50.5 | MACD: Bullish
  Conviction: MF#78; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy.
  Portfolio fit: Tech is 21.5%. Use it as the ADBE replacement (cheaper, services rather than software). Without the
  ADBE sale, tech would reach ~26%. Adds USD. The 12-10 close sits a touch under SMA50, so a close back above ~$63.12
  is the cleaner trigger.

  5/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2,
        EY 20.1%, ROIC 27.5% | MF#16
  Entry: close > ~460p (455.2p now) | Stop: 441.9p (1.5×ATR ~8.9p) | Size: €1,000 | RSI: 58.6 | MACD: Bearish (fresh cross)
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation.
  Portfolio fit: Industrials are 8.0% and GBp is 21%, so it adds a cheap cyclical away from the USD-heavy picks.
  It brings airline exposure (fuel, demand). Its MACD rolled over today, which is why it's now a trigger and not a market buy.

  5/5 · NEM (S&P 500, Materials — Newmont) — Magic Formula pass, P/E 12.4, EY 13.8%, ROIC 29.4%, yield 1.0% | MF#18
  Entry: close > ~$112 (107.53 now) | Stop: $103.09 (1.5×ATR $4.44) | Size: €1,000 | RSI: 46.3 | MACD: Bullish
  Conviction: MF#18; Magic Formula pass; corroborated by briefing-recommendation.
  Portfolio fit: It would replace ERO (a recommended exit) with a higher-quality miner, and gold has little correlation
  with the book. It reached this morning's ~$108 pullback zone, but it broke SMA50 on the way, so wait for the reclaim.

  Also considered: **BMY** (5/5, MF#54; healthcare is 21.0% and would hit ~25%, and its 12-03 card is still live),
    **BAMNB** (RSI 67) and **STR** (RSI 64), both extended; **GAMA** and **IMB** (RSI 69–70); **AUTO** and **MO** (4/5, no pass).
    All screen data is from 12-09 Turso. **The CF and APA cards are still live and should be rejected.**

FREE RIDE OPPORTUNITIES
  REL: Sell 32 of 40 shares at 3,275p → ~€1,257 proceeds covers cost basis (€1,240)
  Free position: 8 shares at zero effective cost | Current value: ~€314
  Status: Execute recommended — RSI 66.7 (above 65, off this morning's 73.9). Nets ~€1,196 after CGT (€56) and
  commission, so it covers cost before tax only.

  WKL: Sell 12 of 15 shares at €93.66 → ~€1,124 proceeds covers cost basis (€1,066)
  Free position: 3 shares at zero effective cost | Current value: ~€281
  Status: Execute recommended (lean) — RSI 65.4. Nets ~€1,062 after CGT (€57) and commission, €4 short of cost after tax.

  ACN: Sell 4 of 6 shares at ~€225.96 → ~€904 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€452
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 50.6). Earnings 12-17.

  SAP: **no longer qualifies.** At €186.60, covering cost takes 6 of 7 shares, which leaves 1 free share (the rule needs 2).
  IQV: ✅ Already free-ridden (3 shares, ~€710).
  KLR: ✅ Already free-ridden (10 shares, ~€350).
  ZOE (+22.5%) and GSK don't qualify (P&L under 25%).

PORTFOLIO RISKS TO WATCH
  - Seven standing exits total ~€6,191 (37% of the long book), and LULU/BIRK joined tonight. 15 of 17 longs closed down on
    12-10, so the long book is sliding, not just a few names.
  - BIRK's −23% is unexplained and single-source (yfinance). Verify it before selling or reacting.
  - The bearish overlay (3 puts + ORCL short) is worth ~€4,510, 19% of net value, and is the main offset to the long
    book. The ORCL put (~€2,152) expires 12-18, four days after ORCL's 12-14 results.
  - Results: ORCL 12-14 and ACN 12-17. SAP is 0.1 RSI points from a mechanical Exit.
  - Data: row-level data quality is unknown (check_data_quality.py hangs). Turso prices lag one session. No stop
    orders are in place on any position.

NEXT ACTIONS
  1. ADBE and LULU: sell all at the open (≈ −€218 and −€317). Both are mechanical Exits on the 12-10 close.
  2. BIRK: check what drove the −23% move. Sell all 25 (≈ −€168) unless it proves to be a data error.
  3. ORCL put: bank ≈ €919 net before the 12-14 results. NBIS put: check the real bid (≈ €1,024 net at the 80% mark)
     and consider closing half.
  4. ERO, PRX, SFM, EDEN: execute the standing-rule exits (~€3,089 together, ≈ −€1,074).
  5. REL: take the free ride (sell 32 of 40, RSI 66.7). WKL: lean take it (sell 12 of 15).
  6. New ideas (€1,000 each): CTSH on a close above ~$63.12 as the ADBE replacement; IAG on a close above ~460p; NEM on a
     close above ~$112. Reject the CF and APA cards, and approve or reject the expiring IAG card.
  7. Watch SAP (trim on RSI < 40) and ACN's 12-17 results (reassess its free ride after them).
════════════════════════════════════════════════════════
