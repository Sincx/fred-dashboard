════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-21
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Monday 12-21, 23:39 CET (the Monday 23:30 slot). The last briefing was Sunday night's 12-20 run.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01, so there is nothing new to narrate.
Pipeline health: **OK, all tracked tasks healthy.**
**Prices: Mon 12-21 closes from a direct Yahoo fetch.** Turso still holds Fri 12-18 bars, because refresh-technicals runs at
07:17 and hasn't seen Monday yet. RSI/MACD/SMA50/ATR below are recomputed on Monday's closes. The wiki price columns,
which are synced from Turso, stay on Friday until tomorrow's refresh.
FX: EUR/USD 1.0708 (was 1.0675) | GBP/EUR 1.1932 (was 1.1964).
A quiet Monday for the long book (flat in EUR). NBIS fell −6.4% to $99.37, which helps the NBIS put. ORCL +0.4% ($120.98),
PLTR +1.4% ($207.04).

PORTFOLIO SNAPSHOT
  Positions:        20 open (17 long equity, 1 short, 2 options). The ORCL put expired 12-18 but Turso still lists it as open.
  Total Value:      ~€20,670 (estimated: long equity €16,631 + options ~€1,987 + ORCL short unrealized +€157 + cash €1,895)
                    **+€111 vs Sunday night's €20,559.** NBIS put +€135 (last trade $20.00, from $18.50). PLTR put −€20.
                    ORCL short −€3. Long equity flat: BIRK +3.0%, PRX +2.7%, ZOE +2.0% and SAP +1.6% offset ERO −2.6%,
                    QXO-PB −2.4%, ACN −2.2% and a slightly stronger euro.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +65.9% (ACN +47.3%, SAP +39.1%, WKL +34.4%, REL +26.1%)
  Worst Performer:  ERO −42.3% (SFM −40.2%, FLUT −22.1%, LULU −20.3%, ADBE −18.9%)
  Largest Position: GSK (9.4% of long book; REL 9.4%, LULU 9.1%, WKL 8.6%, SAP 8.0%, ACN 7.5%)
  FX:               EUR/USD 1.0708 | GBP/EUR 1.1932

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +65.9%     │ 61.3    │ ↑     │ Hold     │ free-ridden       │ 699 │
  │ ACN      │ +47.3%     │ 44.5    │ ↓     │ Watch    │ −2.2% Mon         │ —   │
  │ SAP      │ +39.1%     │ 49.5    │ ↓     │ Watch    │ MACD now bullish  │ 423 │
  │ WKL      │ +34.4%     │ 66.2    │ ↑     │ Hold     │ FR, RSI > 65      │ 148 │
  │ REL      │ +26.1%     │ 62.5    │ ↑     │ Watch    │ FR qualifies      │ 288 │
  │ ZOE      │ +21.5%     │ 56.5    │ ↑     │ Watch    │ MACD bearish      │ —   │
  │ KLR      │ +18.9%     │ 47.4    │ ↓     │ Watch    │ < 2,900p line     │ 57  │
  │ GSK      │ −3.3%      │ 41.4    │ ↓     │ Watch    │ below SMA50       │ 47  │
  │ EDEN     │ −5.1%      │ 52.3    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −12.7%     │ 44.3    │ ↓     │ Watch    │ −2.4% Mon         │ —   │
  │ BIRK     │ −16.1%     │ 36.8    │ ↓     │ EXIT     │ RSI 37            │ 268 │
  │ PRX      │ −18.6%     │ 57.5    │ ↓     │ Watch    │ back > €33.03 line│ 594 │
  │ ADBE     │ −18.9%     │ 36.0    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ LULU     │ −20.3%     │ 35.3    │ ↓     │ EXIT     │ < $96 trigger     │ 35  │
  │ FLUT     │ −22.1%     │ 50.2    │ ↓     │ Watch    │ 1 share           │ —   │
  │ SFM      │ −40.2%     │ 39.2    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −42.3%     │ 36.3    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +21.7%     │ 59.7    │ ↑     │ Hold     │ trend up (bad)    │ 617 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop or floor is broken, so the sale is still recommended.
  All rows on Mon 12-21 closes (direct Yahoo). MF# is the full-universe rank from Turso, unchanged from Sunday. EDEN, ZOE,
  ACN, FLUT and QXO-PB have no MF rank.
  Changes vs Sunday night: **SFM Exit → Watch*** (MACD ticked back to bullish; still far below the $60.85 stop).
  **PRX Watch* → Watch**: €33.53 closed back above the €33.03 line, so the standing-rule exit is withdrawn (it is €0.06
  under its SMA50). **SAP** MACD turned bullish (RSI 49.5, still below SMA50). **WKL** RSI rose to 66.2.

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.4%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.2% | Healthcare (GSK, ZOE, IQV) 20.9% | Info services (REL, WKL) 18.0% |
                   Consumer (LULU, SFM, BIRK) 15.6% | Industrials (QXO-PB, KLR) 7.7% | Fintech EDEN 6.8% | Internet/SOTP PRX 6.0% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.9% | USD 35.3% | GBp 20.8% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use Mon 12-21 closes and tonight's FX
  (commission $5 ≈ €4.67). There are no Trim signals, because no position is ≥20% weight.

  ORCL short (5 sh): **Cover.** ORCL held above its $117.96 SMA50 with a bullish MACD (RSI 59.7). The short is still
    +$168 (+€157, +21.7%). Covering nets ≈ +€119 after CGT (€33) and commission. If you keep it, the stop is ~$130.6
    (close + 1.5×ATR $6.42).
  LULU: **Full Exit**, sell all 18 (mechanical Exit; $89.94 is below the $96 trigger). Expected proceeds: ~$1,619
    (~€1,512). Realized ≈ −€385. No CGT.
  ADBE: **Full Exit**, sell all 5 (mechanical Exit; $202.61 is well under the $230.20 stop). Expected proceeds: ~$1,013
    (~€946). Realized ≈ −€221. No CGT.
  BIRK: **Full Exit**, sell all 25 (RSI 36.8, below SMA50, MACD bearish, despite +3.0% Monday). Expected proceeds: ~$673
    (~€629). Realized ≈ −€120. No CGT.
  SFM: **Full Exit** on the broken $60.85 stop ($47.91), even though the mechanical signal eased to Watch. Expected
    proceeds: ~$479 (~€447). Realized ≈ −€301. No CGT.
  ERO: **Full Exit**, $11.40 under the $31.50 stop. Expected proceeds: ~$603 (~€563). Realized ≈ −€412. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€25.19). Expected proceeds: ~€1,134. Realized ≈ −€60.
  The six full exits total ~€5,231 gross (31% of the long book), for about −€1,499 realized. With the ORCL put's −€982,
    the carry-forward loss comfortably covers any gains from the free rides or the ORCL cover.
  PRX: **Exit withdrawn.** Back above the €33.03 line at €33.53 (+2.7%). Hold, and sell if it closes below €33.03 again.
  SAP: Hold all 7 with a stop at ~€183.3 (close − 1.5×ATR €4.58).
  ACN: Hold. RSI 44.5, below its SMA50; the free ride now leaves only 1 share (see below).
  FLUT: Watch, no action. One share is worth ~€67, so a $5 commission would be ~7%.
  KLR: **Optional.** 2,876p is below the 2,900p sell-all-10 line, but all 10 shares are free-ridden and at ~€343 the
    commission is ~1.4%, above the 1% minimum-trade rule. Sell only if it breaks lower (stop ~2,760p).

  NBIS put: NBIS fell −6.4% to $99.37, now $9.37 out of the money on the $90 strike. The contract last traded at $20.00
    (~€1,868, 3.9× the €479 cost) on **one contract**, so the real bid may differ. Closing at ~$20 nets ≈ +€1,092 after
    CGT (~€292) and commission. One contract, all or nothing. **Lean close** with a limit near the last trade: it has
    swung $18.50–$27.60 in a week on very thin volume.
  PLTR put: **Write-off, hold.** Last trade $1.28 (~€120, 17% of the €715 cost), 88 days left, PLTR $207.04. Selling
    recovers almost nothing after commission.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. SAP (RSI 49.5, bullish), KLR (47.4,
  bullish), FLUT (50.2, bullish) and SFM/ERO (bullish) have the momentum but sit below their SMA50.

  ── NEW POSITIONS ──────────────────────────────────────
  MU:   Enter at ~$800.00, 1 share ≈ €747 (starter) — Turso 5/5, MF#14, Burry long
        Stop: $710.80 | Size: €750
  MONY: Enter on a pullback to ~225p (RSI 70.1 is extended) — Turso 5/5, MF#22
        Stop: 213.5p | Size: €750
  IAG:  Enter at ~460.4p (starter) — Turso 4/5 (MACD bearish), MF#16
        Stop: 448.5p | Size: €750
  Cash of €1,895 covers two of the three, and the recommended exits would add ~€5,231. All three already have live Pending
  Trade Idea cards (MU 12-17, MONY 12-13, IAG 11-26), so the recorder skipped them as duplicates tonight.

