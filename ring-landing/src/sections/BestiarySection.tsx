import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ThreatBadge } from '../components/ThreatBadge';
import { SITE_CONTENT } from '../content';

function EnemySilhouette({ id, accent, secondary }: { id: string; accent: string; secondary?: string }) {
  switch (id) {
    case 'el-heladero':
      return (
        <svg viewBox="0 0 200 180" className="h-full w-full" aria-hidden="true">
          {/* Towering angular frost silhouette */}
          <polygon points="100,18 142,58 128,162 72,162 58,58" fill="#070b14" stroke={accent} strokeWidth="2" />
          <polygon points="100,26 116,52 100,72 84,52" fill={accent} fillOpacity="0.22" />
          <circle cx="92" cy="54" r="3" fill="#ffffff" />
          <circle cx="108" cy="54" r="3" fill="#ffffff" />
          <path d="M40 120 L70 90 M160 120 L130 90" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'the-clown':
      return (
        <svg viewBox="0 0 200 180" className="h-full w-full" aria-hidden="true">
          {/* Fragmented cubist jester silhouette */}
          <polygon points="65,42 100,14 135,42 118,74 82,74" fill="#0d0714" stroke={accent} strokeWidth="2" />
          <polygon points="50,76 150,76 130,162 70,162" fill="#0a0610" stroke={secondary ?? accent} strokeWidth="1.75" />
          <path d="M84 44 L96 48 L88 54 Z" fill={secondary ?? accent} />
          <path d="M116 44 L104 48 L112 54 Z" fill={secondary ?? accent} />
          <path d="M82 60 Q100 72 118 60" fill="none" stroke="#e11d2e" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'abracitos':
      return (
        <svg viewBox="0 0 200 180" className="h-full w-full" aria-hidden="true">
          {/* Multi-armed unsettling silhouette */}
          {[
            'M100 88 Q45 55 24 85',
            'M100 88 Q40 88 18 118',
            'M100 88 Q50 122 30 148',
            'M100 88 Q155 55 176 85',
            'M100 88 Q160 88 182 118',
            'M100 88 Q150 122 170 148',
          ].map((d, i) => (
            <path key={i} d={d} fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.7" />
          ))}
          <ellipse cx="100" cy="96" rx="26" ry="52" fill="#09070b" stroke={accent} strokeWidth="2" />
          <circle cx="92" cy="64" r="3" fill="#ffffff" />
          <circle cx="108" cy="64" r="3" fill="#ffffff" />
          <circle cx="100" cy="76" r="2.5" fill={accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 180" className="h-full w-full" aria-hidden="true">
          {/* Asymmetric grotesque titan silhouette */}
          <path
            d="M64 162 L52 72 Q65 24 108 30 Q148 36 144 88 L134 162 Z"
            fill="#0b0608"
            stroke={accent}
            strokeWidth="2"
          />
          <circle cx="84" cy="62" r="7" fill="#ffffff" />
          <circle cx="116" cy="74" r="4" fill="#ffffff" />
          <path d="M74 98 L90 92 L106 104 L122 94" fill="none" stroke={accent} strokeWidth="2.5" />
        </svg>
      );
  }
}

/**
 * Section 7: Bestiario
 * Threat tier overview + horizontal/grid cards with dramatic hover and
 * dark unsettling silhouette placeholders ready for final art.
 */
export function BestiarySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="bestiario"
      act={2}
      ariaLabel={SITE_CONTENT.bestiary.title}
      className="border-t border-white/10"
    >
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.22em] text-[var(--act-accent)] uppercase">
          {SITE_CONTENT.bestiary.eyebrow}
        </p>
        <h2 className="font-display-blade mt-3 text-4xl text-[var(--act-text)] sm:text-5xl">
          {SITE_CONTENT.bestiary.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--act-text-muted)] sm:text-lg">
          {SITE_CONTENT.bestiary.subtitle}
        </p>
      </Reveal>

      {/* Threat tiers legend */}
      <Reveal delay={0.1} className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {SITE_CONTENT.bestiary.tiers.map((tier) => (
          <div
            key={tier.level}
            className="rounded-xl border border-white/10 bg-[var(--act-surface)]/80 p-4"
          >
            <ThreatBadge level={tier.level} />
            <p className="mt-3 text-sm text-[var(--act-text-muted)]">
              {tier.description}
            </p>
          </div>
        ))}
      </Reveal>

      {/* Enemy cards (horizontal scroll on mobile, 4-col grid on desktop) */}
      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
        {SITE_CONTENT.bestiary.entries.map((entry, index) => (
          <Reveal
            key={entry.id}
            delay={index * 0.08}
            className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-auto"
          >
            <motion.article
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#0b1329] p-5"
              style={{
                borderColor: `${entry.accent}44`,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <ThreatBadge level={entry.tier} />
                </div>

                {/* Silhouette placeholder */}
                <div
                  className="relative mt-4 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#060914]"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 40%, ${entry.accent}22, transparent 70%)`,
                  }}
                >
                  <EnemySilhouette
                    id={entry.id}
                    accent={entry.accent}
                    secondary={'secondaryAccent' in entry ? entry.secondaryAccent : undefined}
                  />
                  <span className="absolute right-2 bottom-2 rounded bg-black/75 px-2 py-0.5 text-[10px] tracking-wider text-white/55 uppercase">
                    {entry.placeholderNote}
                  </span>
                </div>

                <h3 className="font-display-blade mt-5 text-3xl tracking-wider text-white">
                  {entry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--act-text-muted)]">
                  {entry.description}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 h-0.5 w-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, ${entry.accent}, transparent)`,
                }}
              />
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
