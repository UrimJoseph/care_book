'use client';

import { useEffect, useState } from 'react';

// Number that counts up from 0
export default function CountUp({ n }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!n) {
      setV(0);
      return;
    }
    let c = 0, raf;
    const f = () => {
      c += Math.max(1, Math.ceil(n / 18));
      if (c >= n) {
        setV(n);
        return;
      }
      setV(c);
      raf = requestAnimationFrame(f);
    };
    f();
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <span>{v}</span>;
}
