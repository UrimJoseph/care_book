'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import TipList from './TipList';
import { hash, cap } from '../lib/utils';
import { TOPICS, TE } from '../lib/data';

export default function HealthTips({ active }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [seen, setSeen] = useState(false); // only start loading once the page has been opened
  useEffect(() => {
    if (active) setSeen(true);
  }, [active]);

  const h = 175 + (hash(topic) % 60);

  return (
    <>
      <div className="hero"><h1>Health tips</h1><p>Prevention advice from the US Office of Disease Prevention and Health Promotion.</p></div>
      <div className="tipban" style={{ '--h': h }}>
        <span className="orbl" aria-hidden="true"><Icon name={TE[topic][0]} /></span>
        <div><h2>{cap(topic)}</h2><p>{TE[topic][1]}</p></div>
      </div>
      <div className="tabs" id="chips">
        {TOPICS.map((t) => (
          <button key={t} className="chip" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            <Icon name={TE[t][0]} size={16} />{cap(t)}
          </button>
        ))}
      </div>
      {seen && <TipList topic={topic} />}
    </>
  );
}
