'use client';

import { useEffect, useState } from 'react';
import { useApp } from './AppProvider';
import DoctorCard from './DoctorCard';
import { fetchDocs } from '../lib/api';
import { ST, STATES } from '../lib/data';

const SPEC_OPTIONS = [
  ['Family Medicine', 'Family medicine'], ['Internal Medicine', 'Internal medicine'],
  ['Pediatrics', 'Pediatrics'], ['Cardiology', 'Cardiology'],
  ['Dermatology', 'Dermatology'], ['Obstetrics & Gynecology', 'Obstetrics & gynecology'],
  ['Orthopaedic Surgery', 'Orthopaedic surgery'], ['Psychiatry', 'Psychiatry'],
  ['Neurology', 'Neurology'], ['Ophthalmology', 'Ophthalmology'], ['Dentist', 'Dentist'],
];

export default function FindDoctor() {
  const { findReq, goFind } = useApp();
  const [spec, setSpec] = useState('Family Medicine');
  const [city, setCity] = useState('');
  const [state, setState] = useState('TX');
  const [ln, setLn] = useState('');
  const [phase, setPhase] = useState('idle'); // idle | load | done | err
  const [docs, setDocs] = useState([]);
  const [err, setErr] = useState('');

  async function runSearch(p) {
    setPhase('load');
    setErr('');
    try {
      setDocs(await fetchDocs(p.spec, p.state, p.city, p.ln));
      setPhase('done');
    } catch (e) {
      setErr(e.message);
      setPhase('err');
    }
  }

  // Other pages (home, specialties, state browse) ask for a search through findReq
  useEffect(() => {
    if (!findReq) return;
    const next = { spec: findReq.spec ?? spec, state: findReq.state ?? state, city: '', ln: '' };
    setSpec(next.spec);
    setState(next.state);
    setCity('');
    setLn('');
    runSearch(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [findReq]);

  const submit = (e) => {
    e.preventDefault();
    runSearch({ spec, state, city: city.trim(), ln: ln.trim() });
  };

  return (
    <>
      <div className="hero">
        <h1>Find a doctor</h1>
        <p>Search by specialty, city or last name, or pick a state below to browse every doctor listed there. Then open a doctor to book.</p>
      </div>
      <form className="search" id="sf" onSubmit={submit}>
        <label>Specialty
          <select id="spec" value={spec} onChange={(e) => setSpec(e.target.value)}>
            {SPEC_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label>City <input id="city" placeholder="e.g. Houston" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} /></label>
        <label>State
          <select id="state" value={state} onChange={(e) => setState(e.target.value)}>
            <option value="">Any state</option>
            {STATES.map((k) => <option key={k} value={k}>{ST[k]}</option>)}
          </select>
        </label>
        <label>Last name (optional) <input id="ln" placeholder="e.g. Patel" autoComplete="off" value={ln} onChange={(e) => setLn(e.target.value)} /></label>
        <button className="btn" id="go" type="submit" disabled={phase === 'load'}>Search doctors</button>
      </form>

      <details className="bystate" id="bystate">
        <summary>Browse by state</summary>
        <div className="states" id="states">
          {STATES.map((k) => <button key={k} className="chip" type="button" onClick={() => goFind({ state: k })}>{ST[k]}</button>)}
        </div>
      </details>

      <div className="meta">
        <span id="status" aria-live="polite">
          {phase === 'load' ? 'Searching…' : phase === 'done' && docs.length ? `${docs.length} doctors found` : ''}
        </span>
        <span className="sm">Data: NPI Registry via NLM</span>
      </div>

      <div className="grid" id="results">
        {phase === 'idle' && <div className="note" style={{ gridColumn: '1/-1' }}>Choose a specialty and state, then press “Search doctors”.</div>}
        {phase === 'load' && [0, 1, 2, 3, 4, 5].map((i) => <div className="skel" key={i} />)}
        {phase === 'err' && (
          <div className="note err" style={{ gridColumn: '1/-1' }}>
            <b>Couldn’t load doctors.</b><br />{err}. Check your connection and try again.
          </div>
        )}
        {phase === 'done' && !docs.length && <div className="note" style={{ gridColumn: '1/-1' }}>No doctors matched. Try a nearby city, another specialty, or clear the last name.</div>}
        {phase === 'done' && docs.map((d) => <DoctorCard key={d.npi} d={d} />)}
      </div>
    </>
  );
}
