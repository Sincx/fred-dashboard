# Skills Picks: 2026-12-22

PICK_DATE (reference US session): **2026-12-21**. This is the first run with logged skills picks, so nothing is old enough to score yet.

## TODAY'S PICKS

### Value screen
Candidates came from the screener (medium/high-confidence DCF plus passes_thresholds), with LULU excluded because it is held in trading-portfolio. I dropped these for a Sell technical rating: BBW, DECK, NEM, CF, BMY, TRN. I also passed on MU, which is rated Hold. Its pack shows Burry holds a **short**, so its 3-signal count is inflated (see the recommended-trades sync bug). MEGP and MONY were dropped because their DCFs put them above fair value.

| Arm | Ticker | Ref price (date) | Stop | Target | Conviction | Gate |
|---|---|---|---|---|---|---|
| skills (best) | **IAG** (UK) | 455.60 GBX (close 2026-12-18*) | 419.15 (-8%) | none | med | PASS: all checks passed |
| skills-bench | STR (EU) | 112.20 EUR (close 2026-12-18*) | 103.22 (-8%) | none | low | PASS: all checks passed |
| skills-bench | CTSH (US) | 60.24 USD (2026-12-21) | 55.42 (-8%) | none | low | PASS: all checks passed |

\* The logger filled UK/EU reference prices from the latest Turso close, which is 2026-12-18. The 12-19 to 12-21 UK/EU bars are not in Turso yet.

- **IAG**: P/E 8.3, EV/EBIT 6.0, ROIC 25.9%, earnings yield 16.6%. The price is above MA20/50/200 (453/437/422) with a Buy rating. It has 3 independent signals: MF #16, llm-research and a briefing recommendation. DCF 1,164p (medium confidence) is context only. *Falsifier:* exit on a close below 420p (under the 200-day MA) before 2027-04-30, or if FY2026 revenue growth is below 0%.
- **STR**: P/E 13.9, ROIC 23.2%, revenue +11%. It is in a strong uptrend with a Buy rating, and the DCF (medium confidence) puts it 34% below fair value. The last session's volume was 13.8x normal, which Fred data does not explain. *Falsifier:* exit on a close below 103 EUR before 2027-04-30, or if FY2026 revenue growth is below 5%.
- **CTSH**: P/E 11.0, ROIC 18.2%, EPS +27%. The DCF (high confidence) and the SBC-adjusted DCF (medium) are both above the price. The trend is mixed: below MA20/50 but above MA200, with a Hold rating. *Falsifier:* exit if the 10-K due around 2027-02-12 shows revenue growth below 3%, or if the shares are below 55 on 2027-03-31.

### Dividend growth (skills)
| Ticker | Ref price | Stop | Conviction | Gate |
|---|---|---|---|---|
| **CMCSA** | 26.23 USD (2026-12-21) | 24.13 (-8%) | low | PASS: all checks passed |

The screen shows a 5.0% yield, about 8% per-share dividend CAGR, dividends at about 22% of FCF, and net cash relative to EBIT. The price is above all three moving averages (Hold rating). Weak spots: ROIC 7.8%, EPS -48%, 3-year revenue CAGR 0.6%, and a low-confidence DCF. *Falsifier:* exit if the next dividend declaration is a cut or below the prior quarter's rate, or if dividends paid exceed 80% of FCF in the FY2026 10-K (due around 2027-02-01), or if the shares are below 24 on 2027-06-30. I passed over the other names: INTU (below MA50/200; kept free for quality), FDX (Hold, weaker trend), and LOW, OTIS and SNA (all Sell).

### Quality compounder (skills)
| Ticker | Ref price | Stop | Conviction | Gate |
|---|---|---|---|---|
| **URI** | 1,107.24 USD (2026-12-21) | 1,016.92 (-8.2%, 2xATR) | med | PASS: all checks passed |

On the screen's statements URI shows ROIC 35.6%, FCF margin 32.2%, 3-year revenue CAGR 11.4% and net debt/EBIT 0.4x. The price is above MA20/50/200 with a Buy rating. The pack's ROIC figure is lower (14.0%). *Falsifier:* exit if the 10-K due around 2027-01-25 shows FCF margin below 20% or revenue growth below 3%, or if the price is below 1,000 on 2027-03-31. Excluded: MU and NVDA (Burry shorts), ADBE (held), DECK (Sell rating), and APP (RSI 73, overextended). INCY was a close alternative.

Reminder: the 2026-12-22 backtest found neither sleeve beat the average name in 2019-2025. These picks are logged to test that forward, not because the sleeves are expected to win.

## PAPER TRADER'S LATEST ENTRY
The paper trader has no entry for the 2026-12-21 session. Its latest three entries are IDXX (B, 2026-12-16 @ 699.07), OR (E, 2026-12-15 @ 461.15) and REGN (B, 2026-12-14 @ 1034.47).

The two approaches differ in what they reward. The paper trader buys momentum and leadership: names up 33-38% in three months, near their highs, with fresh guidance raises or FDA catalysts. The skills value arm buys cheap earnings (P/E 8-14, Magic Formula pass) where the trend has not broken. None of today's skills names overlaps with any of the paper trader's recent or open entries; open paper positions were excluded by rule. Its momentum-led approach has a real edge so far: +3.0% vs SPY at 28 days, t +2.5 on 49 picks.

## SCORECARD
```
# Shadow-pick report (2026-12-22)
Forward returns from each pick's reference price; vs SPY over the same dates. Small samples: read the t column, not the average.

## paper-trader  (108 picks, 2026-05-16 to 2026-12-16)
horizon  n avg_ret median win avg_vs_SPY    t
     7d 51   -0.1%  -0.1% 45%      +0.0% +0.0
    28d 49   +1.2%  +0.7% 55%      +3.0% +2.5
    84d 49   +3.0%  +0.2% 51%      +3.4% +0.8
## skills / dividend-growth  (1 picks, 2026-12-21 to 2026-12-21)
(no pick is old enough to score yet)
## skills / quality-compounder  (1 picks, 2026-12-21 to 2026-12-21)
(no pick is old enough to score yet)
## skills / value-screen  (1 picks, 2026-12-21 to 2026-12-21)
(no pick is old enough to score yet)
## skills-bench / value-screen  (2 picks, 2026-12-21 to 2026-12-21)
(no pick is old enough to score yet)

## skills picks - GATE PASS (5)
(not old enough to score yet)
```

## READING THE SCORECARD
None of the 5 skills picks is old enough to score at 7, 28 or 84 days. The first 7-day reads arrive around 2026-12-28. The paper trader has 51 scored picks at 7 days and 49 at 28 and 84 days. Its 28-day excess over SPY is +3.0% with **t +2.5**, the only figure near conventional significance. Its 84-day excess is +3.4% with t +0.8, which is not significant. Nothing is conclusive until each arm has 30+ scored picks; the skills groups have 0.
