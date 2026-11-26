import { hash } from '../lib/utils';

// Placeholder profile picture for a doctor (the registry has no photos)
export default function Avatar({ d }) {
  const h = hash(d.npi + d.last) % 360;
  return (
    <svg className="av" viewBox="0 0 64 64" role="img" aria-label={`Profile picture placeholder for Dr. ${d.last}`}>
      <rect width="64" height="64" fill={`hsl(${h} 50% 55%)`} />
      <circle cx="32" cy="25" r="11" fill="#fff" opacity=".93" />
      <path d="M10 64c2-17 12-22 22-22s20 5 22 22z" fill="#fff" opacity=".93" />
      <path d="M26 44v6a6 6 0 0 0 12 0v-6" fill="none" stroke={`hsl(${h} 50% 35%)`} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
