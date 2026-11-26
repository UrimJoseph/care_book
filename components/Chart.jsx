// Small line chart drawn with SVG. `series` is [{ n: name, c: colour, v: [numbers] }]
export default function Chart({ title, unit, dates, series }) {
  const W = 320, H = 150, P = 28;
  const all = series.flatMap((s) => s.v);

  if (!all.length) {
    return (
      <div className="card chartc">
        <h3>{title}</h3>
        <p className="sm">No readings yet. Use “Add reading” to start tracking.</p>
      </div>
    );
  }

  const lo = Math.min(...all), hi = Math.max(...all);
  const pad = (hi - lo || 10) * 0.25;
  const min = lo - pad, max = hi + pad, n = dates.length;
  const x = (i) => P + (n < 2 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (n - 1));
  const y = (v) => H - P - ((v - min) / (max - min)) * (H - 2 * P);

  return (
    <div className="card chartc">
      <h3>{title}</h3>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title} over time`}>
        {[0, 0.5, 1].map((t) => {
          const v = min + (max - min) * t, yy = y(v);
          return (
            <g key={t}>
              <line x1={P} x2={W - 8} y1={yy} y2={yy} className="gl" />
              <text x="1" y={yy + 3} className="tx">{Math.round(v)}</text>
            </g>
          );
        })}
        {series.map((s) => (
          <g key={s.n}>
            <polyline className="ln" pathLength="1" points={s.v.map((v, i) => x(i) + ',' + y(v)).join(' ')} fill="none" stroke={s.c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {s.v.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r="3.5" fill={s.c}>
                <title>{`${s.n}: ${v} ${unit} (${dates[i]})`}</title>
              </circle>
            ))}
          </g>
        ))}
        <text x={P} y={H - 6} className="tx">{dates[0]}</text>
        <text x={W - 8} y={H - 6} className="tx" textAnchor="end">{dates[n - 1]}</text>
      </svg>
      <div className="lg">
        {series.map((s) => <span key={s.n}><i style={{ background: s.c }} />{s.n}</span>)}
        <span>{unit}</span>
      </div>
    </div>
  );
}
