// src/components/Navbar.tsx
// Fixed navigation bar with scroll-blur, smooth anchor navigation,
// active link tracking and mobile slide-down menu.

import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, personal } from '../data/profile';

export function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [activeSection,  setActiveSection]  = useState('home');

  // ── Scroll detection ───────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Active section detection via IntersectionObserver ──
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -45% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // ── Close mobile menu on resize to desktop ─────────────
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── Prevent body scroll when mobile menu open ──────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // ── Smooth scroll to anchor ────────────────────────────
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const offset = 72; // nav height
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <>
      {/* ── Desktop / tablet nav ─────────────────────────── */}
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300 ease-smooth
          ${scrolled
            ? 'bg-canvas/90 backdrop-blur-md shadow-nav'
            : 'bg-transparent'}
        `}
        role="banner"
      >
        <div className="container-content">
          <nav
            className="flex items-center justify-between h-[72px]"
            aria-label="Primary navigation"
          >
            {/* ── Brand ──────────────────────────────────── */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 group focus-visible:outline-none"
              aria-label="Aayan Madnas — back to top"
            >
              {/* Monogram badge */}
              <span
                className="
                  flex items-center justify-center w-9 h-9 rounded-lg
                  bg-ink-900 text-white text-sm font-bold tracking-tight
                  group-hover:bg-accent transition-base select-none
                "
                aria-hidden="true"
              >
                AM
              </span>
              {/* Full name — hidden on small screens */}
              <span className="hidden sm:block text-sm font-semibold text-ink-900 group-hover:text-accent transition-base">
                {personal.name}
              </span>
            </a>

            {/* ── Desktop links ──────────────────────────── */}
            <ul className="hidden lg:flex items-center gap-5 xl:gap-7" role="list">
              {navLinks.map(({ label, href }) => {
                const id = href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* ── CTA + Mobile toggle ────────────────────── */}
            <div className="flex items-center gap-3">
              {/* Contact CTA — desktop only */}
              <a
                href={`mailto:${personal.email}`}
                className="hidden lg:inline-flex btn-primary text-xs px-4 py-2 min-h-0"
              >
                Hire Me
              </a>

              {/* Mobile hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="
                  lg:hidden flex items-center justify-center w-10 h-10
                  rounded-lg border border-border text-ink-700
                  hover:text-ink-900 hover:border-ink-500 transition-base
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                "
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Mobile menu overlay ───────────────────────────── */}
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-ink-900/20 backdrop-blur-sm lg:hidden
          transition-opacity duration-300
          ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      {/* Slide-down panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`
          fixed top-[72px] left-0 right-0 z-40 lg:hidden max-h-[calc(100vh-72px)] overflow-y-auto
          bg-canvas border-b border-border shadow-card-md
          transform transition-all duration-300 ease-smooth origin-top
          ${mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}
        `}
      >
        <div className="container-content py-5">
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map(({ label, href }) => {
              const id = href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className={`
                      flex items-center px-4 py-3 rounded-xl text-sm font-medium
                      transition-base
                      ${isActive
                        ? 'bg-accent-light text-accent'
                        : 'text-ink-700 hover:bg-surface hover:text-ink-900'}
                    `}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile CTA */}
          <div className="mt-5 pt-5 border-t border-border">
            <a
              href={`mailto:${personal.email}`}
              className="btn-primary w-full justify-center text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

