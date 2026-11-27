'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { iso, stat } from '../lib/utils';
import { TOUR_VER } from '../lib/data';

/*
  Holds everything the pages share: the current view, the signed-in user, their
  appointments and readings (saved in this browser's localStorage), the theme,
  the open dialog, the toast message and the tour.
*/

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const KEY = 'carebook3';
const EMPTY = { users: {}, guest: { appts: [], vitals: [], profile: {} }, session: null };
const getDB = (s) => (s.session && s.users[s.session] ? s.users[s.session].data : s.guest);

function loadStore() {
  let R = null;
  try {
    R = JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch (e) {}
  if (!R || !R.users) {
    R = structuredClone(EMPTY);
    try {
      const o = JSON.parse(localStorage.getItem('carebook2') || 'null');
      if (o && o.appts) R.guest = o;
    } catch (e) {}
  }
  return R;
}

export function AppProvider({ children }) {
  const [store, setStore] = useState(null);
  const [view, setView] = useState('home');
  const [theme, setTheme] = useState('light');
  const [dialog, setDialog] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const [findReq, setFindReq] = useState(null);
  const [tourOn, setTourOn] = useState(false);
  const toastTimer = useRef(null);

  // load saved data + theme once, in the browser
  useEffect(() => {
    setStore(loadStore());
    try {
      setTheme(localStorage.getItem('carebook_theme') || 'light');
    } catch (e) {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const ready = !!store;
  useEffect(() => {
    if (!ready) return;
    let seen = true;
    try {
      seen = localStorage.getItem('carebook_tour') === TOUR_VER;
    } catch (e) {}
    if (seen) return;
    const t = setTimeout(() => setTourOn(true), 900);
    return () => clearTimeout(t);
  }, [ready]);

  const DB = store ? getDB(store) : null;
  const user = store && store.session && store.users[store.session] ? store.users[store.session].name : '';
  const count = DB ? DB.appts.filter((a) => stat(a) === 'upcoming').length : 0;

  // copy the store, let `fn` change the current user's data, save, and re-render
  const mutate = useCallback(
    (fn) =>
      setStore((prev) => {
        const n = structuredClone(prev);
        fn(getDB(n), n);
        try {
          localStorage.setItem(KEY, JSON.stringify(n));
        } catch (e) {}
        return n;
      }),
    []
  );

  const toast = useCallback((m) => {
    setToastMsg(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2600);
  }, []);

  const show = useCallback((v) => {
    setView(v);
    setNavOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const toggleTheme = () =>
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('carebook_theme', n);
      } catch (e) {}
      return n;
    });

  /* ----- accounts ----- */
  const registerUser = (key, name, salt, pw) => {
    mutate((db, s) => {
      s.users[key] = { name, salt, pw, data: { appts: [], vitals: [], profile: { name } } };
      s.session = key;
    });
    toast('Welcome, ' + name);
  };
  const loginUser = (key, name) => {
    mutate((db, s) => {
      s.session = key;
      const d = s.users[key].data;
      if (!d.profile.name) d.profile.name = s.users[key].name;
    });
    toast('Welcome, ' + name);
  };
  const logout = () => {
    mutate((db, s) => {
      s.session = null;
    });
    toast('You have been logged out');
  };

  /* ----- appointments ----- */
  const addAppt = (a) =>
    mutate((db) => {
      db.appts.push(a);
      db.profile.name = db.profile.name || a.patient;
      db.profile.phone = a.phone;
    });
  const cancelAppt = (id, reason) =>
    mutate((db) => {
      const a = db.appts.find((x) => x.id == id);
      if (!a) return;
      a.status = 'cancelled';
      a.cancelReason = reason;
      a.cancelledAt = new Date().toISOString();
    });

  /* ----- profile + readings ----- */
  const saveProfile = (obj) =>
    mutate((db) => {
      Object.assign(db.profile, obj);
      delete db.profile.sampleH;
    });
  const setPhoto = (url) =>
    mutate((db) => {
      db.profile.photo = url;
    });
  const removePhoto = () =>
    mutate((db) => {
      delete db.profile.photo;
    });
  const addVital = (v) =>
    mutate((db) => {
      db.vitals.push(v);
      if (v.wt) db.profile.weight = v.wt;
    });
  const loadSample = () =>
    mutate((db) => {
      for (let j = 0; j < 8; j++) {
        const d = new Date();
        d.setDate(d.getDate() - (7 - j) * 7);
        db.vitals.push({
          date: iso(d),
          sys: Math.round(136 - j * 1.5 + (j % 3)),
          dia: Math.round(88 - j * 0.8 + (j % 2)),
          pulse: 78 - (j % 4) * 2,
          wt: +(79 - j * 0.4).toFixed(1),
          sample: true,
        });
      }
      if (!db.profile.height) {
        db.profile.height = 172;
        db.profile.sampleH = true;
      }
    });
  const clearSample = () =>
    mutate((db) => {
      db.vitals = db.vitals.filter((v) => !v.sample);
      if (db.profile.sampleH) {
        delete db.profile.height;
        delete db.profile.sampleH;
      }
    });

  /* ----- dialogs ----- */
  const closeDialog = useCallback(() => setDialog(null), []);
  const openAuth = (mode, after) => setDialog({ type: 'auth', mode, after });
  const openBooking = (d) => {
    if (!user) {
      openSignInPrompt('book an appointment', () => setDialog({ type: 'book', d }));
      return;
    }
    setDialog({ type: 'book', d });
  };
  const openSignInPrompt = (what, after) => setDialog({ type: 'signin', what, after });
  const openCancel = (id) => setDialog({ type: 'cancel', id });
  const openProfile = () => setDialog({ type: 'profile' });
  const openReading = () => setDialog({ type: 'reading' });

  // jump to Find a doctor, optionally with a specialty and/or state already chosen
  const goFind = (p = {}) => {
    setFindReq({ ...p, n: Date.now() });
    show('find');
  };

  const startTour = () => setTourOn(true);
  const endTour = () => {
    setTourOn(false);
    setNavOpen(false);
    try {
      localStorage.setItem('carebook_tour', TOUR_VER);
    } catch (e) {}
    show('home');
  };

  const value = {
    users: store ? store.users : {},
    DB, user, count,
    view, show, theme, toggleTheme, navOpen, setNavOpen,
    dialog, closeDialog, openAuth, openSignInPrompt, openBooking, openCancel, openProfile, openReading,
    toastMsg, toast,
    findReq, goFind,
    tourOn, startTour, endTour,
    registerUser, loginUser, logout,
    addAppt, cancelAppt, saveProfile, setPhoto, removePhoto, addVital, loadSample, clearSample,
  };

  return <Ctx.Provider value={value}>{ready ? children : null}</Ctx.Provider>;
}
