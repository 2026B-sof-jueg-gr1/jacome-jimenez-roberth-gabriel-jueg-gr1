import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

/**
 * Section 9: Futuro (hoja de ruta)
 * Short "Próximamente" roadmap with LAN multiplayer and horse traversal cards.
 */
export function FutureSection() {
  return (
    <Section
      id="futuro"
      act={3}
      ariaLabel={SITE_CONTENT.future.title}
      className="border-t border-white/10"
    >
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.22em] text-[var(--act-secondary)] uppercase">
          {SITE_CONTENT.future.eyebrow}
        </p>
        <h2 className="font-display-blade mt-3 text-4xl text-[var(--act-text)] sm:text-5xl">
          {SITE_CONTENT.future.title}
        </h2>
        <p className="mt-3 max-w-xl text-base text-[var(--act-text-muted)] sm:text-lg">
          {SITE_CONTENT.future.description}
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SITE_CONTENT.future.items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--act-border)] bg-[var(--act-surface)]/85 p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/45 bg-[#2dd4bf]/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-[#2dd4bf] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />
                  {SITE_CONTENT.future.statusLabel}
                </span>

                <h3 className="font-display-blade mt-4 text-3xl tracking-wider text-[var(--act-text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--act-text-muted)] sm:text-base">
                  {item.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
