'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';
import Field from './Field';
import HumanCheck from './HumanCheck';
import { hashPw } from '../lib/auth';

// Sign in / create account. `after` runs once the person is signed in.
export default function AuthDialog({ mode: startMode, after }) {
  const { users, closeDialog, registerUser, loginUser } = useApp();
  const [mode, setMode] = useState(startMode);
  const [name, setName] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');
  const [human, setHuman] = useState(false);
  const up = mode === 'up';

  async function go() {
    const n = name.trim(), key = n.toLowerCase(), e = [];
    if (n.length < 2) e.push('Please enter your full name.');
    if (!pw) e.push('Please enter your password.');
    if (up) {
      if (pw && pw.length < 6) e.push('Password must be at least 6 characters.');
      if (pw && pw !== pw2) e.push('Passwords do not match.');
      if (n.length > 1 && users[key]) e.push('An account with that name already exists. Try signing in.');
      if (!human) e.push('Please tick “I’m not a robot”.');
    } else if (n.length > 1 && !users[key]) e.push('No account found with that name. Create one first.');
    if (e.length) {
      setErr(e.join(' '));
      return;
    }
    if (up) {
      const salt = Math.random().toString(36).slice(2);
      registerUser(key, n, salt, await hashPw(pw, salt));
    } else {
      const u = users[key];
      if ((await hashPw(pw, u.salt)) !== u.pw) {
        setErr('Incorrect password. Please try again.');
        return;
      }
      loginUser(key, u.name);
    }
    closeDialog();
    if (after) after();
  }

  const enter = (e) => {
    if (e.key === 'Enter') go();
  };
  const switchMode = () => {
    setMode(up ? 'in' : 'up');
    setErr('');
    setHuman(false);
  };

  return (
    <>
      <div className="top">
        <div>
          <h2 id="dn">{up ? 'Create your account' : 'Welcome back'}</h2>
          <p className="sm" style={{ margin: '6px 0 0' }}>
            {after ? 'Please sign in to continue. ' : ''}
            {up ? 'Your name will fill in your dashboard. Accounts are saved on this device only.' : 'Sign in with your name and password.'}
          </p>
        </div>
        <button className="x" type="button" aria-label="Close" onClick={closeDialog}>×</button>
      </div>
      <div className="stack">
        <Field label="Full name *" id="an" autoComplete="name" autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={enter} />
        <Field label="Password *" id="ap" type="password" autoComplete={up ? 'new-password' : 'current-password'} value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={enter} />
        {up && <Field label="Confirm password *" id="ap2" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} onKeyDown={enter} />}
        {up && <HumanCheck onChange={setHuman} />}
        <p className="err" role="alert">{err}</p>
        <button className="btn" id="aok" type="button" onClick={go}>{up ? 'Create account' : 'Sign in'}</button>
        <p className="sm" style={{ margin: 0, textAlign: 'center' }}>
          {up ? 'Already have an account?' : 'New here?'}{' '}
          <button className="lnk" id="sw" type="button" onClick={switchMode}>{up ? 'Sign in' : 'Create an account'}</button>
        </p>
      </div>
    </>
  );
}
