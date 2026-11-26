'use client';

import { useEffect, useRef, useState } from 'react';
import { useApp } from './AppProvider';

// Edit TOUR when the site changes, and bump TOUR_VER in lib/data.js so returning visitors see it again.
// v = page to open, s = CSS selector to highlight.
const TOUR = [
  { t: 'Welcome to CareBook', x: 'This quick tour shows you around. It takes under a minute and you can skip it anytime.' },
  { v: 'home', s: '.qs', t: 'Quick search', x: 'Pick a specialty and a state here, then press Search doctors.' },
  { s: '#feat', t: 'Featured doctors', x: 'A few doctors from the public US registry. Use “See more doctors” to search the full list.' },
  { s: '[data-v=find]', t: 'Find a doctor', x: 'Search by specialty, city or last name, or browse by US state, then open a doctor to book an appointment.' },
  { s: '[data-v=spec]', t: 'Specialties', x: 'Browse doctors by specialty with one click.' },
  { s: '[data-v=appts]', t: 'My appointments', x: 'Your dashboard: profile photo, health readings, charts, upcoming appointments and your full history, including cancelled visits.' },
  { s: '#auth', t: 'Sign in', x: 'Create an account or sign in with your name and password. You need to be signed in to book, and your name fills in your dashboard profile.' },
  { s: '[data-v=tips]', t: 'Health tips', x: 'Short advice on sleep, stress, exercise and more.' },
  { s: '#theme', t: 'Light or dark', x: 'Switch the look of the site whenever you like.' },
  { s: '[data-v=contact]', t: 'Contact us', x: 'Send us a message by email from the Contact page.' },
  { t: 'You’re all set', x: 'Replay this tour anytime with the ? button. Booking here is a demo, so no clinic is contacted.' },
];

export default function Tour() {
  const { show, setNavOpen, endTour } = useApp();
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(null);
  const tipRef = useRef(null);
  const iRef = useRef(0);
  iRef.current = i;

  // measure the target and place the highlight + tip box
  const place = () => {
    const st = TOUR[iRef.current];
    const tip = tipRef.current;
    if (!tip) return;
    const el = st.s ? document.querySelector(st.s) : null;
    const r = el && el.getClientRects().length ? el.getBoundingClientRect() : null;
    const hl = r
      ? { left: r.left - 6, top: r.top - 6, width: r.width + 12, height: r.height + 12 }
      : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const left = r ? r.left + r.width / 2 - tw / 2 : (innerWidth - tw) / 2;
    const top = r ? (r.bottom + 16 + th < innerHeight ? r.bottom + 16 : Math.max(8, r.top - 16 - th)) : (innerHeight - th) / 2;
    setPos({ hl, tip: { left: Math.max(8, Math.min(left, innerWidth - tw - 8)), top: Math.max(8, top) } });
  };

  // on each step: open the right page, reveal the target, then position
  useEffect(() => {
    const st = TOUR[i];
    if (st.v) show(st.v);
    const t = setTimeout(() => {
      const el = st.s ? document.querySelector(st.s) : null;
      if (el && el.closest('#nav') && innerWidth <= 1240) setNavOpen(true);
      if (el && !el.closest('header')) el.scrollIntoView({ block: 'center' });
      setTimeout(place, 120);
    }, 80);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  useEffect(() => {
    const onResize = () => place();
    const onKey = (e) => {
      if (e.key === 'Escape') endTour();
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
    };
    addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    return () => {
      removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = () => {
    if (iRef.current >= TOUR.length - 1) endTour();
    else setI(iRef.current + 1);
  };

  const st = TOUR[i];
  return (
    <div id="tour">
      <div className="tour-hl" style={pos ? pos.hl : { visibility: 'hidden' }} />
      <div className="tour-tip" ref={tipRef} role="dialog" aria-label="Site tour" style={pos ? pos.tip : { visibility: 'hidden' }}>
        <div className="sm">Step {i + 1} of {TOUR.length}</div>
        <h3 style={{ margin: '4px 0 6px' }}>{st.t}</h3>
        <p style={{ margin: '0 0 14px' }}>{st.x}</p>
        <div className="btnrow">
          <button className="btn ghost" type="button" onClick={endTour}>Skip tour</button>
          {i > 0 && <button className="btn ghost" type="button" onClick={() => setI(i - 1)}>Back</button>}
          <button className="btn" type="button" onClick={next}>{i === TOUR.length - 1 ? 'Finish' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
