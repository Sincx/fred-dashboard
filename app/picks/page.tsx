import fs from "fs";
import path from "path";
import { marked } from "marked";

// Skills vs Paper Trader: the forward test of the equity-research skills.
// Reads data/comparison/scorecard.json (written by `shadow_picks.py export`, committed by the
// fred-skills-picks task) and the dated markdown files the two fred-skills tasks write to
// data/comparison/YYYY-MM-DD/. Server-rendered from files, so it works on Vercel with no extra env.
export const dynamic = "force-dynamic";

const DIR = path.join(process.cwd(), "data", "comparison");

interface Horizon { n: number; avg_ret: number; win: number; avg_vs_spy: number; t: number | null }
interface Group { arm: string; strategy: string; picks: number; first: string; last: string; horizons: Record<string, Horizon> }
interface Pick {
  arm: string; strategy: string; date: string; ticker: string; exchange: string; ref: number | null; stop: number | null;
  target: number | null; gate_pass: number | null; gate_notes: string | null; conviction: string | null;
  thesis: string | null; falsifier: string | null; catalyst_date: string | null;
  r7: number | null; x7: number | null; r28: number | null; x28: number | null; r84: number | null; x84: number | null;
}
interface Scorecard { generated_at: string; note: string; groups: Group[]; picks: Pick[] }

const strip = (s: string) => (s.charCodeAt(0) === 0xfeff ? s.slice(1) : s);
function readText(p: string): string | null { try { return strip(fs.readFileSync(p, "utf-8")); } catch { return null; } }

function loadScorecard(): Scorecard | null {
  const raw = readText(path.join(DIR, "scorecard.json"));
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

function latestDay(): string | null {
  try {
    const days = fs.readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(d.name)).map((d) => d.name).sort();
    return days.length ? days[days.length - 1] : null;
  } catch { return null; }
}

const pct = (v: number | null | undefined, d = 1) => (v == null ? "—" : `${v >= 0 ? "+" : ""}${(v * 100).toFixed(d)}%`);
const tone = (v: number | null | undefined) => (v == null ? "var(--text-muted)" : v >= 0 ? "var(--accent-green)" : "var(--accent-red)");
const STRAT_LABEL: Record<string, string> = {
  "value-screen": "Value screen", "dividend-growth": "Dividend growth", "quality-compounder": "Quality compounder", "paper-trader": "Paper trader",
};
const label = (g: { arm: string; strategy: string }) =>
  g.arm === "paper-trader" ? "Paper trader (baseline)" : `${g.arm === "skills-bench" ? "Runner-up · " : "Skills · "}${STRAT_LABEL[g.strategy] ?? g.strategy}`;

