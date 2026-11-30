import { SITE_CONTENT } from '../content';
import { useAct } from './ActProvider';

/**
 * Lateral Act progress indicator for desktop viewports.
 * Highlights the current Act and lets visitors jump between Acts.
 */
export function ActIndicator() {
  const { currentAct } = useAct();

  return (
    <aside
      aria-label="Progreso por actos"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      {SITE_CONTENT.acts.map((act) => {
        const isActive = currentAct === act.id;
        return (
          <a
            key={act.id}
            href={act.anchor}
            aria-current={isActive ? 'step' : undefined}
            className="group flex items-center gap-3 py-1"
          >
            <span
              className={`text-xs font-medium tracking-widest uppercase transition-opacity duration-300 ${
                isActive
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-80 group-focus-visible:opacity-100'
              }`}
              style={{
                color: isActive ? 'var(--act-accent)' : 'var(--act-text-muted)',
              }}
            >
              {act.roman}. {act.title}
            </span>
            <span
              className="block rounded-full transition-transform duration-300"
              style={{
                width: isActive ? '10px' : '7px',
                height: isActive ? '24px' : '7px',
                backgroundColor: isActive
                  ? 'var(--act-accent)'
                  : 'var(--act-text-muted)',
                opacity: isActive ? 1 : 0.45,
                boxShadow: isActive ? '0 0 12px var(--act-accent-glow)' : 'none',
              }}
            />
          </a>
        );
      })}
    </aside>
  );
}
