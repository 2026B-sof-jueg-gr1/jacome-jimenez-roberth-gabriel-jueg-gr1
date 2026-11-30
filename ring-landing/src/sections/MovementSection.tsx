import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { StretchDemo } from '../components/StretchDemo';
import { SITE_CONTENT } from '../content';

/**
 * Section 6: Movimiento — "Estirarse es sobrevivir"
 * Act II opening section featuring the interactive elastic-arm swing demo.
 */
export function MovementSection() {
  return (
    <Section
      id="movimiento"
      act={2}
      ariaLabel={SITE_CONTENT.movement.title}
      className="border-t border-white/10"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[var(--act-accent)] uppercase">
            {SITE_CONTENT.movement.eyebrow}
          </p>
          <h2 className="font-display-blade mt-3 text-4xl text-[var(--act-text)] sm:text-5xl">
            {SITE_CONTENT.movement.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--act-text-muted)] sm:text-lg">
            {SITE_CONTENT.movement.description}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="mt-10">
        <StretchDemo />
      </Reveal>
    </Section>
  );
}