function Md({ text }: { text: string }) {
  const html = marked.parse(text, { async: false }) as string;
  return <div className="prose-fred text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function PicksPage() {
  const sc = loadScorecard();
  const day = latestDay();
  const dayFiles = day ? ["skills-picks.md", "skills-briefing.md", "existing-briefing.md"].map((f) => ({ f, text: readText(path.join(DIR, day, f)) })) : [];
  const latestSkillsDate = sc ? sc.picks.filter((p) => p.arm !== "paper-trader").map((p) => p.date).sort().pop() : undefined;
  const latestPicks = sc && latestSkillsDate ? sc.picks.filter((p) => p.arm !== "paper-trader" && p.date === latestSkillsDate) : [];
  const skillsPicks = sc ? sc.picks.filter((p) => p.arm !== "paper-trader").sort((a, b) => b.date.localeCompare(a.date)) : [];
  const cell = { padding: "6px 10px", borderBottom: "1px solid var(--border)" } as const;

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Skills vs Paper Trader</h1>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
        Forward test of the equity-research skills. Each pick is logged at the last close and scored 7, 28 and 84 days later against SPY.
        Nothing is conclusive until a group has 30+ scored picks — read the t column, not the average. Recommendation-only: no trades are placed.
      </p>

      {!sc ? (
        <div className="rounded-lg p-4 text-sm" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
          No scorecard yet. It appears after the first <code>fred-skills-picks</code> run (Tue–Sat ~08:20).
        </div>
      ) : (
        <>
          <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Scorecard</h2>
          <div className="overflow-x-auto rounded-lg mb-2" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ color: "var(--text-muted)", textAlign: "left" }}>
                  <th style={cell}>Arm / strategy</th><th style={cell}>Picks</th>
                  {["7d", "28d", "84d"].map((h) => <th key={h} style={cell}>{h}: n · avg · vs SPY · t</th>)}
                </tr>
              </thead>
              <tbody>
                {sc.groups.map((g) => (
                  <tr key={`${g.arm}-${g.strategy}`} style={{ color: "var(--text-secondary)" }}>
                    <td style={{ ...cell, color: "var(--text-primary)", fontWeight: 600 }}>{label(g)}</td>
                    <td style={cell}>{g.picks}</td>
                    {["7d", "28d", "84d"].map((h) => {
                      const x = g.horizons[h];
                      return (
                        <td key={h} style={cell}>
                          {x ? (<>{x.n} · {pct(x.avg_ret)} · <span style={{ color: tone(x.avg_vs_spy) }}>{pct(x.avg_vs_spy)}</span> · {x.t == null ? "—" : x.t.toFixed(1)}</>) : <span style={{ color: "var(--text-muted)" }}>not old enough</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mb-8" style={{ color: "var(--text-muted)" }}>Updated {new Date(sc.generated_at).toLocaleString()} · {sc.note}</p>

          <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Latest picks{latestSkillsDate ? ` (${latestSkillsDate})` : ""}</h2>
          {latestPicks.length === 0 ? (
            <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>No skills picks logged yet.</p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 mb-8">
              {latestPicks.map((p) => (
                <div key={`${p.arm}-${p.strategy}-${p.ticker}`} className="rounded-lg p-4" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold" style={{ color: "var(--text-primary)" }}>{p.ticker} <span className="text-xs font-normal" style={{ color: "var(--text-muted)" }}>{p.exchange}</span></span>
                    <span className="text-xs px-2 py-0.5 rounded" style={{ background: p.gate_pass ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)", color: p.gate_pass ? "var(--accent-green)" : "var(--accent-red)" }}>
                      gate {p.gate_pass ? "PASS" : "FAIL"}
                    </span>
                  </div>
                  <div className="text-xs mb-2" style={{ color: "var(--accent)" }}>{label(p)}{p.conviction ? ` · ${p.conviction} conviction` : ""}</div>
                  <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>
                    ref {p.ref?.toFixed(2) ?? "—"} · stop {p.stop?.toFixed(2) ?? "—"}{p.target ? ` · target ${p.target.toFixed(2)}` : ""}{p.catalyst_date ? ` · catalyst ${p.catalyst_date}` : ""}
                  </div>
                  {p.thesis && <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{p.thesis}</p>}
                  {p.falsifier && <p className="text-xs" style={{ color: "var(--text-muted)" }}><b>Falsifier:</b> {p.falsifier}</p>}
                  {p.gate_pass === 0 && p.gate_notes && <p className="text-xs mt-1" style={{ color: "var(--accent-red)" }}>{p.gate_notes}</p>}
                </div>
              ))}
            </div>
          )}

          <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>All skills picks</h2>
          <div className="overflow-x-auto rounded-lg mb-8" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ color: "var(--text-muted)", textAlign: "left" }}>
                  <th style={cell}>Date</th><th style={cell}>Ticker</th><th style={cell}>Strategy</th><th style={cell}>Gate</th>
                  <th style={cell}>7d</th><th style={cell}>28d</th><th style={cell}>84d</th>
                </tr>
              </thead>
              <tbody>
                {skillsPicks.length === 0 && <tr><td style={{ ...cell, color: "var(--text-muted)" }} colSpan={7}>No picks yet.</td></tr>}
                {skillsPicks.map((p) => (
                  <tr key={`${p.date}-${p.arm}-${p.strategy}-${p.ticker}`} style={{ color: "var(--text-secondary)" }}>
                    <td style={cell}>{p.date}</td><td style={{ ...cell, color: "var(--text-primary)" }}>{p.ticker}</td><td style={cell}>{label(p)}</td>
                    <td style={cell}>{p.gate_pass ? "pass" : "fail"}</td>
                    {[[p.r7, p.x7], [p.r28, p.x28], [p.r84, p.x84]].map(([r, x], i) => (
                      <td key={i} style={cell}>{r == null ? "—" : <>{pct(r)} <span style={{ color: tone(x) }}>({pct(x)} vs SPY)</span></>}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {day && dayFiles.some((d) => d.text) && (
        <>
          <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Daily write-ups ({day})</h2>
          <div className="flex flex-col gap-2 mb-8">
            {dayFiles.filter((d) => d.text).map((d) => (
              <details key={d.f} className="rounded-lg p-4" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                <summary className="cursor-pointer text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  {d.f === "skills-picks.md" ? "Skills picks" : d.f === "skills-briefing.md" ? "Skills briefing" : "Existing briefing (snapshot)"}
                </summary>
                <div className="mt-3"><Md text={d.text as string} /></div>
              </details>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
