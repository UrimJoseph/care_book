'use client';

import { useEffect, useState } from 'react';
import Pic from './Pic';
import { api, findRes, TIPS_URL } from '../lib/api';
import { hash } from '../lib/utils';
import { TE } from '../lib/data';

// Grid of health tips for one topic, loaded from MyHealthfinder
export default function TipList({ topic, n = 9 }) {
  const [st, setSt] = useState({ phase: 'load' });
  const h = 175 + (hash(topic) % 60);

  useEffect(() => {
    let on = true;
    setSt({ phase: 'load' });
    api(TIPS_URL + encodeURIComponent(topic))
      .then((d) => {
        if (!on) return;
        const r = findRes(d).slice(0, n);
        setSt(r.length ? { phase: 'ok', items: r } : { phase: 'empty' });
      })
      .catch((e) => on && setSt({ phase: 'err', msg: e.message }));
    return () => {
      on = false;
    };
  }, [topic, n]);

  return (
    <div className="grid">
      {st.phase === 'load' && [0, 1, 2].map((i) => <div className="skel" key={i} />)}
      {st.phase === 'empty' && <div className="note" style={{ gridColumn: '1/-1' }}>No tips found for this topic. Try another.</div>}
      {st.phase === 'err' && (
        <div className="note err" style={{ gridColumn: '1/-1' }}>
          <b>Couldn’t load tips.</b><br />{st.msg}. Try again in a moment.
        </div>
      )}
      {st.phase === 'ok' &&
        st.items.map((x, i) => (
          <article className="card tip" key={i}>
            {x.ImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={x.ImageUrl} alt="" loading="lazy" />
            ) : (
              <Pic name={topic} icon={TE[topic][0]} h={h} />
            )}
            <h3>{x.Title}</h3>
            <p className="sm" style={{ margin: 0 }}>{String(x.MyHFDescription || '').replace(/<[^>]+>/g, '').slice(0, 160)}</p>
            {x.AccessibleVersion && <a href={x.AccessibleVersion} target="_blank" rel="noopener noreferrer">Read the full tip</a>}
          </article>
        ))}
    </div>
  );
}
