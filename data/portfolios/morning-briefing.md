════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-20
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Sunday 12-20, 23:40 CET (the Sunday 23:30 slot). The last briefing was the Thu 12-17 run. There is no Friday or
Saturday slot, so this is the first briefing to see Thursday's and Friday's sessions.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01, so there is nothing new to narrate.
Pipeline health: **OK, all tracked tasks healthy.**
**Prices: all fresh.** Every holding (US, UK and EU, including ACN and QXO-PB) is on **Fri 12-18 closes** from Turso, with
RSI/MACD/SMA50 recomputed on those bars. US 12-15 is still a hole in Turso's history, so the US indicators skip one day.
FX: EUR/USD 1.0675 (was 1.0730) | GBP/EUR 1.1964 (was 1.1922).
**The ORCL $120 put expired worthless on Friday 12-18.** ORCL closed at **$120.46**, $0.46 above the strike (the contract
last traded at $0.02). The whole €982 premium is lost. Turso still lists the put as open: that row needs closing from the
real IBKR statement. This task does not write trades.
AI infrastructure kept bouncing: ORCL +7.2% over Thu–Fri ($112.42 → $120.46), NBIS +13.7% ($93.40 → $106.17) and PLTR
+11.6% ($182.96 → $204.26).
Option marks: NBIS and PLTR use Friday's last traded contract price from Yahoo (NBIS $18.50 on 3 contracts, PLTR $1.49).
options_pricing.py now has the NBIS strike and expiry, but its 129% vol gives $25.64. An 80% hand mark gives ~$13.6. The
last trade sits between the two and is used here. Treat it as a last trade, not a bid.

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18.
  Total Value:      ~€20,559 (estimated: long equity €16,631 + options ~€1,873 + ORCL short unrealized +€160 + cash €1,895)
                    **−€483 vs Thursday night's €21,042.** The expired ORCL put took −€709. Long equity rose +€293
                    (ACN +4.9% after results, REL, WKL and IQV firmer, and the weaker euro lifted USD holdings).
                    NBIS put +€83 (re-marked at the last trade). PLTR put −€113. ORCL short −€36.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +64.0% (ACN +50.6%, SAP +36.9%, WKL +33.8%, REL +25.8%)
  Worst Performer:  SFM −40.8% (ERO −40.7%, FLUT −22.9%, PRX −20.7%, LULU −19.7%)
  Largest Position: GSK (9.4% of long book; REL 9.4%, LULU 9.2%, WKL 8.6%, SAP 7.9%, ACN 7.7%)
  FX:               EUR/USD 1.0675 | GBP/EUR 1.1964

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +64.0%     │ 58.6    │ ↑     │ Hold     │ free-ridden       │ 699 │
  │ ACN      │ +50.6%     │ 47.2    │ ↓     │ Watch    │ post-results +4.9%│ —   │
  │ SAP      │ +36.9%     │ 45.8    │ ↓     │ Watch    │ MACD bearish      │ 423 │
  │ WKL      │ +33.8%     │ 65.2    │ ↑     │ Hold     │ FR, RSI > 65      │ 148 │
  │ REL      │ +25.8%     │ 62.0    │ ↑     │ Watch    │ FR qualifies      │ 288 │
  │ ZOE      │ +19.1%     │ 53.2    │ ↑     │ Watch    │ MACD bearish      │ —   │
  │ KLR      │ +18.9%     │ 47.1    │ ↓     │ Watch    │ < 2,900p line     │ 57  │
  │ GSK      │ −3.3%      │ 41.4    │ ↓     │ Watch    │ slipped < SMA50   │ 47  │
  │ EDEN     │ −5.5%      │ 50.7    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −10.5%     │ 46.9    │ ↓     │ Watch    │ —                 │ —   │
  │ ADBE     │ −17.9%     │ 37.6    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ BIRK     │ −18.5%     │ 33.1    │ ↓     │ EXIT     │ RSI 33            │ 268 │
  │ LULU     │ −19.7%     │ 36.2    │ ↓     │ EXIT     │ < $96 trigger     │ 35  │
  │ PRX      │ −20.7%     │ 52.2    │ ↓     │ Watch*   │ < €33.03 line     │ 594 │
  │ FLUT     │ −22.9%     │ 48.9    │ ↓     │ Watch    │ 1 share           │ —   │
  │ ERO      │ −40.7%     │ 38.1    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ SFM      │ −40.8%     │ 36.9    │ ↓     │ EXIT     │ < $60.85 stop     │ 132 │
  │ ORCL (S) │ +22.1%     │ 59.3    │ ↑     │ Hold     │ trend turned up   │ 617 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended.
  All rows on Fri 12-18 closes. MF# is the full-universe rank from Turso; small drifts (IQV 701→699, SAP 425→423) are
  universe churn. EDEN, ZOE, ACN, FLUT and QXO-PB have no MF rank.
  Changes vs Thursday night: **ACN Exit → Watch.** The post-results bar is +4.9% to €212.50, RSI 47, so the Exit didn't
  hold. **SAP Exit → Watch** (RSI recovered to 45.8, still below its €198.93 SMA50, MACD bearish). **SFM Watch* → Exit**
  (MACD back to bearish). **ORCL short Watch → Hold** (ORCL is now above its $118.36 SMA50 with a bullish MACD, which is
  bad for a short). **GSK** slipped below its SMA50 (1,876p vs 1,896p).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.4%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.3% | Healthcare (GSK, ZOE, IQV) 20.8% | Info services (REL, WKL) 17.9% |
                   Consumer (LULU, SFM, BIRK) 15.5% | Industrials (QXO-PB, KLR) 7.9% | Fintech EDEN 6.8% | Internet/SOTP PRX 5.9% |
                   Materials ERO 3.5% | iGaming FLUT 0.4%
  Currency split:  EUR 43.6% | USD 35.5% | GBp 20.9% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Fri 12-18 closes and tonight's FX
  (commission $5 ≈ €4.68). There are no Trim signals, because no position is ≥20% weight.

  ORCL put: **Expired worthless 12-18** (ORCL $120.46 vs $120 strike). Realized −€982 (the full premium), which adds to
    the CGT loss carry-forward. Nothing to do at the broker; close the row in Turso from the statement.
  ORCL short (5 sh): **Cover.** The earnings bounce has carried ORCL +11% in four sessions, back above its SMA50 with a
    bullish MACD. The short is still +$170 (+€160, +22.1%). Covering nets ≈ +€121 after CGT (€34) and commission. If you
    keep it, the stop is ~$130 (close + 1.5×ATR $6.35). The put hedge that complemented it has expired.
  LULU: **Full Exit**, sell all 18 (mechanical Exit; $90.66 is below the $96 trigger). Expected proceeds: ~$1,632
    (~€1,529). Realized ≈ −€379. No CGT.
  ADBE: **Full Exit** (mechanical Exit; $205.09 is well under the $230.20 stop). Expected proceeds: ~$1,025 (~€961).
    Realized ≈ −€214. No CGT.
  BIRK: **Full Exit**, sell all 25 (RSI 33.1, below SMA50, MACD bearish). Expected proceeds: ~$654 (~€612). Realized
    ≈ −€144. No CGT.
  SFM: **Full Exit**, now a mechanical Exit as well as below the $60.85 stop ($47.43). Expected proceeds: ~$474 (~€444).
    Realized ≈ −€311. No CGT.
  ERO: **Full Exit**, $10.86 under the $31.50 stop. Expected proceeds: ~$619 (~€580). Realized ≈ −€403. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€25.06). Expected proceeds: ~€1,128. Realized ≈ −€71.
  PRX: **Full Exit on the €33.03 line** (€32.63). Expected proceeds: ~€979. Realized ≈ −€261. No CGT.
  The seven full exits total ~€6,233 gross (37% of the long book), for about −€1,783 realized. With the ORCL put's −€982,
    the carry-forward loss comfortably covers any gains from the free rides or the ORCL cover.
  SAP: **Trim withdrawn.** The mechanical Exit eased to Watch (RSI 45.8). Hold all 7 and use a stop at ~€180 (close −
    1.5×ATR €4.74).
  ACN: **Hold.** Results were taken well (+4.9%), and the Exit no longer applies. A free ride is available (see below).
  FLUT: Watch, no action. One share is worth ~€67, so a $5 commission would be ~7%.
  KLR: **Optional.** 2,874p is below the 2,900p sell-all-10 line, but all 10 shares are free-ridden and at ~€344 the
    commission is 1.4%, above the 1% minimum-trade rule. Sell only if it breaks lower (stop ~2,756p).

  NBIS put: NBIS rose to $106.17, now $16.17 out of the money on the $90 strike. The contract last traded at $18.50
    (~€1,733, 3.6× the €479 cost) on thin volume (3 contracts), down from $28.17 on 12-14. Closing at ~$18.50 nets ≈ +€986
    after CGT (~€263) and commission. It's one contract, so it is all or nothing. **Lean close**: the AI-infra bounce has
    already taken ~35% off the contract in a week, and a limit near the last trade locks in most of the gain.
  PLTR put: **Write-off, hold.** Last trade $1.49 (~€140, 20% of the €715 cost), 89 days left, PLTR $204.26 (+11.6% in two
    sessions). Selling recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. KLR (RSI 47, bullish), EDEN (50.7,
  bullish), FLUT (48.9, bullish) and ERO (38, bullish) all have the momentum but sit below their SMA50.

  ── NEW POSITIONS ──────────────────────────────────────
  MU:   Enter at ~$806.37, 1 share ≈ €755 (starter) — Turso 5/5, MF#14, Burry long
        Stop: $714.41 | Size: €750
  MONY: Enter on a pullback to ~225p (RSI 66.6 is above 65) — Turso 5/5, MF#22
        Stop: 213.5p | Size: €750
  IAG:  Enter at ~455.6p (starter) — Turso 4/5 (MACD turned bearish), MF#16
        Stop: 443.7p | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€6,233. All three already have live Pending
  Trade Idea cards, so the recorder skipped them as duplicates tonight.

