'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';
import DialogForm from './DialogForm';
import Field from './Field';

const BLOOD = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function ProfileDialog() {
  const { DB, user, saveProfile, toast } = useApp();
  const P = DB.profile;
  const [f, setF] = useState({
    name: P.name || user || '', age: P.age || '', sex: P.sex || '',
    height: P.height || '', weight: P.weight || '', blood: P.blood || '', notes: P.notes || '',
  });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const onSave = () => {
    const n = f.name.trim(), a = +f.age || '', h = +f.height || '', w = +f.weight || '', e = [];
    if (!n) e.push('Please enter your name.');
    if (a && (a < 0 || a > 120)) e.push('Age must be 0–120.');
    if (h && (h < 50 || h > 250)) e.push('Height must be 50–250 cm.');
    if (w && (w < 2 || w > 400)) e.push('Weight must be 2–400 kg.');
    if (e.length) return e;
    saveProfile({ name: n, age: a, sex: f.sex, height: h, weight: w, blood: f.blood, notes: f.notes.trim() });
    toast('Profile saved');
    return e;
  };

  return (
    <DialogForm title="Edit profile" label="Save profile" onSave={onSave}>
      <Field label="Full name *" id="fn" value={f.name} onChange={set('name')} />
      <div className="row">
        <Field label="Age" id="fa" type="number" min="0" max="120" value={f.age} onChange={set('age')} />
        <label>Sex
          <select id="fs" value={f.sex} onChange={set('sex')}>
            <option value="">Prefer not to say</option>
            {['Female', 'Male', 'Other'].map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
      </div>
      <div className="row">
        <Field label="Height (cm)" id="fh" type="number" min="50" max="250" value={f.height} onChange={set('height')} />
        <Field label="Weight (kg)" id="fw" type="number" min="2" max="400" step="0.1" value={f.weight} onChange={set('weight')} />
      </div>
      <label>Blood group
        <select id="fb" value={f.blood} onChange={set('blood')}>
          <option value="">Unknown</option>
          {BLOOD.map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <Field label="Allergies / conditions (optional)" id="fo" value={f.notes} onChange={set('notes')} />
    </DialogForm>
  );
}
