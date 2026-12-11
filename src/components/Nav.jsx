import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const EXPERIENCE_LINKS = [
  { label: 'Work Experience', to: '/experience', hash: '' },
  { label: 'Research Experience', to: '/experience#research', hash: '#research' },
  { label: 'Projects', to: '/experience#projects', hash: '#projects' },
  { label: 'Extracurriculars', to: '/experience#leadership', hash: '#leadership' },
];

export default function Nav() {
  const { pathname, hash } = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return undefined;
    const update = () => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onExperience = pathname === '/experience';
  const knownHashes = EXPERIENCE_LINKS.map((l) => l.hash);
  const currentHash = knownHashes.includes(hash) ? hash : '';

  return (
    <header className="site" ref={headerRef}>
      <div className="nav-row">
        <NavLink className="nav-name" to="/">Rafael M. Chavez</NavLink>
        <nav className="links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
          {EXPERIENCE_LINKS.map((l) => (
            <Link key={l.label} to={l.to} className={onExperience && currentHash === l.hash ? 'active' : ''}>{l.label}</Link>
          ))}
          <NavLink to="/resume" className={({ isActive }) => (isActive ? 'active' : '')}>Resume/CV</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
