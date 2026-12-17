════════════════════════════════════════════════════════
  PORTFOLIO MANAGEMENT BRIEFING — 2026-12-17
════════════════════════════════════════════════════════
Portfolio management exercise — not financial advice. Confirm independently before trading.

Run context: Thursday 12-17, 23:40 CET (the Thursday 23:30 slot). The last briefing was the Wed 12-16 23:40 run.
Turso check: no new trades or cash_ledger entries for trading-portfolio since 10-01, so nothing new to narrate.
Pipeline health: **OK, all tracked tasks healthy.**
**Prices: better than the last two nights.** Turso now has **Wed 12-16 US closes** (629 rows) and **Tue 12-15 UK/EU closes**,
with RSI/MACD/SMA50 recomputed on those bars. ACN (EU listing) is on 12-16. QXO-PB is on 12-15. The US 12-15 bars are still a hole in Turso
(3 rows), and Thursday's 12-17 closes aren't in Turso or Polygon yet, so **ACN's results (out 12-17) and Thursday's ORCL move
are not in these numbers.**
FX: EUR/USD 1.0730 (was 1.0675) | GBP/EUR 1.1922 (was 1.1954). A stronger euro trims the EUR value of USD holdings ~0.5%.
**ORCL kept rising: +3.8% to $112.42 on Wednesday 12-16** (after +9.9% on Tuesday's earnings beat). The ORCL put is now
only $7.58 in the money with **one trading day left (expires Friday 12-18)**. NBIS also bounced +9.2% to $93.40, so the
NBIS put is now $3.40 out of the money.
Options: ORCL and PLTR marks are from options_pricing.py (ORCL 64.4% vol, PLTR 64.8%). NBIS is a hand Black-Scholes mark
at 80% vol (Turso still has no strike or expiry for NBIS).

PORTFOLIO SNAPSHOT
  Positions:        21 open (17 long equity, 1 short, 3 options)
  Total Value:      ~€21,042 (estimated: long equity €16,338 + options ~€2,612 + ORCL short unrealized +€196 + cash €1,895)
                    **−€873 vs Wednesday night's €21,915.** Options −€731 (NBIS put −€292 on the NBIS bounce, ORCL put −€385
                    as ORCL rose another 3.8%, PLTR put −€54). Long equity −€122 (US 12-15→12-16: IQV +4.3%, ADBE +1.6%,
                    LULU flat, ERO −3.3%, SFM −3.3%, BIRK −2.2%, FLUT −2.6%; UK/EU 12-14→12-15: WKL +0.4%, REL −1.6%,
                    GSK −1.6%, ZOE −2.8%, ACN −4.3% before results; stronger euro). ORCL short −€21.
  Available Cap:    €1,895.31 cash
  Best Performer:   IQV +63.2% (ACN +43.6%, SAP +34.3%, WKL +33.9%)
  Worst Performer:  ERO −42.8% (SFM −41.9%, FLUT −27.8%, PRX −21.4%, BIRK −21.2%)
  Largest Position: GSK (9.8% of long book; REL 9.4%, LULU 9.3%, WKL 8.7%, SAP 7.9%, ACN 7.4%)
  FX:               EUR/USD 1.0730 | GBP/EUR 1.1922

