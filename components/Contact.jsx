'use client';

import { useRef, useState } from 'react';
import HumanCheck from './HumanCheck';
import { CONTACT_EMAIL } from '../lib/data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General question');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const [human, setHuman] = useState(false);
  const rc = useRef(null);

  const send = () => {
    const n = name.trim(), e = email.trim(), m = msg.trim(), er = [];
    if (!n) er.push('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(e)) er.push('Please enter a valid email address.');
    if (m.length < 10) er.push('Please write a message of at least 10 characters.');
    if (!human) er.push('Please tick “I’m not a robot”.');
    setErr(er.join(' '));
    if (er.length) return;
    window.location.href =
      'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent('CareBook: ' + topic) +
      '&body=' + encodeURIComponent('Name: ' + n + '\nEmail: ' + e + '\n\n' + m);
    setSent(true);
    rc.current?.reset();
  };

  return (
    <>
      <div className="hero"><h1>Contact us</h1><p>Questions or feedback? Send us a message and we’ll reply by email.</p></div>
      <div className="card stack" style={{ marginTop: 18, maxWidth: 640 }}>
        <div className="row">
          <label>Your name *<input id="ctn" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Your email *<input id="cte" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        </div>
        <label>Topic
          <select id="cts" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>General question</option><option>Report a problem</option><option>Suggestion</option>
          </select>
        </label>
        <label>Message *<textarea id="ctm" rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        <HumanCheck ref={rc} onChange={setHuman} />
        <p className="err" role="alert">{err}</p>
        <button className="btn" id="ctsend" type="button" onClick={send}>Send message</button>
        {sent && <p className="sm">Your email app should open with the message ready to send. If nothing opens, email us at {CONTACT_EMAIL}.</p>}
        <p className="sm" style={{ margin: 0 }}>To correct a provider’s details, the provider can update their record in the NPPES system run by CMS.</p>
      </div>
    </>
  );
}
