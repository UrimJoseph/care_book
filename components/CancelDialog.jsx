'use client';

import { useState } from 'react';
import { useApp } from './AppProvider';
import { fD, fT } from '../lib/utils';

export default function CancelDialog({ id }) {
  const { DB, closeDialog, cancelAppt, toast } = useApp();
  const [reason, setReason] = useState('');
  const a = DB.appts.find((x) => x.id == id);
  if (!a) return null;

  return (
    <>
      <div className="top">
        <h2 id="dn">Cancel this appointment?</h2>
        <button className="x" type="button" aria-label="Close" onClick={closeDialog}>×</button>
      </div>
      <p className="warn">
        Are you sure you want to cancel your appointment with {a.doctor} on {fD(a.date)} at {fT(a.time)}? It will stay in your history marked as cancelled.
      </p>
      <label>Reason (optional)
        <input id="cr" placeholder="e.g. Schedule conflict" value={reason} onChange={(e) => setReason(e.target.value)} />
      </label>
      <div className="btnrow">
        <button className="btn ghost" type="button" onClick={closeDialog}>Keep appointment</button>
        <button
          className="btn danger"
          type="button"
          onClick={() => {
            cancelAppt(a.id, reason.trim());
            closeDialog();
            toast('Appointment cancelled');
          }}
        >
          Yes, cancel it
        </button>
      </div>
    </>
  );
}