POSITION SIGNALS
  ┌──────────┬────────────┬─────────┬───────┬──────────┬───────────────────┬─────┐
  │ Ticker   │ P&L%       │ RSI(14) │ vs50d │ Signal   │ Catalyst          │ MF# │
  ├──────────┼────────────┼─────────┼───────┼──────────┼───────────────────┼─────┤
  │ IQV      │ +63.2%     │ 57.4    │ ↑     │ Hold     │ back above SMA50  │ 701 │
  │ ACN      │ +43.6%     │ 39.6    │ ↓     │ EXIT     │ results 12-17     │ —   │
  │ SAP      │ +34.3%     │ 38.0    │ ↓     │ EXIT     │ trim 4 of 7       │ 425 │
  │ WKL      │ +33.9%     │ 68.4    │ ↑     │ Hold     │ FR, RSI > 65      │ 146 │
  │ REL      │ +24.4%     │ 59.1    │ ↑     │ Hold     │ —                 │ 288 │
  │ KLR      │ +17.2%     │ 42.4    │ ↓     │ Watch    │ < 2,900p          │ 57  │
  │ ZOE      │ +15.1%     │ 46.3    │ ↑     │ Watch    │ MACD bearish      │ —   │
  │ GSK      │ −1.2%      │ 47.3    │ ↑     │ Watch    │ MACD bearish      │ 47  │
  │ EDEN     │ −7.7%      │ 43.4    │ ↓     │ Watch*   │ < €25.77 floor    │ —   │
  │ QXO-PB   │ −13.2%     │ 41.8    │ ↓     │ Watch    │ 12-15 price       │ —   │
  │ LULU     │ −19.8%     │ 34.5    │ ↓     │ EXIT     │ < $96 trigger     │ 35  │
  │ ADBE     │ −19.4%     │ 33.4    │ ↓     │ EXIT     │ < $230.20 stop    │ 23  │
  │ PRX      │ −21.4%     │ 50.1    │ ↓     │ Watch*   │ < €33.03 line     │ 596 │
  │ FLUT     │ −27.8%     │ 39.3    │ ↓     │ Watch    │ 1 share           │ —   │
  │ BIRK     │ −21.2%     │ 29.0    │ ↓     │ EXIT     │ RSI 29            │ 268 │
  │ SFM      │ −41.9%     │ 33.2    │ ↓     │ Watch*   │ < $60.85 stop     │ 132 │
  │ ERO      │ −42.8%     │ 32.5    │ ↓     │ Watch*   │ < $31.50 stop     │ 71  │
  │ ORCL (S) │ +27.3%     │ 53.1    │ ↓     │ Watch    │ put expires 12-18 │ 619 │
  └──────────┴────────────┴─────────┴───────┴──────────┴───────────────────┴─────┘
  * Mechanical Watch, but a standing stop, floor or line is broken, so the sale is still recommended.
  US rows on 12-16 closes, UK/EU on 12-15 (ACN 12-16), QXO-PB 12-15; RSI/MACD/SMA50 come from the same bars.
  MF# is the full-universe rank from Turso, unchanged. EDEN, ZOE, ACN, FLUT and QXO-PB have no MF rank.
  Changes vs Wednesday night: **ACN moves from Watch to Exit** (RSI 39.6, below the €217.13 SMA50, MACD bearish), but that
  is on the 12-16 bar, before its results. **IQV moves from Watch to Hold** ($267.56, back above its $263.54 SMA50).
  **EDEN moves from Exit to mechanical Watch** (RSI recovered to 43.4), but it's still below the €25.77 floor. **ORCL short
  moves from Review to Watch** (RSI 53 after the bounce, still below its $119.12 SMA50).

PORTFOLIO SHAPE
  Concentration:   OK — no position ≥25% (largest GSK 9.8%)
  Sector spread:   Tech/Software (SAP, ACN, ADBE) 21.0% | Healthcare (GSK, ZOE, IQV) 21.1% | Info services (REL, WKL) 18.1% |
                   Consumer (LULU, SFM, BIRK) 15.6% | Industrials (QXO-PB, KLR) 7.8% | Fintech EDEN 6.7% | Internet/SOTP PRX 5.9% |
                   Materials ERO 3.4% | iGaming FLUT 0.4%
  Currency split:  EUR 43.4% | USD 35.3% | GBp 21.2% (long book)

