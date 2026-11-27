'use client';

import { useRef } from 'react';
import { useApp } from './AppProvider';
import Icon from './Icon';
import Chart from './Chart';
import CountUp from './CountUp';
import Silhouette from './Silhouette';
import { when, stat, fD, fT, fDT, bpS, bmi, bmiC } from '../lib/utils';
import { resizePhoto } from '../lib/photo';

function Tile({ label, icon, extra, children }) {
  return (
    <div className="card tile">
      <span className="ico">{icon}</span>
      <span className="sm">{label}</span>
      <b>{children}</b>
      {extra}
    </div>
  );
}

export default function Dashboard() {
  const { user, DB, openAuth, openSignInPrompt, openProfile, openReading, openCancel, setPhoto, removePhoto, loadSample, clearSample, toast } = useApp();
  const fileRef = useRef(null);

  const P = DB.profile;
  const A = [...DB.appts].sort((x, y) => when(y) - when(x));
  const V = [...DB.vitals].sort((x, y) => x.date.localeCompare(y.date));
  const c = (k) => A.filter((a) => stat(a) === k).length;
  const lv = V[V.length - 1];
  const W = V.filter((v) => v.wt);
  const wt = W.length ? W[W.length - 1].wt : P.weight;
  const b = bmi(wt, P.height);
  const bp = lv ? bpS(lv.sys, lv.dia) : null;
  const name = P.name || user || 'Guest';
  const sd = (v) => new Date(v + 'T12:00').toLocaleDateString('en', { month: 'short', day: 'numeric' });

  // activity history
  const ev = [];
  A.forEach((a) => {
    ev.push({ t: a.createdAt, k: 'booked', h: <>Booked an appointment with <b>{a.doctor}</b></>, s: `${fD(a.date)} at ${fT(a.time)} · ${a.reason}` });
    if (a.status === 'cancelled')
      ev.push({ t: a.cancelledAt, k: 'cancelled', h: <>Appointment cancelled: <b>{a.doctor}</b></>, s: `Was scheduled for ${fD(a.date)} at ${fT(a.time)} · ${a.cancelReason ? 'Reason: ' + a.cancelReason : 'No reason given'}` });
    else if (stat(a) === 'completed')
      ev.push({ t: when(a).toISOString(), k: 'completed', h: <>Appointment completed: <b>{a.doctor}</b></>, s: `${fD(a.date)} at ${fT(a.time)} · ${a.reason}` });
  });
  V.forEach((v) =>
    ev.push({ t: v.date + 'T12:00', k: 'reading', h: 'Health reading recorded', s: `BP ${v.sys}/${v.dia} mmHg · Pulse ${v.pulse} bpm${v.wt ? ' · ' + v.wt + ' kg' : ''}${v.sample ? ' (sample)' : ''}` })
  );
  ev.sort((x, y) => new Date(y.t) - new Date(x.t));

  // Guests see the buttons, but must sign in before using them
  const needUser = (what, run, after) => {
    if (user) run();
    else openSignInPrompt(what, after);
  };

  const onPhoto = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      setPhoto(await resizePhoto(f));
      toast('Profile photo updated');
    } catch (err) {
      toast(err.message);
    }
  };

  const details = [P.age ? P.age + ' yrs' : '', P.sex, P.blood ? 'Blood group ' + P.blood : '', P.height ? P.height + ' cm' : '', wt ? wt + ' kg' : ''].filter(Boolean).join(' · ');

  return (
    <div id="dash" style={{ marginTop: 18 }}>
      {!user && (
        <div className="card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <span>You’re browsing as a guest. Sign in to edit your profile, add readings and book appointments.</span>
          <button className="btn" type="button" onClick={() => openAuth('in')}>Sign in</button>
        </div>
      )}

      <div className="card prof">
        <button className="pav" type="button" aria-label="Change profile photo" onClick={() => needUser('change your profile photo', () => fileRef.current.click())}>
          {P.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={P.photo} alt="Your profile photo" />
          ) : (
            <Silhouette />
          )}
          <span className="cam" aria-hidden="true"><Icon name="camera" /></span>
        </button>
        <input type="file" ref={fileRef} accept="image/*" hidden onChange={onPhoto} />
        <div className="pinfo">
          <h2>{name}</h2>
          <div className="sm">{details || 'Add your details to complete your profile'}</div>
          {P.notes && <div className="sm">Allergies / conditions: {P.notes}</div>}
        </div>
        <div className="btnrow">
          {P.photo && <button className="btn ghost" type="button" onClick={() => needUser('change your profile photo', removePhoto)}>Remove photo</button>}
          <button className="btn ghost" type="button" onClick={() => needUser('edit your profile', openProfile, openProfile)}>Edit profile</button>
          <button className="btn" type="button" onClick={() => needUser('add a reading', openReading, openReading)}>Add reading</button>
        </div>
      </div>

      <div className="tiles">
        <Tile label="Total appointments" icon={<Icon name="calendar" />}><CountUp n={A.length} /></Tile>
        <Tile label="Upcoming" icon={<Icon name="clock" />}><CountUp n={c('upcoming')} /></Tile>
        <Tile label="Completed" icon={<Icon name="check" />}><CountUp n={c('completed')} /></Tile>
        <Tile label="Cancelled" icon={<Icon name="cross" />}><CountUp n={c('cancelled')} /></Tile>
      </div>

      <div className="tiles">
        <Tile label="Blood pressure" icon={<Icon name="gauge" />} extra={bp ? <span className={'pill ' + bp[1]}>{bp[0]}</span> : <span className="sm">No reading</span>}>
          {lv ? lv.sys + '/' + lv.dia : '—'}
        </Tile>
        <Tile label="Heart rate" icon={<span className="beat"><Icon name="pulse" /></span>}>
          {lv ? <>{lv.pulse} <small>bpm</small></> : '—'}
        </Tile>
        <Tile label="Weight" icon={<Icon name="scale" />}>
          {wt ? <>{wt} <small>kg</small></> : '—'}
        </Tile>
        <Tile label="BMI" icon={<Icon name="ruler" />} extra={b ? <span className="sm">{bmiC(b)}</span> : <span className="sm">Add height &amp; weight</span>}>
          {b ? b.toFixed(1) : '—'}
        </Tile>
      </div>

      <div className="grid3">
        <Chart title="Blood pressure" unit="mmHg" dates={V.map((v) => sd(v.date))} series={[{ n: 'Systolic', c: '#e5484d', v: V.map((v) => v.sys) }, { n: 'Diastolic', c: '#3a7bd5', v: V.map((v) => v.dia) }]} />
        <Chart title="Heart rate" unit="bpm" dates={V.map((v) => sd(v.date))} series={[{ n: 'Pulse', c: '#17808a', v: V.map((v) => v.pulse) }]} />
        <Chart title="Weight" unit="kg" dates={W.map((v) => sd(v.date))} series={[{ n: 'Weight', c: '#d98a00', v: W.map((v) => v.wt) }]} />
      </div>

      <p className="sm">
        {V.some((v) => v.sample) ? (
          <>Sample readings are showing. <button className="btn ghost" type="button" onClick={clearSample}>Clear sample data</button></>
        ) : V.length ? null : (
          <>No readings yet? <button className="btn ghost" type="button" onClick={loadSample}>Load sample data</button></>
        )}{' '}
        This dashboard is for tracking only and is not medical advice.
      </p>

      <h2 className="sec">Appointments</h2>
      <div className="stackc">
        {A.length ? (
          A.map((a) => {
            const s = stat(a);
            return (
              <article className="card appt" key={a.id}>
                <div>
                  <div className="when">{fD(a.date)}, {fT(a.time)}<span className={'bd ' + s}>{s[0].toUpperCase() + s.slice(1)}</span></div>
                  <div><strong>{a.doctor}</strong> <span className="tag">{a.spec}</span></div>
                  <div className="sm">
                    {a.place} · {a.reason}<br />Patient: {a.patient} · {a.phone}
                    {s === 'cancelled' && (
                      <>
                        <br />Cancelled {fDT(a.cancelledAt)} · {a.cancelReason ? 'Reason: ' + a.cancelReason : 'No reason given'}
                      </>
                    )}
                  </div>
                </div>
                {s === 'upcoming' && <button className="btn ghost" type="button" onClick={() => openCancel(a.id)}>Cancel appointment</button>}
              </article>
            );
          })
        ) : (
          <div className="note">No appointments yet. Use “Find a doctor” to book your first visit.</div>
        )}
      </div>

      <h2 className="sec">Activity history</h2>
      <div className="card">
        {ev.length ? (
          <ol className="tl">
            {ev.map((e, i) => (
              <li className={e.k} key={i}>
                <time>{fDT(e.t)}</time>
                <div>{e.h}</div>
                <div className="sm">{e.s}</div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="sm">Nothing here yet. Bookings, cancellations, completed visits and readings will appear here.</p>
        )}
      </div>
    </div>
  );
}
