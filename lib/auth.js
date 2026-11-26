// Password hashing for the on-device demo accounts
export async function hashPw(p, salt) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + p));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    let h = 5381;
    for (const c of salt + p) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
    return 'x' + h;
  }
}
