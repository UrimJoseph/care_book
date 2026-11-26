// Small helpers used across components

export const cap = (s) => String(s || '').toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

export const hash = (s) => {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
};

const p2 = (n) => String(n).padStart(2, '0');

// Local date as YYYY-MM-DD
export const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;

// "13:05" -> "1:05 PM"
export const fT = (t) => {
  const [h, m] = t.split(':').map(Number);
  return (h % 12 || 12) + ':' + p2(m) + (h < 12 ? ' AM' : ' PM');
};

export const fD = (d) =>
  new Date(d + 'T12:00').toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export const fDT = (s) => new Date(s).toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' });

// Appointment date + time as a local Date (built from parts, so every browser agrees)
export const when = (a) => {
  const [y, m, d] = a.date.split('-').map(Number);
  const [h, mi] = a.time.split(':').map(Number);
  return new Date(y, m - 1, d, h, mi);
};

export const stat = (a) => (a.status === 'cancelled' ? 'cancelled' : when(a) < new Date() ? 'completed' : 'upcoming');

export const OPEN = 480; // 8:00 AM in minutes
export const CLOSE = 1020; // 5:00 PM in minutes

// Returns a message if the chosen time can't be booked, otherwise ''
export function timeProblem(date, time) {
  if (!time) return '';
  const [h, m] = time.split(':').map(Number);
  const mins = h * 60 + m;
  if (mins < OPEN || mins > CLOSE) {
    return 'Heads up: that’s outside working hours. Appointments are available from 8:00 AM to 5:00 PM.';
  }
  const [y, mo, d] = date.split('-').map(Number);
  const at = new Date(y, mo - 1, d, h, m);
  const now = new Date();
  now.setSeconds(0, 0); // compare to the minute, so the current minute is still bookable
  if (at < now) return 'That time has already passed. Please choose a later time.';
  return '';
}

export const bpS = (s, d) => (s < 120 && d < 80 ? ['Normal', 'ok'] : s < 130 && d < 80 ? ['Elevated', 'el'] : ['High', 'hi']);
export const bmi = (w, h) => (w && h ? w / (h / 100) ** 2 : 0);
export const bmiC = (b) => (b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy range' : b < 30 ? 'Overweight' : 'Obese range');
