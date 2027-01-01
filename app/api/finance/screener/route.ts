import { NextResponse } from "next/server";
import type { Row } from "@libsql/client";
import { getTursoClient } from "@/lib/turso";

export interface ScreenerRow {
  ticker: string;
  exchange: string;
  sector: string | null;
  index_membership: string;
  mf_rank: number;
  earnings_yield: number;
  roic: number;
  ey_rank: number;
  roic_rank: number;
  passes_thresholds: number;
  pe: number | null;
  div_yield: number | null;
  notes: string | null;
  signal_source: string | null;
  signal_detail: string | null;
  signal_flagged_date: string | null;
  investor_labels: string | null;
  // Phase 17 valuations (v_screener_valuations): per-share fair values and their
  // discount to the latest close (positive = trading below fair value). Null where
  // the ticker has no SEC filings on file yet or the model does not apply.
  dcf_fair_value: number | null;
  dcf_discount_pct: number | null;
  dcf_confidence: string | null;
  dcf_sbc_fair_value: number | null;
  dcf_sbc_discount_pct: number | null;
  dcf_sbc_confidence: string | null;
  sbc_delta_e: number | null;
  book_value_per_share: number | null;
  tangible_book_value_per_share: number | null;
}

export async function GET() {
  try {
    const client = getTursoClient();
    // Three queries joined here, not in SQL: SQLite can't index a grouped view
    // inside a LEFT JOIN, so it rescanned every valuation row once per screener
    // row (~1.2M Turso row reads per page load, vs ~45k this way).
    const [rs, valRs, labelRs] = await Promise.all([
      client.execute(`
      SELECT v.ticker, v.exchange, v.sector, v.index_membership, v.mf_rank,
             v.earnings_yield, v.roic, v.ey_rank, v.roic_rank, v.passes_thresholds,
             v.pe, v.div_yield, u.notes,
             sig.source AS signal_source, sig.detail AS signal_detail,
             sig.flagged_date AS signal_flagged_date
      FROM v_magic_formula_latest v
      LEFT JOIN universe u ON u.ticker = v.ticker AND u.exchange = v.exchange
      LEFT JOIN v_latest_signal sig ON sig.ticker = v.ticker AND sig.exchange = v.exchange
      ORDER BY v.mf_rank ASC;
    `),
      client.execute(`
      SELECT ticker, exchange, dcf_fair_value, dcf_discount_pct, dcf_confidence,
             dcf_sbc_fair_value, dcf_sbc_discount_pct, dcf_sbc_confidence,
             sbc_delta_e, book_value_per_share, tangible_book_value_per_share
      FROM v_screener_valuations;
    `),
      client.execute("SELECT ticker, exchange, investor_labels FROM v_ticker_investor_labels;"),
    ]);
    const key = (r: Row) => `${r.ticker}|${r.exchange}`;
    const valuations = new Map(valRs.rows.map((r) => [key(r), r]));
    const labels = new Map(labelRs.rows.map((r) => [key(r), r.investor_labels]));
    const rows: ScreenerRow[] = rs.rows.map((r) => {
      const val = valuations.get(key(r));
      return {
      ticker: r.ticker as string,
      exchange: r.exchange as string,
      sector: r.sector as string | null,
      index_membership: r.index_membership as string,
      mf_rank: r.mf_rank as number,
      earnings_yield: r.earnings_yield as number,
      roic: r.roic as number,
      ey_rank: r.ey_rank as number,
      roic_rank: r.roic_rank as number,
      passes_thresholds: r.passes_thresholds as number,
      pe: r.pe as number | null,
      div_yield: r.div_yield as number | null,
      notes: r.notes as string | null,
      signal_source: r.signal_source as string | null,
      signal_detail: r.signal_detail as string | null,
      signal_flagged_date: r.signal_flagged_date as string | null,
      investor_labels: (labels.get(key(r)) ?? null) as string | null,
      dcf_fair_value: (val?.dcf_fair_value ?? null) as number | null,
      dcf_discount_pct: (val?.dcf_discount_pct ?? null) as number | null,
      dcf_confidence: (val?.dcf_confidence ?? null) as string | null,
      dcf_sbc_fair_value: (val?.dcf_sbc_fair_value ?? null) as number | null,
      dcf_sbc_discount_pct: (val?.dcf_sbc_discount_pct ?? null) as number | null,
      dcf_sbc_confidence: (val?.dcf_sbc_confidence ?? null) as string | null,
      sbc_delta_e: (val?.sbc_delta_e ?? null) as number | null,
      book_value_per_share: (val?.book_value_per_share ?? null) as number | null,
      tangible_book_value_per_share: (val?.tangible_book_value_per_share ?? null) as number | null,
      };
    });
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
