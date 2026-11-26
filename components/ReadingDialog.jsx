'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';
import DialogForm from './DialogForm';
import Field from './Field';
import { iso } from '../lib/utils';

export default function ReadingDialog() {
  const { addVital, toast } = useApp();
  const t = iso(new Date());
  const [f, setF] = useState({ date: t, sys: '', dia: '', pulse: '', wt: '' });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const onSave = () => {
    const d = f.date, s = +f.sys, i = +f.dia, p = +f.pulse, w = +f.wt || 0, e = [];
    if (!d || d > t) e.push('Choose a date that is not in the future.');
    if (!(s >= 70 && s <= 250)) e.push('Systolic must be 70–250.');
    if (!(i >= 40 && i <= 150)) e.push('Diastolic must be 40–150.');
    if (s && i && s <= i) e.push('Systolic should be higher than diastolic.');
    if (!(p >= 30 && p <= 220)) e.push('Heart rate must be 30–220.');
    if (w && (w < 2 || w > 400)) e.push('Weight must be 2–400 kg.');
    if (e.length) return e;
    addVital(w ? { date: d, sys: s, dia: i, pulse: p, wt: w } : { date: d, sys: s, dia: i, pulse: p });
    toast('Reading saved');
    return e;
  };

  return (
    <DialogForm title="Add health reading" label="Save reading" onSave={onSave}>
      <Field label="Date *" id="rd" type="date" max={t} value={f.date} onChange={set('date')} />
      <div className="row">
        <Field label="Systolic BP (mmHg) *" id="rs" type="number" inputMode="numeric" value={f.sys} onChange={set('sys')} />
        <Field label="Diastolic BP (mmHg) *" id="ri" type="number" inputMode="numeric" value={f.dia} onChange={set('dia')} />
      </div>
      <div className="row">
        <Field label="Heart rate (bpm) *" id="rp" type="number" inputMode="numeric" value={f.pulse} onChange={set('pulse')} />
        <Field label="Weight (kg, optional)" id="rw" type="number" step="0.1" value={f.wt} onChange={set('wt')} />
      </div>
    </DialogForm>
  );
}
