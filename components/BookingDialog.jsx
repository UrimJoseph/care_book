'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';
import Avatar from './Avatar';
import Calendar from './Calendar';
import Field from './Field';
import { iso, fD, fT, timeProblem } from '../lib/utils';

export default function BookingDialog({ d }) {
  const { user, DB, closeDialog, addAppt, toast, show } = useApp();
  const [date, setDate] = useState(() => iso(new Date()));
  const [time, setTime] = useState('');
  const [name, setName] = useState(DB.profile.name || user || '');
  const [phone, setPhone] = useState(DB.profile.phone || '');
  const [reason, setReason] = useState('');
  const [errs, setErrs] = useState([]);
  const [bad, setBad] = useState([]);
  const [step, setStep] = useState('form'); // form | confirm

  const warn = timeProblem(date, time);
  const inv = (id) => (bad.includes(id) ? 'true' : undefined);

  function review() {
    const e = [], b = [];
    const flag = (id, m) => {
      e.push(m);
      b.push(id);
    };
    if (!time) flag('tm', 'Please choose a time.');
    else if (warn) flag('tm', 'Please choose a time between 8:00 AM and 5:00 PM that hasn’t already passed.');
    else if (DB.appts.some((a) => a.npi === d.npi && a.date === date && a.time === time && a.status !== 'cancelled'))
      flag('tm', 'You already have an appointment with this doctor at that time.');
    if (!name.trim()) flag('pn', 'Please enter your full name.');
    if (phone.replace(/\D/g, '').length < 7) flag('pc', 'Please enter a valid phone number.');
    if (!reason.trim()) flag('pr', 'Please tell us the reason for your visit.');
    setErrs(e);
    setBad(b);
    if (e.length) {
      setTimeout(() => document.getElementById(b[0])?.focus(), 0);
      return;
    }
    setStep('confirm');
  }

  function confirmBook() {
    addAppt({
      id: Date.now(),
      npi: d.npi,
      doctor: `Dr. ${d.first} ${d.last}`,
      spec: d.spec,
      place: d.addr,
      date,
      time,
      patient: name.trim(),
      phone: phone.trim(),
      reason: reason.trim(),
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    });
    closeDialog();
    toast('Appointment booked');
    show('appts');
  }

  return (
    <>
      <div className="top">
        <div className="doc">
          <Avatar d={d} />
          <div>
            <h2 id="dn">Dr. {d.first} {d.last}</h2>
            <span className="tag">{d.spec}</span>
            <p className="sm" style={{ margin: '8px 0 0' }}>{d.addr}</p>
          </div>
        </div>
        <button className="x" type="button" aria-label="Close" onClick={closeDialog}>×</button>
      </div>

      <div id="fm" className="stack" hidden={step !== 'form'}>
        <div>
          <strong>1. Choose a date</strong>
          <Calendar date={date} onPick={setDate} />
        </div>
        <div>
          <strong>2. Choose a time</strong> <span className="sm">(8:00 AM – 5:00 PM)</span>
          <input type="time" id="tm" style={{ marginTop: 8 }} value={time} onChange={(e) => setTime(e.target.value)} aria-invalid={inv('tm')} />
          {time && warn && <p className="warn" style={{ marginTop: 8 }}>{warn}</p>}
        </div>
        <strong>3. Your details</strong>
        <div className="row">
          <Field label="Full name *" id="pn" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={inv('pn')} />
          <Field label="Phone number *" id="pc" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={inv('pc')} />
        </div>
        <Field label="Reason for visit *" id="pr" placeholder="e.g. Annual check-up" value={reason} onChange={(e) => setReason(e.target.value)} aria-invalid={inv('pr')} />
        <p className="err" role="alert">
          {errs.map((m, i) => (
            <span key={i}>{m}{i < errs.length - 1 && <br />}</span>
          ))}
        </p>
        <button className="btn" id="bk" type="button" onClick={review}>Review appointment</button>
      </div>

      <div id="cf" className="stack" hidden={step !== 'confirm'}>
        <h3>Are you sure?</h3>
        <p className="sm" style={{ margin: 0 }}>Please confirm that you want to book this appointment.</p>
        <div className="sum">
          <div><b>Doctor:</b> Dr. {d.first} {d.last} ({d.spec})</div>
          <div><b>When:</b> {fD(date)}{time && <> at {fT(time)}</>}</div>
          <div><b>Patient:</b> {name.trim()} · {phone.trim()}</div>
          <div><b>Reason:</b> {reason.trim()}</div>
        </div>
        <div className="btnrow">
          <button className="btn ghost" type="button" onClick={() => setStep('form')}>No, go back</button>
          <button className="btn" type="button" onClick={confirmBook}>Yes, book it</button>
        </div>
      </div>
    </>
  );
}
