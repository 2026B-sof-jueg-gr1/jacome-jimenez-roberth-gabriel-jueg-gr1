import type { ReactNode } from 'react';
import { SITE_CONTENT } from '../content';
import { ActIndicator } from './ActIndicator';
import { Navbar } from './Navbar';
import { StretchCursor } from './StretchCursor';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Main page shell: skip-to-content link, fixed Navbar, lateral ActIndicator,
 * custom stretch cursor, main narrative region, and footer.
 */
export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen bg-[var(--act-bg)] text-[var(--act-text)] transition-colors duration-700">
      <StretchCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[var(--act-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {SITE_CONTENT.brand.skipToContent}
      </a>

      <Navbar />
      <ActIndicator />

      <main id="main-content" className="pt-16">
        {children}
      </main>

      <footer
        className="border-t py-8 text-sm"
        style={{
          borderColor: 'var(--act-border)',
          color: 'var(--act-text-muted)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <p>{SITE_CONTENT.footer.note}</p>

          <ul className="flex items-center gap-5">
            {SITE_CONTENT.footer.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="text-xs font-medium tracking-wider uppercase transition-colors hover:text-[var(--act-accent)]"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#hero"
            className="font-medium text-[var(--act-text)] transition-colors hover:text-[var(--act-accent)]"
          >
            {SITE_CONTENT.footer.backToTop} ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
