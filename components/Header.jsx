'use client';

import { useApp } from './AppProvider';
import Icon from './Icon';

const NAV = [
  ['find', 'Find a doctor'],
  ['spec', 'Specialties'],
  ['appts', 'My appointments'],
  ['tips', 'Health tips'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export default function Header() {
  const { view, show, user, DB, count, theme, toggleTheme, openAuth, logout, navOpen, setNavOpen, startTour } = useApp();

  return (
    <header>
      <div className="bar">
        <button className="brand" id="home" type="button" onClick={() => show('home')}>CareBook</button>
        <button className="menu" id="menu" type="button" aria-label="Menu" aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>☰</button>
        <nav id="nav" className={navOpen ? 'open' : ''} aria-label="Main">
          {NAV.map(([k, label]) => (
            <button key={k} className="nl" data-v={k} aria-current={view === k ? 'page' : 'false'} onClick={() => show(k)}>
              {label}
              {k === 'appts' && count > 0 && <b id="cnt">{count}</b>}
            </button>
          ))}
          <button className="tg" id="tourbtn" type="button" aria-label="Take a quick tour" onClick={startTour}>
            <Icon name="help" />
          </button>
          <button className="tg" id="theme" type="button" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <span className="hi" id="hi">{user ? 'Hi, ' + (DB.profile.name || user) : 'Hi, Guest'}</span>
          <button className="out" id="auth" type="button" onClick={() => (user ? logout() : openAuth('in'))}>
            {user ? 'Log out' : 'Sign in'}
          </button>
        </nav>
      </div>
    </header>
  );
}
