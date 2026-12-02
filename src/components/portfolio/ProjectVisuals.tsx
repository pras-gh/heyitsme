import type { CSSProperties } from "react";

/*
 * One visual identity per project, drawn as quiet diagrams of the idea rather than
 * screenshots. They illustrate the mechanism, not real data — so no numbers appear.
 */

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const MONO = "font-mono";
const ELECTRIC = "#6f9dff";

/** Evident — every answer cites a page and a paragraph; the memory has a time axis. */
export function EvidentVisual() {
  const widths = [210, 196, 220, 180, 214, 120, 0, 206, 218, 160, 0, 212, 190, 222, 140, 0, 200, 186];
  const cited = [7, 8, 9];
  const lineY = (n: number) => 52 + n * 12.5;

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Diagram: a stack of SEC filings with one cited paragraph highlighted, above a timeline of first mentions">
      <defs>
        <linearGradient id="ev-page" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121318" />
          <stop offset="1" stopColor="#08090b" />
        </linearGradient>
      </defs>

      <rect x="174" y="30" width="250" height="296" rx="2" fill="#0a0b0d" stroke="rgba(255,255,255,0.06)" />
      <text x="396" y="46" textAnchor="end" className={MONO} fontSize="8" letterSpacing="2" fill="rgba(255,255,255,0.22)">8-K</text>
      <rect x="152" y="42" width="250" height="296" rx="2" fill="#0b0c0f" stroke="rgba(255,255,255,0.08)" />
      <text x="374" y="58" textAnchor="end" className={MONO} fontSize="8" letterSpacing="2" fill="rgba(255,255,255,0.28)">10-Q</text>

      <g transform="translate(130 56)">
        <rect width="250" height="296" rx="2" fill="url(#ev-page)" stroke="rgba(255,255,255,0.14)" />
        <text x="18" y="30" className={MONO} fontSize="8.5" letterSpacing="2.5" fill="rgba(255,255,255,0.5)">FORM 10-K</text>
        <rect
          className="ev-sweep"
          x="12"
          y={lineY(cited[0]) - 6}
          width="226"
          height={cited.length * 12.5 + 2}
          fill="rgba(111,157,255,0.13)"
        />
        <rect x="12" y={lineY(cited[0]) - 6} width="1.5" height={cited.length * 12.5 + 2} fill={ELECTRIC} />
        {widths.map((w, n) =>
          w ? (
            <rect
              key={n}
              x="18"
              y={lineY(n) - 1.5}
              width={w}
              height="3"
              rx="1.5"
              fill={cited.includes(n) ? "rgba(225,234,255,0.7)" : "rgba(255,255,255,0.13)"}
            />
          ) : null,
        )}
      </g>

      <path d={`M380 ${56 + lineY(8)} H 438`} stroke="rgba(111,157,255,0.65)" strokeDasharray="2 4" />
      <circle cx="380" cy={56 + lineY(8)} r="2.5" fill={ELECTRIC} />
      <g transform={`translate(446 ${56 + lineY(8) - 14})`}>
        <text className={MONO} fontSize="8" letterSpacing="2.5" fill="rgba(255,255,255,0.45)">CITED</text>
        <text y="22" className="font-serif" fontSize="19" fontStyle="italic" fill="rgba(255,255,255,0.88)">page &amp; paragraph</text>
      </g>

      <line x1="40" y1="372" x2="600" y2="372" stroke="rgba(255,255,255,0.16)" />
      {Array.from({ length: 15 }, (_, n) => (
        <line key={n} x1={40 + n * 40} y1="368" x2={40 + n * 40} y2="376" stroke="rgba(255,255,255,0.16)" />
      ))}
      {[120, 240, 400, 520].map((x, n) => (
        <circle key={x} className="ev-dot" style={i(n)} cx={x} cy="372" r="3.5" fill={n === 0 ? ELECTRIC : "rgba(230,236,248,0.85)"} />
      ))}
      <text x="120" y="392" textAnchor="middle" className={MONO} fontSize="7.5" letterSpacing="2" fill="rgba(255,255,255,0.4)">FIRST MENTION</text>
      <text x="600" y="392" textAnchor="end" className={MONO} fontSize="7.5" letterSpacing="2" fill="rgba(255,255,255,0.28)">TIME →</text>
    </svg>
  );
}

