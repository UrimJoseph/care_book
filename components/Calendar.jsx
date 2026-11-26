'use client';

import { useState } from 'react';
import { iso } from '../lib/utils';

// Month calendar. Past days are disabled. `date` is the picked day (YYYY-MM-DD).
export default function Calendar({ date, onPick }) {
  const [m, setM] = useState(() => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  });
  const first = m.getDay();
  const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const today = iso(new Date());
  const now = new Date();
  const atCurrentMonth = m <= new Date(now.getFullYear(), now.getMonth(), 1);

  return (
    <div className="cal" style={{ marginTop: 8 }}>
      <div className="calh">
        <button type="button" aria-label="Previous month" disabled={atCurrentMonth} onClick={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))}>‹</button>
        <strong>{m.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong>
        <button type="button" aria-label="Next month" onClick={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))}>›</button>
      </div>
      <div className="cg">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x, i) => <span className="wd" key={i}>{x}</span>)}
        {Array.from({ length: first }, (_, i) => <span key={'b' + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const ds = iso(new Date(m.getFullYear(), m.getMonth(), i + 1));
          return (
            <button key={ds} type="button" className="cd" disabled={ds < today} aria-pressed={ds === date} onClick={() => onPick(ds)}>
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
