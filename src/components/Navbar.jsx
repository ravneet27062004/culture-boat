import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { SOCIAL_LINKS } from '../data/studioData';

export function Navbar({ currentPage = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const homeHref = currentPage === 'contact' ? '../' : './';
  const contactHref = currentPage === 'contact' ? './' : './contact/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { label: 'Home', href: homeHref, active: currentPage === 'home' },
    { label: 'Capabilities', href: currentPage === 'home' ? '#capabilities' : '../#capabilities' },
    { label: 'Process', href: currentPage === 'home' ? '#process' : '../#process' },
    { label: 'Clients', href: currentPage === 'home' ? '#clients' : '../#clients' },
    { label: 'Contact', href: contactHref, active: currentPage === 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0e1c29]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-[#0e1c29]/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <a
          href={homeHref}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec8e3] rounded-md py-1"
          aria-label="Cultre Boat Home"
        >
          <BrandMark />
        </a>

        {/* Desktop visible navigation — replaces hidden-only hamburger UX */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={`text-xs uppercase tracking-[0.2em] transition-colors py-1 border-b ${
                item.active
                  ? 'text-white border-[#7ec8e3] font-semibold'
                  : 'text-white/75 border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contactHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-[#16293b] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#7ec8e3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start a Project
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7ec8e3]"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-[#0e1c29]/98 backdrop-blur-xl border-t border-white/10 flex flex-col justify-between px-6 py-8 overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={item.active ? 'page' : undefined}
                className={`text-2xl font-display tracking-wide py-3 border-b border-white/10 flex items-center justify-between ${
                  item.active ? 'text-[#7ec8e3]' : 'text-white'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-sm text-white/40" aria-hidden="true">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-6">
            <a
              href={contactHref}
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#16293b] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em]"
            >
              Start a Project →
            </a>
            <div className="flex flex-wrap gap-5 pt-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
