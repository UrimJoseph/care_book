import { cap } from './utils';
import { STEM } from './data';

export const TIPS_URL = 'https://odphp.health.gov/myhealthfinder/api/v4/topicsearch.json?keyword=';

// JSONP fallback for when fetch is blocked
function jsonp(url) {
  return new Promise((res, rej) => {
    const cb = 'cb' + Math.random().toString(36).slice(2);
    const s = document.createElement('script');
    const done = () => {
      delete window[cb];
      s.remove();
      clearTimeout(t);
    };
    const t = setTimeout(() => {
      done();
      rej(new Error('timeout'));
    }, 12000);
    window[cb] = (d) => {
      done();
      res(d);
    };
    s.onerror = () => {
      done();
      rej(new Error('blocked'));
    };
    s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
    document.head.appendChild(s);
  });
}

export async function api(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) {
    return await jsonp(url);
  }
}

// Search the NPI registry (via NLM) for doctors
export async function fetchDocs(spec, state, city = '', ln = '') {
  const terms = [STEM[spec] || spec, city, state, ln].filter(Boolean).join(' ');
  const q = new URLSearchParams({ terms, count: '100', ef: 'name.first,name.last,name.credential,addr_practice.phone' });
  const d = await api('https://clinicaltables.nlm.nih.gov/api/npi_idv/v3/search?' + q);
  const ef = d[2] || {};
  const rows = d[3] || [];
  return (d[1] || [])
    .map((id, i) => ({
      npi: id,
      first: cap((ef['name.first'] || [])[i]),
      last: cap((ef['name.last'] || [])[i]),
      cred: String((ef['name.credential'] || [])[i] || '').replace(/\./g, ''),
      spec: ((rows[i] || [])[2] || '').replace(/^Physician\//, ''),
      isDoc: /^(Physician|Dentist)/.test((rows[i] || [])[2] || ''),
      addr: cap((rows[i] || [])[3]).replace(/, Us$/, ''),
      phone: (ef['addr_practice.phone'] || [])[i] || '',
    }))
    .filter((x) => x.isDoc && x.last)
    .slice(0, 24);
}

// Dig the tip objects out of the MyHealthfinder response
export function findRes(o, out = []) {
  if (Array.isArray(o)) o.forEach((x) => findRes(x, out));
  else if (o && typeof o === 'object') {
    if (o.Title && (o.AccessibleVersion || o.ImageUrl)) out.push(o);
    else Object.values(o).forEach((x) => findRes(x, out));
  }
  return out;
}

// Finds one photo per key from MyHealthfinder, never using the same photo twice.
// Results are cached, so every component asking for the same key gets the same photo.
const imgCache = {};
const usedImg = new Set();
export function getImage(key, keywords) {
  if (!imgCache[key]) {
    imgCache[key] = (async () => {
      for (const kw of keywords) {
        try {
          const d = await api(TIPS_URL + encodeURIComponent(kw));
          const u = findRes(d)
            .map((x) => x.ImageUrl)
            .find((x) => x && !usedImg.has(x));
          if (u) {
            usedImg.add(u);
            return u;
          }
        } catch (e) {
          /* try the next keyword */
        }
      }
      return '';
    })();
  }
  return imgCache[key];
}