INVESTMENT OPPORTUNITIES
  5/5 · MU (S&P 500, Technology — Micron Technology) — Magic Formula pass, P/E 11.9, EY 10.7%, ROIC 93.4% | MF#14
  Entry: ~$800.00 | Stop: $710.80 (1.5×ATR $59.5) | Size: €750 (1 share) | RSI: 54.1 | MACD: Bullish
  Conviction: MF#14; Magic Formula pass; corroborated by investor:burry, briefing-recommendation; bullish MACD; RSI healthy at 55.
  Portfolio fit: Tech is 21.2% and would fall to ~15% if the ADBE exit goes through. Just above its $787 SMA50 after
  −0.8% Monday. A memory long pulls against the bearish AI-infra puts. The stop is wide (~11%) because MU's ATR is ~7.4%
  of price.

  5/5 · MONY (FTSE 350, Communication Services — MONY Group) — Magic Formula pass, P/E 13.0, EY 11.0%, ROIC 33.6% | MF#22
  Entry: ~225p pullback (last 238.2p) | Stop: 213.5p (1.5×ATR 7.6p) | Size: €750 | RSI: 70.1 | MACD: Bullish
  Conviction: MF#22; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD (RSI now 70, extended).
  Portfolio fit: A new sector for the book (UK price comparison, high ROIC) and adds GBp. It rose +1.8% Monday to 12%
  above its 212p SMA50 and RSI crossed 70, so this is a watch candidate: wait for a dip toward ~225p.

  4/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2, EY 20.1%,
        ROIC 27.5% | MF#16
  Entry: ~460.4p | Stop: 448.5p (1.5×ATR 7.9p) | Size: €750 | RSI: 57.0 | MACD: Bearish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bearish MACD; RSI healthy at 57.
  Portfolio fit: Industrials are 7.7%. A cheap cyclical away from USD and tech, with airline risk (fuel, demand). +1.1%
  Monday, above its 438p SMA50; MACD is still bearish, hence starter size.

  Skipped: **GAMA** (5/5, MF#70, RSI 66.7): its flat 1,109–1,114p range with a tiny ATR still looks like a pending
  takeover offer, so it stays excluded until that's checked. Also considered: **AUTO**, **WSE**, **VLO** (4/5, ranked
  but no MF pass), **BAMNB** (4/5, MF#36), **STR** (4/5, MF#38, card still open). **AF** is RSI 65.2. Screen scores use
  Turso's Fri 12-18 bars.

FREE RIDE OPPORTUNITIES
  WKL: Sell 12 of 15 shares at €95.50 → ~€1,146 proceeds covers cost basis (€1,066)
  Free position: 3 shares at zero effective cost | Current value: ~€287
  Status: Lean execute. RSI 66.2 is above 65 and approaching overbought. Nets ~€1,081 after CGT (~€62) and commission.

  REL: Sell 32 of 40 shares at 3,259p → ~£1,043 (~€1,244) proceeds covers cost basis (~£1,034 / €1,234)
  Free position: 8 shares at zero effective cost | Current value: ~€311
  Status: Monitor. REL is +26.1%, RSI 62.5; execute at the next RSI extension above 65.

  IQV: ✅ Already free-ridden (3 shares, ~€762).
  KLR: ✅ Already free-ridden (10 shares, ~€343).
  ACN drops out: at €207.80 it needs 5 of 6 shares, leaving only 1 free share. SAP needs 6 of 7 (1 free). ZOE (+21.5%)
  and GSK are under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - The bearish overlay (2 puts + ORCL short) is ~€2,144, 10% of net value. The NBIS put mark rests on a single-contract
    last trade; the real bid could be well below $20.
  - Six standing full-exit signals (~€5,231, 31% of the long book) remain unexecuted, and no stop orders are in place on
    any position.
  - Turso still shows the expired ORCL put as open. Until it's closed from the statement, Turso-derived options totals
    include a dead €982 row at zero value.
  - Row-level data quality: no rows auto-recovered tonight. Holdings affected: ACN and ZOE (EU fundamentals, "no
    sa_prefix") and QXO-PB (US fundamentals), each at 34 consecutive failures (NEEDS MANUAL REVIEW), which is why they
    have no MF rank. Most other persistent failures are EU/Nordic fundamentals and crypto rows.
  - Price timing: Turso has no Monday 12-21 bars yet (07:17 refresh), and US 12-15 is still a hole in its history.

NEXT ACTIONS
  1. ORCL short: cover all 5 (≈ +€119 net), or set a stop at ~$130.6.
  2. NBIS put: check the real bid; lean close with a limit near $20 (≈ +€1,092 net).
  3. LULU, ADBE, BIRK: sell all (≈ −€726 realized together).
  4. SFM, ERO, EDEN: execute the standing-rule exits (~€2,144 together, ≈ −€773).
  5. WKL: lean take the free ride (sell 12 of 15). Watch REL for the next RSI extension.
  6. PRX: exit withdrawn; sell only on a close back below €33.03.
  7. New ideas: MU 1 share at ~$800; IAG €750 at ~460p; MONY €750 only on a dip to ~225p. Approve or reject the Pending
     Trade Idea cards (STR's is still open too). Check GAMA for a takeover offer.
  8. Close the expired ORCL $120 put in Turso from the IBKR statement (−€982 realized).
════════════════════════════════════════════════════════
