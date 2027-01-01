import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Printer, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/resume';
import { useScrollSpy } from '../hooks/useActiveSection';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  canInstall: boolean;
  onInstall: () => void;
}

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export function Header({ theme, onToggleTheme, canInstall, onInstall }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeId, progress } = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div
        className="scroll-progress no-print"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${PROFILE.name} — Home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
            <span className="brand-dot" />
          </span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          {canInstall && (
            <button
              type="button"
              className="btn-secondary btn-sm install-btn no-print"
              onClick={onInstall}
              title="Install portfolio app"
            >
              <Download size={14} aria-hidden="true" />
              <span>Install</span>
            </button>
          )}

          <button
            type="button"
            className="btn-ghost btn-sm print-btn"
            onClick={() => window.print()}
            title="Print or save portfolio as PDF"
          >
            <Printer size={15} aria-hidden="true" />
            <span>Save PDF</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav-inner">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}
            {canInstall && (
              <button
                type="button"
                className="mobile-nav-link mobile-print-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onInstall();
                }}
              >
                <Download size={16} aria-hidden="true" />
                <span>Install App</span>
              </button>
            )}
            <button
              type="button"
              className="mobile-nav-link mobile-print-btn"
              onClick={() => {
                setMenuOpen(false);
                window.print();
              }}
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
