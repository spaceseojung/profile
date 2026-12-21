import { useEffect, useState } from 'react';
import { nav } from '../../data/content';

const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="top">
      <div className="wrap top-in">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>SPACE <b>SEOJUNG</b></a>
        <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? '닫기' : '메뉴'}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="주요 메뉴">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