/** TRAIL.AI — a ledger reconciling as it goes, and a runway line that warns early. */
export function TrailVisual() {
  const rows = [
    [150, 52],
    [120, 70],
    [176, 44],
    [98, 64],
    [160, 58],
    [134, 40],
  ];

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Diagram: ledger entries reconciling one by one, above a cash runway line with an early warning marker">
      <text x="40" y="44" className={MONO} fontSize="8" letterSpacing="2.5" fill="rgba(255,255,255,0.45)">LEDGER · RECONCILING CONTINUOUSLY</text>
      {rows.map(([desc, amt], n) => {
        const y = 74 + n * 28;
        return (
          <g key={n}>
            <line x1="40" y1={y + 13} x2="600" y2={y + 13} stroke="rgba(255,255,255,0.05)" />
            <rect x="40" y={y - 1.5} width="34" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
            <rect x="96" y={y - 1.5} width={desc} height="3" rx="1.5" fill="rgba(255,255,255,0.13)" />
            <rect x="320" y={y - 6} width="58" height="12" rx="6" fill="none" stroke="rgba(255,255,255,0.14)" />
            <rect x={540 - amt} y={y - 1.5} width={amt} height="3" rx="1.5" fill="rgba(255,255,255,0.24)" />
            <g className="tr-check" style={i(n)}>
              <circle cx="578" cy={y} r="7" fill="none" stroke={ELECTRIC} strokeOpacity="0.8" />
              <path d={`M574.5 ${y} l2.4 2.4 l4.4 -4.6`} fill="none" stroke="#dbe6ff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}

      <text x="40" y="270" className={MONO} fontSize="8" letterSpacing="2.5" fill="rgba(255,255,255,0.35)">CASH RUNWAY</text>
      <line x1="40" y1="370" x2="600" y2="370" stroke="rgba(255,255,255,0.1)" />
      <path
        className="tr-line"
        pathLength={1}
        d="M40 300 C 110 292, 150 312, 210 306 S 300 296, 350 318 S 420 352, 452 346 S 540 318, 600 324"
        fill="none"
        stroke={ELECTRIC}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle className="tr-warn" cx="430" cy="342" r="6" fill="none" stroke={ELECTRIC} />
      <circle cx="430" cy="342" r="3" fill="#e6eeff" />
      <path d="M430 334 V 292" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 3" />
      <text x="436" y="292" className={MONO} fontSize="7.5" letterSpacing="2" fill="rgba(255,255,255,0.6)">EARLY WARNING</text>
    </svg>
  );
}

/** aiworks — models judged component by component, not by the demo. */
export function AiworksVisual() {
  const rowsY = [128, 176, 224, 272];
  const rowLabels = ["Endpoint paths", "Field detection", "Prompt · variant 1", "Prompt · variant 2"];
  const colsX = [330, 450, 570];
  // 1 = pass, 0 = fail — an illustrative pattern, not measured data.
  const grid = [
    [0, 1, 1],
    [1, 1, 0],
    [0, 1, 0],
    [1, 1, 1],
  ];

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Diagram: an evaluation matrix scoring three models component by component, with one model selected">
      <text x="40" y="44" className={MONO} fontSize="8" letterSpacing="2.5" fill="rgba(255,255,255,0.45)">COMPONENT-LEVEL EVALS</text>

      <rect className="ai-scan" x="292" y="92" width="76" height="208" rx="3" fill="rgba(111,157,255,0.06)" stroke="rgba(111,157,255,0.25)" />

      {["MODEL A", "MODEL B", "MODEL C"].map((m, c) => (
        <text key={m} x={colsX[c]} y="84" textAnchor="middle" className={MONO} fontSize="8" letterSpacing="2.5" fill={c === 1 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.38)"}>
          {m}
        </text>
      ))}

      {rowsY.map((y, r) => (
        <g key={y}>
          <line x1="40" y1={y + 24} x2="610" y2={y + 24} stroke="rgba(255,255,255,0.05)" />
          <text x="40" y={y + 5} className="font-serif" fontSize="17" fill="rgba(255,255,255,0.72)">
            {rowLabels[r]}
          </text>
          {colsX.map((x, c) =>
            grid[r][c] ? (
              <rect key={x} className="ai-cell" style={i(r * 3 + c)} x={x - 7} y={y - 7} width="14" height="14" rx="2" fill="rgba(236,241,250,0.82)" />
            ) : (
              <g key={x} className="ai-cell" style={i(r * 3 + c)}>
                <rect x={x - 7} y={y - 7} width="14" height="14" rx="2" fill="none" stroke={ELECTRIC} strokeOpacity="0.7" />
                <path d={`M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6`} stroke={ELECTRIC} strokeWidth="1.1" />
              </g>
            ),
          )}
        </g>
      ))}

      <rect x="408" y="96" width="84" height="200" rx="4" fill="none" stroke="rgba(220,230,255,0.55)" strokeDasharray="3 4" />
      <text x="450" y="326" textAnchor="middle" className={MONO} fontSize="8" letterSpacing="2.5" fill="#cfdcff">SELECTED</text>
    </svg>
  );
}
