# Skills Briefing - 2026-12-25

This is the experimental twin of the 23:30 portfolio briefing, built only from Fred data. It is recommendation-only. Nothing was written to Turso or to the portfolio files.

## STALE DATA WARNING: FRED DATABASE STILL UNREADABLE (DAY 3)

**Every Turso read failed again this morning (2026-12-25).** `turso_read.py` (the SPY freshness query and `task_registry`) and `fred_context.py` both stop with libsql `KeyError: 'result'`. This is the same row-read quota block that began after the 500M monthly read cap was hit on 2026-12-22.

**Affected: everything.** The freshness check, holdings (`trades`), context packs (prices, MA50/MA200, RSI, valuations, theses, catalysts) and the screener could not be read. No figure in this file is newer than the 2026-12-22 packs, whose prices are the **2026-12-21 close**.

Today is a market holiday (US/UK/EU closed 2026-12-25), so no new closes were missed today; the 12-22, 12-23 and 12-24 sessions are the gap.

## SNAPSHOT

- Positions: **not readable today**. Last known (Turso `trades`, 2026-12-22): 37 equity positions (19 equity-pension, 18 trading-portfolio), plus 3 option rows on NBIS, ORCL and PLTR.
- Recorded thesis: last known **0 of 37** (no recorded stops either). This task never writes, so it cannot have changed through this task.
- Actions today: **none newly assessed**. Last valid view (12-21 close): HOLD 10 / WATCH 17 / TRIM 8 / EXIT 2.

## POSITION REVIEW

This cannot be produced today. The latest Fred-based per-position table is in `data/comparison/2026-12-22/skills-briefing.md` (12-21 close). Its calls stand **unchecked**, now 3 trading sessions old:
- EXIT: BIRK, ERO.
- TRIM: GAW, MSTR, NGLOY, NOW (equity-pension); ADBE, LULU, SFM, GSK (trading-portfolio).
- WATCH (valuation flag only): GOOGL, IBM, IQV, MSFT, REL.

## CATALYSTS NEXT 30 DAYS (to 2027-01-24)

Filing-calendar estimates (period end plus typical lag) from the 2026-12-22 pack; not re-read today.

| Est. date | Ticker | Event | Book |
|---|---|---|---|
| ~2027-01-14 | PEP | 10-K | equity-pension |
| ~2027-01-14 | ADBE | 10-K (may already have reported in mid-December) | trading-portfolio |

Nothing is estimated in the next 7 days. Just outside the window: MSFT 10-Q and NOW 10-K around 2027-01-28.

## THESIS GAPS

Unchanged and not re-verifiable: as of 2026-12-22, no position in either book had a recorded thesis, stop or target in Fred `trades`.

## NEW IDEAS

None. The screener views could not be read, and the task rules forbid ideas from outside Fred data.

## SELLS AND TRIMS

No new assessment is possible. The 12-22 calls above are the last Fred-based view (12-21 close). **Do not act on them without fresh prices.** A fresh check matters most for BIRK, ERO, ADBE, LULU and SFM. Markets are shut 12-25 (and UK/EU 12-26), so nothing can be executed before the next session anyway.

## DATA CAVEATS

- Turso read quota exhausted, day 3. Every Turso-backed task will keep failing until the monthly reset (likely 2027-01-01) or a plan upgrade.
- No figure in this file is newer than the 2026-12-21 close.
- The forward test should score 2026-12-25 as a **no-data day** for the skills arm (third in a row).

## WHERE THIS DIFFERS FROM THE EXISTING BRIEFING

The existing briefing is dated 2026-12-24 and was written at 12-24 23:42 local, so it was refreshed last night. It was read only after the sections above were written. It also hit the Turso block, but it re-priced holdings from a direct Yahoo fetch (12-24 half-day closes; SAP, ACN, ZOE carried from 12-23). The skills arm is not allowed to do that, so the comparison is again lopsided.

**(i) Actions both recommend.** For the skills arm these are its stale 12-21 view.
- Exit ERO.
- Sell ADBE and SFM: the existing briefing says Full Exit (broken stops), the skills view TRIM.
- No adds to existing holdings.

**(ii) Actions only one recommends**
- Existing only: Full Exit EDEN (on its EUR 25.77 floor), cover the ORCL short, lean close the NBIS put (last print $20.50), the WKL free ride (11 of 15, execute now) and the REL free ride (32 of 40, lean execute). New ideas HPQ, REP and CON carried from the 12-22 screen.
- Existing **withdrew** its LULU and BIRK exits last night (LULU closed $96.18 above its $96 trigger; BIRK MACD turned bullish). The stale skills view still has BIRK at EXIT and LULU at TRIM, which is the clearest case where the skills arm's 12-21 data is now out of date.
- Skills only (stale, 12-21): TRIM GSK (existing: Watch), plus TRIM GAW, MSTR, NGLOY and NOW in the equity-pension book. Valuation WATCH flags on GOOGL, IBM, IQV, MSFT and REL; the existing briefing has IQV and REL at Hold, and wants to free-ride REL.

**(iii) What the skills version surfaced that the existing one did not**
- The equity-pension book (19 positions as of 12-22) is still absent from the existing briefing, which reviews 20 trading-portfolio positions only.
- Missing theses: 0 of 37 positions had a recorded thesis or stop in Fred `trades` (12-22). The existing briefing keeps its stops and floors in prose, not in Fred.
- Catalyst calendar: PEP and ADBE 10-K estimates around 2027-01-14. The existing briefing lists no filing dates.

**(iv) What the existing briefing had that this one cannot produce today**
- 12-24 closes and recomputed RSI/MACD/SMA50/ATR from Yahoo, EUR P&L (~EUR 21,119, -EUR 100 on the day), FX, weights, option marks, free-ride arithmetic and CGT/commission netting.
- Holiday-calendar context (markets shut 12-25, most 12-26; next fresh prices Mon 12-28).
- It flags that Turso still lists the expired ORCL put as open.
- No live news in either version.

No winner on one day's output. 2026-12-25 should be scored as a no-data day for the skills arm, the third in a row.
