'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { getImage } from '../lib/api';
import { HERO_ICONS, HERO_KW } from '../lib/data';

// The four photo tiles on the right of the home hero
function Tile({ i }) {
  const [url, setUrl] = useState('');
  const [bad, setBad] = useState(false);
  useEffect(() => {
    let on = true;
    getImage('hero' + i, HERO_KW[i]).then((u) => on && u && setUrl(u));
    return () => {
      on = false;
    };
  }, [i]);
  return (
    <span>
      <Icon name={HERO_ICONS[i]} />
      {url && !bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" onError={() => setBad(true)} />
      )}
    </span>
  );
}

export default function HeroPhotos() {
  return (
    <div className="floaty photos" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <Tile key={i} i={i} />)}
    </div>
  );
}