TODAY'S TRADE IDEAS
  ── SELLS / TRIMS ──────────────────────────────────────
  These are recommendations only, and nothing has been executed. Proceeds use 12-16 US / 12-15 UK-EU prices and tonight's FX
  (commission $5 ≈ €4.66). There are no Trim signals, because no position is ≥20% weight.

  ORCL put: **Sell it at Friday's open. It expires Friday 12-18.** On the $112.42 close it is $7.58 in the money, marked
    ~$7.61/sh (~€709, 72% of the €982 cost). Closing realizes ≈ −€278 after commission (a loss, so no CGT). Above $120 at
    Friday's close it expires worthless. Thursday's ORCL close isn't in the data yet, so check the live price first.
  ORCL short (5 sh): **Lean cover, or at least set a stop at ~$121.60 (close + 1.5×ATR $6.12).** The earnings catalyst has
    passed and was a beat, and ORCL is up 13.8% in two sessions. Unrealized +$211 (+€196, +27.3%); covering nets ≈ +€151
    after CGT (€40) and commission.
  ACN: **New mechanical Exit, but wait for the post-results bar.** The signal is from the 12-16 close (€202.60), before
    Thursday's results. If the 12-17 bar keeps it below the €217.13 SMA50 with RSI under 40, sell all 6. Expected proceeds:
    ~€1,216. Gross gain €369, CGT €77, net ≈ +€287 after commission.
  LULU: **Full Exit**, sell all 18 (mechanical Exit; $90.50 is below the $96 trigger). Expected proceeds: ~$1,629
    (~€1,518). Realized ≈ −€379. No CGT.
  ADBE: **Full Exit** (mechanical Exit; the $230.20 stop has been broken since 12-01). Expected proceeds: ~$1,006 (~€938).
    Realized ≈ −€231. No CGT.
  BIRK: **Full Exit**, sell all 25 (RSI 29.0, still below its SMA50 after the −23% gap). Expected proceeds: ~$632 (~€589).
    Realized ≈ −€163. No CGT.
  ERO: **Full Exit**, $11.60 under the $31.50 stop. Expected proceeds: ~$597 (~€556). Realized ≈ −€421. No CGT.
  SFM: **Full Exit on the $60.85 stop** ($46.59). Expected proceeds: ~$466 (~€434). Realized ≈ −€317. No CGT.
  EDEN: **Full Exit on the €25.77 floor** (€24.49; mechanical signal eased to Watch). Expected proceeds: ~€1,102.
    Realized ≈ −€96.
  PRX: **Full Exit on the €33.03 line** (€32.37). Expected proceeds: ~€971. Realized ≈ −€266. No CGT.
  SAP: **Trim 50%, sell 4 of 7** (mechanical Exit). Expected proceeds: ~€734. Gross gain €188, CGT €39, net ≈ +€143 after
    commission. Keep 3 shares with a stop at ~€176.70 (close − 1.5×ATR €4.58).
  The seven full exits (LULU, ADBE, BIRK, ERO, SFM, EDEN, PRX) total ~€6,108 gross (37% of the long book), for about
    −€1,873 realized. That loss carries forward against CGT and more than covers the gains on ACN, the SAP trim and ORCL.
  FLUT: Watch, no action. One share is worth ~€62, so a $5 commission would be ~7.5%.
  KLR: **Optional.** 2,834p is below the 2,900p sell-all-10 line, but all 10 shares are free-ridden and at ~€338 the
    commission is 1.4%, above the 1% minimum-trade rule. Sell only if it breaks lower.

  NBIS put: NBIS bounced to $93.40, now $3.40 out of the money on the $90 strike. Hand mark ~$17.71/sh (~€1,650, 3.4× the
    €479 cost) at 80% vol, 182 days left. Closing nets ≈ +€921 after CGT (~€245) and commission. It's one contract, so it
    is all or nothing. Check the real bid: the mark fell ~€292 on one NBIS up-day, and the gain is still large.
  PLTR put: Hold, or treat it as a write-off. Mark ~$2.71/sh (~€253, 35% of the €715 cost), 92 days left. PLTR $182.96.

  ── ADDS TO EXISTING ───────────────────────────────────
  No Add signals. No holding is above its SMA50 with RSI 35–50 and a bullish MACD. IQV is above its SMA50 with a bullish
  MACD, but RSI is 57.4. KLR has RSI 42.4 and a bullish MACD but is below its SMA50.

  ── NEW POSITIONS ──────────────────────────────────────
  IAG:  Enter at ~462.1p (starter) — Turso 5/5, MF#16
        Stop: 450.6p | Size: €750
  MU:   Enter at ~$801.79, 1 share ≈ €747 (starter) — Turso 5/5, MF#14, Burry long
        Stop: $716.36 | Size: €750
  MONY: Enter at ~232p (RSI has cooled from 70.4 to 64.9) — Turso 5/5, MF#22
        Stop: 220.2p | Size: €750
  Cash of €1,895 covers two of the three; the recommended exits would add ~€6,108. MU is a new Pending Trade Idea card
  tonight. IAG and MONY already had live cards, so the recorder skipped them as duplicates.

