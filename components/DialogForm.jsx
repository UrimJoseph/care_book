'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';

// Shared shell for the small form dialogs. `onSave` returns a list of error messages;
// when it returns an empty list the dialog closes.
export default function DialogForm({ title, label, onSave, children }) {
  const { closeDialog } = useApp();
  const [err, setErr] = useState('');

  return (
    <>
      <div className="top">
        <h2 id="dn">{title}</h2>
        <button className="x" type="button" aria-label="Close" onClick={closeDialog}>×</button>
      </div>
      <div className="stack">
        {children}
        <p className="err" role="alert">{err}</p>
        <div className="btnrow">
          <button className="btn ghost" type="button" onClick={closeDialog}>Cancel</button>
          <button
            className="btn"
            type="button"
            onClick={() => {
              const e = onSave();
              setErr(e.join(' '));
              if (!e.length) closeDialog();
            }}
          >
            {label}
          </button>
        </div>
      </div>
    </>
  );
}
