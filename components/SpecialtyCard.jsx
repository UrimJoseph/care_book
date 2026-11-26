'use client';

import Pic from './Pic';
import { useApp } from './AppProvider';
import { SPECS, SPKW } from '../lib/data';

export default function SpecialtyCard({ k, i }) {
  const { goFind } = useApp();
  return (
    <article className="card">
      <Pic name={k} icon={SPECS[k][1]} h={175 + ((i * 13) % 60)} kw={SPKW[k]} />
      <h3>{k}</h3>
      <p className="sm" style={{ margin: 0 }}>{SPECS[k][0]}</p>
      <button className="btn" type="button" onClick={() => goFind({ spec: k })}>Find doctors</button>
    </article>
  );
}
