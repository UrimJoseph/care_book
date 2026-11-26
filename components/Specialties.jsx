'use client';

import SpecialtyCard from './SpecialtyCard';
import { SPECS } from '../lib/data';

export default function Specialties() {
  return (
    <>
      <div className="hero"><h1>Specialties</h1><p>Choose a specialty to search doctors in your chosen state.</p></div>
      <div className="grid" id="specGrid">
        {Object.keys(SPECS).map((k, i) => <SpecialtyCard key={k} k={k} i={i} />)}
      </div>
    </>
  );
}
