import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';
import { asset } from '../lib/asset';

/**
 * Section 3: Conoce a Ring
 * Character sheet layout inspired by `ring-concept.jpg` with handwritten traits,
 * followed by a 3-panel animated comic sequence.
 */
export function MeetRingSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="conoce-a-ring"
      act={1}
      ariaLabel={SITE_CONTENT.meetRing.title}
      className="border-t border-white/5"
    >
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.22em] text-[#e11d2e] uppercase">
          {SITE_CONTENT.meetRing.eyebrow}
        </p>
        <h2 className="font-display-blade mt-3 text-4xl text-[#f4f1f2] sm:text-5xl">
          {SITE_CONTENT.meetRing.title}
        </h2>
      </Reveal>

      {/* Character Sheet */}
      <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#e11d2e]/25 bg-[#120b0d] p-6 sm:p-10 lg:grid-cols-12">
        {/* Left/Center: Cropped full-body Ring silhouette from concept art */}
        <Reveal direction="left" className="lg:col-span-6">
          <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-xl border border-white/10 bg-[#0a0708]">
            <img
              src={asset("/assets/characters/ring-concept.jpg")}
              alt={SITE_CONTENT.meetRing.imageAlt}
              loading="lazy"
              className="h-full w-full scale-150 object-cover object-[76%_43%] contrast-120"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,7,8,0.2) 0%, transparent 35%, rgba(10,7,8,0.85) 100%)',
              }}
            />
            <span className="absolute bottom-3 left-3 rounded bg-[#0a0708]/85 px-2.5 py-1 text-[11px] font-medium tracking-widest text-[#8a8a8f] uppercase">
              {SITE_CONTENT.meetRing.cardTag}
            </span>
          </div>
        </Reveal>

        {/* Right: Handwritten traits + summary */}
        <Reveal direction="right" delay={0.1} className="lg:col-span-6">
          <div className="space-y-6">
            <ul className="space-y-4">
              {SITE_CONTENT.meetRing.traits.map((trait, index) => (
                <motion.li
                  key={trait}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-ring-hand flex items-center gap-3 text-3xl text-[#f4f1f2] sm:text-4xl"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#e11d2e]/50 bg-[#e11d2e]/15 text-xl text-[#e11d2e]"
                  >
                    ✓
                  </span>
                  <span>{trait}</span>
                </motion.li>
              ))}
            </ul>

            <div className="h-px w-full bg-gradient-to-r from-[#e11d2e]/50 via-white/10 to-transparent" />

            <p className="font-ring-hand text-2xl leading-relaxed text-[#d4cfd3] sm:text-3xl">
              {SITE_CONTENT.meetRing.summary}
            </p>
          </div>
        </Reveal>
      </div>

      {/* 3-panel animated comic sequence */}
      <div className="mt-12">
        <Reveal>
          <h3 className="text-xs font-semibold tracking-[0.22em] text-[#8a8a8f] uppercase">
            {SITE_CONTENT.meetRing.sequenceTitle}
          </h3>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SITE_CONTENT.meetRing.panels.map((panel, index) => (
            <Reveal key={panel.step} delay={index * 0.12} distance={24}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#140d10] p-5 transition-colors duration-300 hover:border-[#e11d2e]/50">
                <div>
                  <div className="mb-4 flex items-center justify-between text-xs tracking-widest text-[#8a8a8f] uppercase">
                    <span>Viñeta {panel.step}</span>
                    <span className="text-[#e11d2e]">{panel.tag}</span>
                  </div>

                  {/* Stylized SVG panel */}
                  <div className="relative mb-5 flex h-40 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-[#0a0708]">
                    {index === 0 && (
                      <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
                        {/* Stretch attack */}
                        <circle cx="44" cy="60" r="14" fill="#000" stroke="#e11d2e" strokeWidth="1.5" />
                        <path d="M38 56L44 59L40 61Z" fill="#fff" />
                        <path d="M46 59L52 56L50 61Z" fill="#fff" />
                        <motion.path
                          d="M56 60 L218 48 L195 66 Z"
                          fill="#12090b"
                          stroke="#e11d2e"
                          strokeWidth="2"
                          initial={prefersReducedMotion ? false : { scaleX: 0.4, opacity: 0.5 }}
                          whileInView={{ scaleX: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: '56px 60px' }}
                        />
                        <circle cx="212" cy="52" r="12" fill="rgba(225,29,46,0.25)" />
                      </svg>
                    )}

                    {index === 1 && (
                      <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
                        {/* Monster falls */}
                        <motion.path
                          d="M40 96 Q120 82 205 98 L190 112 L55 112 Z"
                          fill="#1f1417"
                          stroke="#8a8a8f"
                          strokeWidth="1.2"
                          initial={prefersReducedMotion ? false : { y: -14, opacity: 0.2 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.15 }}
                        />
                        {/* Crimson slash */}
                        <motion.path
                          d="M65 24 L185 88"
                          stroke="#e11d2e"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.45, delay: 0.1 }}
                        />
                        <circle cx="125" cy="56" r="18" fill="rgba(225,29,46,0.18)" />
                      </svg>
                    )}

                    {index === 2 && (
                      <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
                        {/* Distant ruins */}
                        <path
                          d="M120 120 V82 H136 V94 H152 V70 H168 V96 H186 V78 H202 V120 Z"
                          fill="#1c1114"
                        />
                        {/* Ring sitting in calm */}
                        <circle cx="66" cy="72" r="11" fill="#000" stroke="#e11d2e" strokeWidth="1.2" />
                        <path d="M58 84 L48 112 H78 L72 84 Z" fill="#000" stroke="#e11d2e" strokeWidth="1" />
                        {/* Little handwritten heart */}
                        <motion.path
                          d="M84 56 C84 51, 91 50, 92 55 C93 50, 100 51, 100 56 C100 62, 92 67, 92 67 C92 67, 84 62, 84 56 Z"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.75"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }
                          }
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          style={{ transformOrigin: '92px 58px' }}
                        />
                      </svg>
                    )}
                  </div>
                </div>

                <p className="font-ring-hand text-2xl leading-snug text-[#f4f1f2]">
                  {panel.caption}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
