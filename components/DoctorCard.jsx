'use client';

import Avatar from './Avatar';
import { useApp } from './AppProvider';

export default function DoctorCard({ d }) {
  const { openBooking } = useApp();
  return (
    <article className="card">
      <div className="doc">
        <Avatar d={d} />
        <div>
          <h3>Dr. {d.first} {d.last}{d.cred ? ', ' + d.cred : ''}</h3>
          <span className="tag">{d.spec || 'Provider'}</span>
        </div>
      </div>
      <div className="sm">
        {d.addr || 'Address not listed'}
        {d.phone && (
          <>
            <br />
            {d.phone}
          </>
        )}
      </div>
      <button className="btn" type="button" onClick={() => openBooking(d)}>Book appointment</button>
    </article>
  );
}
