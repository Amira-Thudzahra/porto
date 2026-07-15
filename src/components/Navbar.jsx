import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { profile } from '../data/portofolioData';

const navLinks = [
  { label: 'Tentang',    href: '#about'    },
  { label: 'Skill',      href: '#skills'   },
  { label: 'Proyek',     href: '#projects' },
  { label: 'Sertifikat', href: '#certs'    },
  { label: 'Kontak',     href: '#contact'  },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'}`}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" onClick={(e) => { e.preventDefault(); handleNav('#hero'); }} className="font-display font-bold text-xl tracking-tight">
          <span className="text-gradient">{profile.name.split(' ')[0]}</span><span className="text-slate-400">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button onClick={() => handleNav(href)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${active === href.slice(1) ? 'text-brand-400 bg-brand-500/10' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'}`}>
                {label}
              </button>
            </li>
          ))}
        </ul>

        <a href={`mailto:${profile.email}`} className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors">
          Hire Me
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800" aria-label="Toggle menu">
          {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, href }) => (
            <button key={href} onClick={() => handleNav(href)} className="w-full text-left px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-sm font-medium transition-colors">
              {label}
            </button>
          ))}
          <a href={`mailto:${profile.email}`} className="mt-2 px-4 py-3 rounded-lg bg-brand-500 text-white text-sm font-semibold text-center">Hire Me</a>
        </div>
      )}
    </header>
  );
}