INVESTMENT OPPORTUNITIES
  5/5 · IAG (FTSE 350/STOXX 600, Industrials — International Airlines Group) — Magic Formula pass, P/E 7.2, EY 20.1%,
        ROIC 27.5% | MF#16
  Entry: ~462.1p | Stop: 450.6p (1.5×ATR 7.6p) | Size: €750 | RSI: 59.0 | MACD: Bullish
  Conviction: MF#16; Magic Formula pass; corroborated by llm-research, briefing-recommendation; bullish MACD; RSI healthy at 59.
  Portfolio fit: Industrials are 7.8% and GBp is 21.2%, so it adds a cheap cyclical away from USD and tech, with airline
  risk (fuel, demand). Well above its 435p SMA50 and 452p 20-day average; RSI has cooled from 63 to 59.

  5/5 · MU (S&P 500, Technology — Micron Technology) — Magic Formula pass, P/E 11.9, EY 10.7%, ROIC 93.4% | MF#14
  Entry: ~$801.79 | Stop: $716.36 (1.5×ATR $57.0) | Size: €750 (1 share) | RSI: 55.7 | MACD: Bullish
  Conviction: MF#14; Magic Formula pass; corroborated by investor:burry; bullish MACD; RSI healthy at 56.
  Portfolio fit: Tech is 21.0% now and would fall sharply if the ADBE and ACN exits go through. Note that the book holds
  bearish AI-infra puts (NBIS, PLTR, ORCL), and a memory long pulls the other way. The stop is wide (~11%) because MU's
  ATR is ~7% of price. Mike had a short MU position in September (closed 09-28).

  5/5 · MONY (FTSE 350, Communication Services — MONY Group) — Magic Formula pass, P/E 13.0, EY 11.0%, ROIC 33.6% | MF#22
  Entry: ~232p | Stop: 220.2p (1.5×ATR 7.9p) | Size: €750 | RSI: 64.9 | MACD: Bullish
  Conviction: MF#22; Magic Formula pass; corroborated by briefing-recommendation; bullish MACD; RSI healthy at 65.
  Portfolio fit: A new sector for the book (UK price comparison, high ROIC). It's back to 5/5 now that RSI is under 70;
  starter size because RSI is right at 65.

  Also considered: **STR** (5/5, MF#38, RSI 61.1; still a live Pending Trade Idea card from earlier runs, dropped tonight
  for MU), **BAMNB** (5/5, MF#36, RSI 65.6; a third Industrials pick), **GAMA** (5/5, MF#70, RSI 64.8), **AUTO**/**WISE**/
  **GTT** (4/5, MF ranked but no pass). **AF** is RSI 71.3, extended.

FREE RIDE OPPORTUNITIES
  WKL: Sell 12 of 15 shares at €95.18 → ~€1,142 proceeds covers cost basis (€1,063)
  Free position: 3 shares at zero effective cost | Current value: ~€286
  Status: Execute recommended (lean) — RSI 68.4, above 65 and nearing 70. Nets ~€1,076 after CGT (€61) and commission.

  IQV: ✅ Already free-ridden (3 shares, ~€748).
  KLR: ✅ Already free-ridden (10 shares, ~€338).
  REL no longer qualifies: P&L dipped to +24.4% (below the 25% line), and covering cost would now take 33 of 40 shares.
  ACN needs 5 of 6 and SAP 6 of 7, leaving 1 free share each. ZOE and GSK are under 25% P&L.

PORTFOLIO RISKS TO WATCH
  - The ORCL put (~€709) expires Friday 12-18. ORCL is up 13.8% in two sessions and $7.58 from worthless. It's the most
    time-critical item in the book.
  - ACN reported 12-17 with a fresh mechanical Exit going in. The reaction isn't in tonight's data.
  - The bearish overlay (3 puts + ORCL short) fell to ~€2,808, 13% of net value (16% on Wednesday, 20% on Tuesday). The
    AI-infra bounce is eating it, and the NBIS put alone gave back €292 in one day.
  - Nine standing sell signals (seven full exits worth ~€6,108, 37% of the long book, plus the SAP trim and now ACN) remain
    unexecuted. No stop orders are in place on any position.
  - Price data: Turso still has no US 12-15 bars (a one-day gap in the RSI/SMA history), and UK/EU are a day behind US.
    The NBIS option row in Turso still lacks strike/expiry/type, so its mark is a hand calculation.
  - Row-level data quality: 1,040 non-ok rows. check_data_quality.py hit its 30-min budget after only 20 retries (20
    AUTO-RECOVERED, all UK technicals rows; 781 NOT RETRIED). Retries ran at ~1.5 min each, far slower than usual, which is
    worth a look. Among holdings and candidates, not retried: **no 12-16 bar yet** for GSK, REL, KLR, EDEN, SAP, WKL, PRX,
    ZOE, QXO-PB, IAG, MONY (matches the 12-15 prices used here). Also not retried: SAP, BIRK and ERO have no us-gaap
    filings facts (foreign filers), and PRX has no diluted share count. **NEEDS MANUAL REVIEW** (unchanged): ACN and ZOE (EU
    fundamentals, "no sa_prefix") and QXO-PB (US fundamentals), each at 34 failures; NBIS option_mark at 118 (missing
    strike/expiry/type). Elsewhere: MT (107), SKYT (103), KVUE (47), malformed UK tickers like "RR-" and "SN-" (44).

NEXT ACTIONS
  1. ORCL put: sell at Friday's open (≈ −€278 realized at Wednesday's close). Check Thursday's ORCL close first.
  2. ORCL short: cover (≈ +€151 net), or place a stop at ~$121.60.
  3. ACN: check the 12-17 results and bar. If the Exit holds, sell all 6 (≈ +€287 net).
  4. LULU, ADBE, BIRK, EDEN: sell all (≈ −€869 realized together). SAP: trim 4 of 7 (≈ +€143 net), stop ~€176.70 on the rest.
  5. ERO, PRX, SFM: execute the standing-rule exits (~€1,961 together, ≈ −€1,004).
  6. NBIS put: check the real bid (≈ +€921 net at the 80% mark) and consider closing the contract.
  7. WKL: lean take the free ride (sell 12 of 15).
  8. New ideas: IAG €750 at ~462p; MU 1 share at ~$802; MONY €750 at ~232p. Approve or reject the Pending Trade Idea
     cards (STR's is still open too).
  9. Backfill the US 12-15 bars in Turso.
════════════════════════════════════════════════════════
