════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-13
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Sunday 12-13, 23:40 CET (the Sunday 23:30 slot). The last briefing was the Thu 12-10 23:40 run.
Turso check: there have been no new trades or cash_ledger entries for trading-portfolio since 10-01, so nothing new
needed narrating. Friday 12-11 closes are new since the last run, so this ran in full.
Pipeline health: **OK, all tracked tasks healthy.** Turso is current. Every holding, including ZOE, is on the **Fri 12-11
close** straight from the Turso view, with no yfinance patching tonight.
FX: EUR/USD 1.0792 (was 1.0770) | GBP/EUR 1.1974 (was 1.1990).
Options: ORCL and PLTR use Turso's Black-Scholes marks (62.8% and 65.6% vol). NBIS is a hand Black-Scholes mark at 80% vol,
because Turso still has no strike or expiry for it.
Row-level data quality: 2 rows auto-recovered. ACN, ZOE and QXO-PB fundamentals need manual review (34-day failures).
See PORTFOLIO RISKS TO WATCH.
BIRK: the 12-11 close of $25.23 holds the 12-10 level (−23%), so the move is now in two sessions of data. Its cause is
still unchecked.

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€23,299 (estimated: long equity €16,738 + options ~€4,399 + ORCL short unrealized +€266 + cash €1,895)
                    **+€147 vs Thursday night's €23,152.** Long equity fell €9. Options rose €157 because NBIS fell to $84.29
                    (−6.6%), lifting its put by €201. The ORCL put lost €43 and the PLTR put was flat.
  Available Cap:    €1,895.31 cash
  Best Performer:   ACN +56.4% (IQV +56.0%, SAP +34.0%, WKL +32.1%)
  Worst Performer:  ERO −41.3% (SFM −38.8%, FLUT −26.2%, PRX −21.7%, BIRK −21.3%)
  Largest Position: GSK (9.9% of long book; LULU 9.5%, REL 9.3%, WKL 8.4%, ACN 7.9%, SAP 7.7%)
  FX:               EUR/USD 1.0792 | GBP/EUR 1.1974 | all holdings on Fri 12-11 closes (Turso)

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ ACN      │ +56.4%     │ 50.3    │ ↑     │ Watch    │ earnings 12-17    │ 77  │
  │ IQV      │ +56.0%     │ 45.1    │ ↓     │ Watch    │ —                 │ 701 │
  │ SAP      │ +34.0%     │ 37.1    │ ↓     │ EXIT     │ new — trim        │ 425 │
  │ WKL      │ +32.1%     │ 65.7    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +25.9%     │ 64.4    │ ↑     │ Hold     │ FR, RSI < 65      │ 288 │
  │ ZOE      │ +22.3%     │ 58.2    │ ↑     │ Hold     │ —                 │ —   │
  │ KLR      │ +18.6%     │ 45.3    │ ↓     │ Watch    │ < 2,900p (2,868p) │ 57  │
  │ GSK      │ +1.5%      │ 56.4    │ ↑     │ Hold     │ —                 │ 47  │
  │ QXO-PB   │ −4.9%      │ 51.3    │ ↑     │ Hold     │ back > SMA50      │ —   │
  │ EDEN     │ −8.6%      │ 39.4    │ ↓     │ EXIT     │ < €25.77 floor    │ —   │
  │ LULU     │ −15.2%     │ 40.1    │ ↓     │ Watch*   │ $96 trigger hit   │ 35  │
  │ ADBE     │ −16.8%     │ 35.1    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ BIRK     │ −21.3%     │ 24.0    │ ↓     │ EXIT     │ −23% held 12-11   │ 268 │
  │ PRX      │ −21.7%     │ 49.3    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −26.2%     │ 39.0    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −38.8%     │ 39.2    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −41.3%     │ 31.1    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +37.1%     │ 37.4    │ ↓     │ Hold     │ results ~12-14    │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor, line or trigger is broken, so the sale is still recommended.
  MF# is the full-universe rank from Turso. EDEN, ZOE, FLUT and QXO-PB have no MF rank (no fundamentals in Turso).
  ORCL (S) is the short. Its bearish reading (RSI < 40, below SMA50, MACD bearish) means the short is working, so it shows
  as Hold.
  Changes vs Thursday night (12-10 → 12-11 closes):
  - **SAP Watch → EXIT (new).** €183.12, RSI 37.1, below SMA50 (€199.33), MACD bearish. It is still +34%, so trim, not exit.
  - **EDEN Watch → EXIT.** €24.24, RSI 39.4, below SMA50 (€25.88), MACD bearish. It was already below the €25.77 floor.
  - **LULU EXIT → Watch, by 0.09 RSI points** (RSI 40.09). It closed at $95.68 (+1.6%) but is still under the $96 trigger
    that fired on 12-10, so the exit recommendation stands.
  - QXO-PB Watch → Hold. It is back above SMA50 ($36.43 vs $35.78) and its MACD is bullish.
  - ACN Hold → Watch, because its MACD turned bearish (RSI 50.3, still above SMA50).
  - KLR fell to 2,868p (−1.6%), under the 2,900p sell line again. It is already free-ridden (see SELLS / TRIMS).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.9%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.3% | Healthcare (GSK, ZOE, IQV) 21.0% | Info services (REL, WKL) 17.7% |
                   Consumer (LULU, SFM, BIRK) 15.7% | Industrials (QXO-PB, KLR) 8.1% | Fintech EDEN 6.5% | Internet/SOTP PRX 5.8% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.2% | USD 35.6% | GBp 21.2% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use the 12-11 closes at today's FX
  (commission $5 ≈ €4.63). There are no Trim signals, because no position is ≥20% weight.

  SAP: **Trim 50%, sell 4 of 7 (new mechanical Exit).** Expected proceeds: ~€732. Gross gain €186, CGT €39, net ≈ +€142
    after commission. Keep 3 shares with a stop at ~€175.80 (close − 1.5×ATR €4.90). A full exit would raise ~€1,282,
    net ≈ +€252 after €68 CGT.
  ADBE: **Full Exit** (mechanical Exit; the $230.20 stop has been broken since 12-01). Expected proceeds: ~$1,039 (~€963).
    Realized ≈ −€199. No CGT.
  LULU: **Full Exit**, sell all 18. The $96 trigger fired on 12-10 and the stock is still below it. Expected proceeds:
    ~$1,722 (~€1,596). Realized ≈ −€291. No CGT.
  BIRK: **Full Exit**, sell all 25. The 12-11 close confirms the gap down (RSI 24.0). Expected proceeds: ~$631 (~€585).
    Realized ≈ −€163. No CGT. Check the cause first, but the trend rule says sell either way.
  EDEN: **Full Exit**, now a mechanical Exit as well as below the €25.77 floor. Expected proceeds: ~€1,091. Realized
    ≈ −€108. No CGT.
  ERO: **Full Exit**, $11.05 under the $31.50 stop. Expected proceeds: ~$614 (~€569). Realized ≈ −€404. No CGT.
  PRX: **Full Exit on the €33.03 line** (€32.23). Expected proceeds: ~€967. Realized ≈ −€273. No CGT.
  SFM: **Full Exit on the $60.85 stop** ($49.04). Expected proceeds: ~$490 (~€454). Realized ≈ −€293. No CGT.
  The seven full exits total ~€6,225 gross (37% of the long book), for about −€1,731 realized. That loss carries forward
  against CGT, and it more than covers the SAP trim's gain.
  FLUT: Watch, no action. One share is worth ~€63, so a $5 commission would be ~7%.
  KLR: **Optional.** It closed at 2,868p, back below the 2,900p sell-all-10 line set in November. All 10 shares are
    free-ridden, though, and at ~€343 the commission is 1.35%, above the 1% minimum-trade rule. Sell only if it breaks
    lower (RSI 45.3 now).

  ORCL put: **Bank it before the results (lean). Your call.** ORCL is at $97.18, $22.82 in the money, with 5 days to the
    12-18 expiry. The Turso mark is ~$22.76/sh (~€2,109, 2.1× the €982 cost). Closing nets ≈ +€886 after CGT (~€237) and
    commission. ORCL reports around 12-14 (date unconfirmed), and a rebound to $110 would roughly halve the put.
  NBIS put: NBIS fell to $84.29 (−6.6%), now $5.71 in the money on the $90 strike. Hand mark ~$21.39/sh (~€1,982, 4.1×
    the €479 cost) at 80% vol, with 186 days left. Closing nets ≈ +€1,183 after CGT (~€316) and commission. Check the real
    bid first. Taking half the gain off is reasonable.
  PLTR put: Hold, or treat it as a write-off. Turso mark ~$3.33/sh (~€309, 43% of the €715 cost) with 96 days left.
    PLTR is at $179.83.
  ORCL short: Hold. Unrealized +$287 (+€266, +37.1%). Tighten the cover line to ~$107.00 (close + 1.5×ATR $6.56) before
    the results.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. QXO-PB (RSI 51.3) and ACN (RSI 50.3,
  MACD now bearish) both miss, and ACN reports on 12-17.

  ── NEW POSITIONS ──────────────────────────────────────
  IAG:  Enter at ~470.6p (starter). The 460p reclaim trigger fired on 12-11 (+3.4% on 2.5× volume) — Turso 5/5, MF#16
        Stop: 457.5p | Size: €750 (RSI 66.3 > 65)
  STR:  Enter at ~€113.20 (RSI 63.8, MACD bullish, above SMA50 €104.78) — Turso 5/5, MF#38
        Stop: €108.79 | Size: €1,000
  MONY: Wait for a pullback to ~225p (235p now, RSI 70.0, extended) — Turso 5/5, MF#22
        Stop: 212.6p | Size: €750
  **CTSH and NEM are dropped.** On 12-11 both fell to a Hold technical rating (CTSH $61.42, RSI 45; NEM $108.16, still
  below SMA50), so they no longer pass the screen's Buy gate. Cash of €1,895 covers IAG plus STR. The recommended exits
  would add ~€6,225. The recorder was called for all three ideas; any that already has a live card is skipped as a
  duplicate.

