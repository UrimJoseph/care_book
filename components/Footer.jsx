'use client';

import { useApp } from './AppProvider';

export default function Footer() {
  const { show, startTour } = useApp();
  return (
    <footer className="foot">
      <span>CareBook is a demo. Listings come from the public US NPI registry. Not medical advice. In an emergency, call your local emergency number.</span>
      <span>
        <button id="ft" type="button" onClick={startTour}>Take the tour</button>
        <button className="nl2" type="button" onClick={() => show('about')}>About</button>
        <button className="nl2" type="button" onClick={() => show('contact')}>Contact</button>
      </span>
    </footer>
  );
}