INVESTMENT OPPORTUNITIES
  5/5 · MU (S&P 500, Technology — Micron Technology) — Magic Formula pass, P/E 11.9, EY 10.7%, ROIC 93.4% | MF#14
  Entry: ~$806.37 | Stop: $714.41 (1.5×ATR $61.3) | Size: €750 (1 share) | RSI: 54.7 | MACD: Bullish
  Conviction: MF#14; Magic Formula pass; corroborated by investor:burry, briefing-recommendation; bullish MACD; RSI healthy at 55.
  Portfolio fit: Tech is 21.3% and would fall to ~15% if the ADBE exit goes through. Just above its $791.84 SMA50 and well
  above the $715 20-day average, after pulling back from an $860 high. A memory long pulls against the bearish AI-infra
  puts. The stop is wide (~11%) because MU's ATR is ~7.6% of price.

  5/5 · MONY (FTSE 350, Communication Services — MONY Group) — Magic Formula pass, P/E 13.0, EY 11.0%, ROIC 33.6% | MF#22
  Entry: ~225p pullback (last 234p) | Stop: 213.5p (1.5×ATR 7.7p) | Size: €750 | RSI: 66.6 | MACD: Bullish
  Conviction: MF#22; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 67.
  Portfolio fit: A new sector for the book (UK price comparison, high ROIC) and adds GBp. It's 11% above its 211p SMA50 and
  near the 240p 30-day high, so wait for a dip toward the 222p 20-day average.

  4/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2, EY 20.1%,
        ROIC 27.5% | MF#16
  Entry: ~455.6p | Stop: 443.7p (1.5×ATR 8.0p) | Size: €750 | RSI: 53.8 | MACD: Bearish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bearish MACD; RSI healthy at 54.
  Portfolio fit: Industrials are 7.9%. A cheap cyclical away from USD and tech, with airline risk (fuel, demand). It fell
  from 5/5 to 4/5 as the MACD crossed bearish; it is still above its 437p SMA50 and 453p 20-day average.

  Skipped: **GAMA** (5/5, MF#70, RSI 66.7) has sat at 1,109–1,114p for 30 days with an ATR of 2.7p (0.25% of price). That
  looks like a stock pinned by a pending takeover offer, not a trading setup, so it is excluded until that's checked.
  Also considered: **BAMNB** (4/5, MF#36), **STR** (4/5, MF#38, its card from earlier runs is still open), **AUTO**,
  **WSE**, **VLO**, **WISE**, **GTT** (4/5, ranked but no MF pass). **AF** is RSI 65.2.

FREE RIDE OPPORTUNITIES
  WKL: Sell 12 of 15 shares at €95.08 → ~€1,141 proceeds covers cost basis (€1,066)
  Free position: 3 shares at zero effective cost | Current value: ~€285
  Status: Lean execute. RSI 65.2 is just above 65 and approaching overbought. Nets ~€1,076 after CGT (~€60) and commission.

  REL: Sell 32 of 40 shares at 3,252p → ~£1,041 (~€1,245) proceeds covers cost basis (~€1,237)
  Free position: 8 shares at zero effective cost | Current value: ~€311
  Status: Monitor. REL is back above +25% (25.8%), RSI 62.0; execute at the next RSI extension above 65.

  ACN: Sell 4 of 6 shares at €212.50 → ~€850 proceeds covers cost basis (~€847)
  Free position: 2 shares at zero effective cost | Current value: ~€425
  Status: Monitor. RSI 47.2 after results; hold the thesis and execute at the next RSI extension.

  IQV: ✅ Already free-ridden (3 shares, ~€756).
  KLR: ✅ Already free-ridden (10 shares, ~€344).
  SAP needs 6 of 7, leaving only 1 free share. ZOE and GSK are under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - The bearish overlay (2 puts + ORCL short) is down to ~€2,033, 10% of net value (13% Thursday, 20% a week ago). ORCL
    expired $0.46 out of the money, and the NBIS put has given back ~€900 of contract value since 12-14 on a thin market.
  - Seven standing full-exit signals (~€6,233, 37% of the long book) remain unexecuted, and SFM has joined the mechanical
    Exits. No stop orders are in place on any position.
  - Turso still shows the expired ORCL put as open. Until it's closed from the statement, options totals in Turso-derived
    views will include a dead €982 row at zero value.
  - Row-level data quality: 226 non-ok rows (down from 1,040 on Thursday). 3 AUTO-RECOVERED (ESCT, SPI, CHIP technicals),
    135 still failing, 88 NEEDS MANUAL REVIEW. Holdings affected: ACN and ZOE (EU fundamentals, "no sa_prefix") and
    QXO-PB (US fundamentals), each now 34 consecutive failures, which is why they have no MF rank. SAP, BIRK and ERO have
    no us-gaap filings facts (foreign filers), and PRX has no diluted share count. The NBIS option_mark failure has cleared.
  - Price history: Turso still has no US 12-15 bars, so US RSI/SMA50 skip one day.

NEXT ACTIONS
  1. ORCL short: cover all 5 (≈ +€121 net), or set a stop at ~$130.
  2. NBIS put: check the real bid on Monday; lean close with a limit near $18.50 (≈ +€986 net).
  3. LULU, ADBE, BIRK, SFM: sell all (≈ −€1,048 realized together).
  4. ERO, EDEN, PRX: execute the standing-rule exits (~€2,687 together, ≈ −€735).
  5. WKL: lean take the free ride (sell 12 of 15). Watch REL and ACN for the next RSI extension.
  6. SAP: hold all 7 with a stop at ~€180 (trim withdrawn).
  7. New ideas: MU 1 share at ~$806; MONY €750 on a dip to ~225p; IAG €750 at ~456p. Approve or reject the Pending Trade
     Idea cards (STR's is still open too). Check GAMA for a takeover offer before it is considered again.
  8. Close the expired ORCL $120 put in Turso from the IBKR statement (−€982 realized).
  9. Backfill the US 12-15 bars in Turso.
════════════════════════════════════════════════════════
