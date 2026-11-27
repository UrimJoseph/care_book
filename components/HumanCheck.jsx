'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

/*
  A simple "I'm not a robot" checkbox. No keys or accounts needed.
  onChange(true) when ticked. Once ticked it stays ticked.
  Call ref.current.reset() (from the form) to clear it, e.g. after a message is sent.

  Note: this runs in the browser, so it only slows down very basic bots.
  For real protection you need a server-side check (e.g. reCAPTCHA or Turnstile).
*/
const HumanCheck = forwardRef(function HumanCheck({ onChange }, ref) {
  const [st, setSt] = useState('idle'); // idle | busy | ok
  const timer = useRef(null);

  useImperativeHandle(ref, () => ({
    reset() {
      clearTimeout(timer.current);
      setSt('idle');
      onChange(false);
    },
  }));

  useEffect(() => () => clearTimeout(timer.current), []);

  // Once ticked it stays ticked. Clicking it again does nothing.
  const toggle = () => {
    if (st !== 'idle') return;
    setSt('busy');
    timer.current = setTimeout(() => {
      setSt('ok');
      onChange(true);
    }, 600);
  };

  return (
    <button type="button" role="checkbox" aria-checked={st === 'ok'} className={'hc ' + st} onClick={toggle}>
      <span className="hcbox">
        {st === 'busy' && <span className="hcspin" aria-hidden="true" />}
        {st === 'ok' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </span>
      <span className="hclabel">I’m not a robot</span>
      <span className="hcbrand" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5.5c0 4.2-2.9 7.6-7 9.5-4.1-1.9-7-5.3-7-9.5V6z" />
          <path d="M9 12l2.2 2.2L15.5 10" />
        </svg>
        <small>CareBook check</small>
      </span>
    </button>
  );
});

export default HumanCheck;
