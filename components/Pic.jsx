'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { getImage } from '../lib/api';

// Coloured banner with an icon. If `kw` (search words) is given, a real photo
// is fetched from MyHealthfinder and laid over the banner. Falls back to the icon.
export default function Pic({ name, icon, h, kw }) {
  const [url, setUrl] = useState('');
  const [bad, setBad] = useState(false);

  useEffect(() => {
    if (!kw) return;
    let on = true;
    getImage(name, kw).then((u) => on && u && setUrl(u));
    return () => {
      on = false;
    };
  }, [name, kw]);

  return (
    <div className="pic" style={{ '--h': h }}>
      <span className="orb">
        <Icon name={icon} />
      </span>
      {url && !bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" loading="lazy" onError={() => setBad(true)} />
      )}
    </div>
  );
}
