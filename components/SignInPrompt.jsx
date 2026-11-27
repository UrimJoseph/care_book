'use client';

import { useApp } from './AppProvider';
import Icon from './Icon';

// Friendly "please sign in" card shown when a guest tries something that needs an account.
// `what` finishes the sentence "You need to be signed in to ...".
// `after` (optional) runs once they have signed in, so they land right where they wanted to be.
export default function SignInPrompt({ what, after }) {
  const { closeDialog, openAuth } = useApp();
  const go = (mode) => openAuth(mode, after || (() => {}));

  return (
    <div className="gate">
      <button className="x" type="button" aria-label="Close" onClick={closeDialog}>×</button>
      <span className="badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
          <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
          <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <h2 id="dn">Sign in to continue</h2>
      <p>You need to be signed in to {what}.</p>
      <ul className="perks">
        <li><Icon name="check" />Save your profile and health readings</li>
        <li><Icon name="check" />Book and manage your appointments</li>
        <li><Icon name="check" />Your data stays on this device</li>
      </ul>
      <div className="btnrow">
        <button className="btn" type="button" onClick={() => go('in')}>Sign in</button>
        <button className="btn ghost" type="button" onClick={() => go('up')}>Create account</button>
      </div>
      <button className="lnk" type="button" onClick={closeDialog}>Maybe later</button>
    </div>
  );
}
