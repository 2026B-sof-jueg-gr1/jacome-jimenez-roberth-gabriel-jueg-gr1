import { useEffect, useState } from 'react';
import { SITE_CONTENT } from '../content';
import { AmbientAudioToggle } from './AmbientAudioToggle';
import { useAct } from './ActProvider';

/**
 * Fixed top navigation bar with Ring emblem, active Act indicator,
 * section links, waitlist CTA, and accessible mobile drawer.
 */
export function Navbar() {
  const { actInfo } = useAct();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-500"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--act-bg) 82%, transparent)',
        borderColor: 'var(--act-border)',
      }}
    >
      <nav
        aria-label={SITE_CONTENT.nav.ariaLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Brand + Active Act badge */}
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="group flex items-center gap-2.5 rounded-md py-1 text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105"
            >
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="#0a0708"
                stroke="var(--act-ring-crimson)"
                strokeWidth="1.75"
              />
              <path d="M9.5 15.5L16.5 18L11.5 20Z" fill="#ffffff" />
              <path d="M26.5 15.5L19.5 18L24.5 20Z" fill="#ffffff" />
              <path d="M15 23.5H21L18 26.5Z" fill="#ffffff" />
            </svg>
            <span className="font-display-blade text-2xl tracking-wider text-[var(--act-text)]">
              {SITE_CONTENT.brand.name}
            </span>
          </a>

          <span
            className="hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-widest uppercase transition-colors duration-500 sm:inline-flex"
            style={{
              borderColor: 'var(--act-border)',
              color: 'var(--act-accent)',
              backgroundColor: 'var(--act-surface)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--act-accent)' }}
            />
            Acto {actInfo.roman} · {actInfo.title}
          </span>
        </div>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {SITE_CONTENT.nav.items.map((item) => {
              const isCurrentAct = actInfo.id === item.act;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative py-1 text-sm font-medium transition-colors duration-200 hover:text-[var(--act-text)]"
                    style={{
                      color: isCurrentAct
                        ? 'var(--act-text)'
                        : 'var(--act-text-muted)',
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <AmbientAudioToggle />

          <a
            href={SITE_CONTENT.nav.ctaHref}
            className="btn-crimson-flash inline-flex items-center rounded-md border px-4 py-1.5 text-sm font-semibold tracking-wide transition-colors duration-300"
            style={{
              borderColor: 'var(--act-accent)',
              backgroundColor: 'var(--act-accent)',
              color: actInfo.id === 3 ? '#0a0708' : '#ffffff',
              boxShadow: '0 0 18px var(--act-accent-glow)',
            }}
          >
            {SITE_CONTENT.nav.ctaLabel}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <AmbientAudioToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              menuOpen
                ? SITE_CONTENT.nav.menuCloseLabel
                : SITE_CONTENT.nav.menuOpenLabel
            }
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border text-[var(--act-text)]"
            style={{
              borderColor: 'var(--act-border)',
              backgroundColor: 'var(--act-surface)',
            }}
          >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {menuOpen ? (
              <path d="M6 6L18 18M6 18L18 6" />
            ) : (
              <path d="M4 7H20M4 12H20M4 17H20" />
            )}
          </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t px-5 py-4 md:hidden"
          style={{
            borderColor: 'var(--act-border)',
            backgroundColor: 'var(--act-surface)',
          }}
        >
          <ul className="flex flex-col gap-3">
            {SITE_CONTENT.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-2 text-base font-medium text-[var(--act-text)] transition-colors hover:bg-white/5"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={SITE_CONTENT.nav.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="btn-crimson-flash block w-full rounded-md px-4 py-2.5 text-center text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--act-accent)',
                  color: actInfo.id === 3 ? '#0a0708' : '#ffffff',
                }}
              >
                {SITE_CONTENT.nav.ctaLabel}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
