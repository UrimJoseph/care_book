'use client';

import { useEffect, useState } from 'react';
import { useApp } from './AppProvider';
import Icon from './Icon';
import HeroPhotos from './HeroPhotos';
import DoctorCard from './DoctorCard';
import SpecialtyCard from './SpecialtyCard';
import TipList from './TipList';
import { fetchDocs } from '../lib/api';
import { FEAT, SPECS, ST, STATES, TOPICS } from '../lib/data';

export default function Home() {
  const { show, goFind } = useApp();
  const [hs, setHs] = useState(Object.keys(SPECS)[0]);
  const [hst, setHst] = useState('TX');
  const [featK, setFeatK] = useState('Family Medicine');
  const [feat, setFeat] = useState(null);
  const [featErr, setFeatErr] = useState('');
  const [tipTopic] = useState(() => TOPICS[Math.floor(Math.random() * TOPICS.length)]);

  useEffect(() => {
    let on = true;
    setFeat(null);
    setFeatErr('');
    fetchDocs(featK, 'TX')
      .then((l) => {
        if (!on) return;
        l = l.slice(0, 6);
        if (!l.length) throw new Error('No doctors found');
        setFeat(l);
      })
      .catch((e) => on && setFeatErr(e.message));
    return () => {
      on = false;
    };
  }, [featK]);

  return (
    <>
      <div className="hero home">
        <div>
          <h1>Find the right doctor. Book in minutes.</h1>
          <p>Search real US provider listings, pick a date on the calendar, and keep your health history in one place.</p>
          <div className="qs">
            <label>Specialty
              <select id="hs" value={hs} onChange={(e) => setHs(e.target.value)}>
                {Object.keys(SPECS).map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </label>
            <label>State
              <select id="hst" value={hst} onChange={(e) => setHst(e.target.value)}>
                {STATES.map((k) => <option key={k} value={k}>{ST[k]}</option>)}
              </select>
            </label>
            <button className="btn" id="hgo" type="button" onClick={() => goFind({ spec: hs, state: hst })}>Search doctors</button>
          </div>
        </div>
        <HeroPhotos />
      </div>

      <div className="grid vals">
        <div className="card"><span className="ico"><Icon name="search" /></span><div><b>Real listings</b><div className="sm">From the public US provider registry</div></div></div>
        <div className="card"><span className="ico"><Icon name="calendar" /></span><div><b>Easy booking</b><div className="sm">Pick any future date and time</div></div></div>
        <div className="card"><span className="ico"><Icon name="chart" /></span><div><b>Health dashboard</b><div className="sm">Readings, charts and history</div></div></div>
      </div>

      <div className="hsec">
        <div><h2>Featured doctors</h2><div className="sm">Listings in Texas from the public registry, not endorsements.</div></div>
        <button className="btn ghost" id="more" type="button" onClick={() => goFind({ spec: featK, state: 'TX' })}>See more doctors →</button>
      </div>
      <div className="tabs" id="featChips">
        {FEAT.map((k) => (
          <button key={k} className="chip" aria-pressed={featK === k} onClick={() => setFeatK(k)}>
            <Icon name={SPECS[k][1]} size={16} />{k}
          </button>
        ))}
      </div>
      <div className="grid" id="feat">
        {featErr ? (
          <div className="note err" style={{ gridColumn: '1/-1' }}><b>Couldn’t load featured doctors.</b><br />{featErr}. Check your connection and try again.</div>
        ) : feat ? (
          feat.map((d) => <DoctorCard key={d.npi} d={d} />)
        ) : (
          [0, 1, 2].map((i) => <div className="skel" key={i} />)
        )}
      </div>

      <div className="hsec"><h2>Browse by specialty</h2><button className="btn ghost" id="allspec" type="button" onClick={() => show('spec')}>All specialties →</button></div>
      <div className="grid" id="homeSpec">
        {Object.keys(SPECS).slice(0, 6).map((k, i) => <SpecialtyCard key={k} k={k} i={i} />)}
      </div>

      <div className="hsec"><h2>How it works</h2></div>
      <div className="steps">
        <div className="card step"><b>1</b><h3>Search</h3><p className="sm" style={{ margin: 0 }}>Choose a specialty and a state, or browse doctors by state.</p></div>
        <div className="card step"><b>2</b><h3>Pick a time</h3><p className="sm" style={{ margin: 0 }}>Choose a date on the calendar and a time between 8 AM and 5 PM.</p></div>
        <div className="card step"><b>3</b><h3>Confirm</h3><p className="sm" style={{ margin: 0 }}>Review your details, confirm, and find it in My appointments.</p></div>
      </div>

      <div className="hsec"><h2>Fresh health tips</h2><button className="btn ghost" id="moretips" type="button" onClick={() => show('tips')}>More tips →</button></div>
      <TipList topic={tipTopic} n={3} />

      <div className="cta">
        <div><h2>Track your health in one place</h2><p>Add readings, see charts and keep every appointment in your history.</p></div>
        <button className="btn" id="ctabtn" type="button" onClick={() => show('appts')}>Open my dashboard</button>
      </div>
    </>
  );
}