INVESTMENT OPPORTUNITIES
  5/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2, EY 20.1%,
        ROIC 27.5% | MF#16
  Entry: ~470.6p | Stop: 457.5p (1.5×ATR 8.7p) | Size: €750 | RSI: 66.3 | MACD: Bullish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bullish MACD.
  Portfolio fit: Industrials are 8.1% and GBp is 21%, so it adds a cheap cyclical away from USD and tech. It brings
  airline risk (fuel, demand). It is a starter size because RSI is above 65 after Friday's breakout.

  5/5 · STR (Morningstar-EU, Industrials — Strabag SE) — Magic Formula pass, P/E 12.4, EY 12.7%, ROIC 23.5% | MF#38
  Entry: ~€113.20 | Stop: €108.79 (1.5×ATR €2.94) | Size: €1,000 | RSI: 63.8 | MACD: Bullish
  Conviction: MF#38; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 64.
  Portfolio fit: It adds EUR-denominated construction exposure that doesn't overlap the tech and consumer exits.
  Volume is thin (~40k shares/day), so use a limit order. With IAG, Industrials would rise to ~18%.

  5/5 · MONY (FTSE 350, Communication Services — MONY Group) — Magic Formula pass, P/E 13.0, EY 11.0%, ROIC 33.6% | MF#22
  Entry: pullback to ~225p (235p now) | Stop: 212.6p (1.5×ATR 8.3p) | Size: €750 | RSI: 70.0 | MACD: Bullish
  Conviction: MF#22; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD.
  Portfolio fit: A new sector for the book (UK price comparison, high ROIC). It is extended, ~14% above SMA50, so this
  is a watch candidate and not a buy at market.

  Also considered: **BAMNB** (5/5, MF#36, RSI 65.1; a third Industrials pick), **GAMA** (5/5, RSI 66.9) and **AUTO**,
  **WSE**, **GTT**, **RMV** (4/5, no MF pass). **AF** is RSI 75.2, extended. **BMY** is now a Hold rating.

FREE RIDE OPPORTUNITIES
  WKL: Sell 12 of 15 shares at €93.88 → ~€1,127 proceeds covers cost basis (€1,066)
  Free position: 3 shares at zero effective cost | Current value: ~€282
  Status: Execute recommended (lean) — RSI 65.7, above 65. Nets ~€1,065 after CGT (€57) and commission, about equal to cost.

  REL: Sell 32 of 40 shares at 3,255p → ~€1,247 proceeds covers cost basis (€1,238)
  Free position: 8 shares at zero effective cost | Current value: ~€312
  Status: Monitor — hold thesis, execute at next RSI extension. RSI 64.4 has slipped under 65. It nets ~€1,188 after CGT
  (€54) and commission, so it covers cost before tax only.

  ACN: Sell 4 of 6 shares at €220.70 → ~€883 proceeds covers cost basis (€847)
  Free position: 2 shares at zero effective cost | Current value: ~€441
  Status: Monitor — hold thesis, execute at next RSI extension (RSI 50.3). Earnings 12-17.

  SAP: no longer qualifies. Covering cost takes 6 of 7 shares, which leaves 1 free share. The trim above is the action.
  IQV: ✅ Already free-ridden (3 shares, ~€711).
  KLR: ✅ Already free-ridden (10 shares, ~€343).
  ZOE (+22.3%) and GSK don't qualify (P&L under 25%).

PORTFOLIO RISKS TO WATCH
  - The book has eight standing sell signals: seven full exits worth ~€6,225 (37% of the long book) plus the new SAP trim.
    None has been executed, and the exits have been accumulating since October.
  - The bearish overlay (3 puts + ORCL short) is worth ~€4,665, 20% of net value, and is the main offset to the long book.
    The ORCL put (~€2,109) expires 12-18, just after ORCL's results (~12-14).
  - Results: ORCL around 12-14 and ACN on 12-17. ACN's MACD has turned bearish going into them.
  - BIRK's −23% gap is now confirmed by a second session, but its cause is still unchecked.
  - Data: no stop orders are in place on any position. The NBIS option row in Turso is still missing its
    strike/expiry/type, so its mark is a hand calculation.
  - Row-level data quality: check_data_quality.py finished in a few minutes (it hung on 12-09 and 12-10). It found 238
    non-ok rows: 2 auto-recovered (SPI, REC), 114 at 3+ failures (not retried) and 122 still failing.
    **NEEDS MANUAL REVIEW (34 consecutive failures):** ACN and ZOE (EU fundamentals, "no sa_prefix") and QXO-PB (US
    fundamentals). This is why the three have no or a borrowed MF rank, and it looks like a fixable mapping bug.
    Still failing, but benign: BIRK, ERO and SAP have no us-gaap filings (foreign filers), and PRX has no diluted share
    count. None of this affects prices: every holding has a fresh 12-11 price/TA row.

NEXT ACTIONS
  1. ADBE, LULU, BIRK, EDEN: sell all at Monday's open (≈ −€761 realized together). All four are mechanical or trigger exits.
  2. SAP: trim 4 of 7 (≈ +€142 net) and set a stop at ~€175.80 on the remaining 3.
  3. ORCL put: bank ≈ €886 net before the ~12-14 results. NBIS put: check the real bid (≈ €1,183 net at the 80% mark)
     and consider closing half.
  4. ERO, PRX, SFM: execute the standing-rule exits (~€1,990 together, ≈ −€970).
  5. WKL: lean take the free ride (sell 12 of 15, RSI 65.7). REL: wait for RSI back above 65.
  6. New ideas: IAG €750 starter at ~470p; STR €1,000 at ~€113 (limit order); MONY on a pullback to ~225p. Approve or
     reject the Pending Trade Idea cards. CTSH and NEM have dropped off the screen.
  7. ACN results 12-17: reassess its free ride after them.
════════════════════════════════════════════════════════
