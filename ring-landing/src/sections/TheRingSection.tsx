import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

/**
 * Section 5: El ring
 * Defines "el ring" as both the hero's name and the exterior combat zone,
 * and introduces the mysterious "Vacío M" with an erased-to-black glitch visual.
 */
export function TheRingSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="el-ring"
      act={1}
      ariaLabel={SITE_CONTENT.theRing.title}
      className="border-t border-white/5"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Definition of "El ring" */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#e11d2e] uppercase">
              {SITE_CONTENT.theRing.eyebrow}
            </p>
            <h2 className="font-display-blade mt-3 text-4xl text-[#f4f1f2] sm:text-5xl">
              {SITE_CONTENT.theRing.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#d4cfd3] sm:text-xl">
              {SITE_CONTENT.theRing.definition}
            </p>
          </Reveal>
        </div>

        {/* Right: Vacío M — erased to absolute black with subtle glitch */}
        <div className="lg:col-span-6">
          <Reveal delay={0.14}>
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0a0708] p-6 sm:p-8">
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.2em] text-[#8a8a8f] uppercase">
                <span>{SITE_CONTENT.theRing.voidLabel}</span>
                <span className="text-[#e11d2e]">{SITE_CONTENT.theRing.voidStatus}</span>
              </div>

              {/* Erased-to-black void area */}
              <div className="relative mt-5 flex h-56 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
                {/* Subtle map grid that gets erased near center */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(138,138,143,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(138,138,143,0.35) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />

                {/* Absolute black erasure mask */}
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0.6 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute h-44 w-44 rounded-full bg-black shadow-[0_0_50px_28px_#000000]"
                />

                {/* Subtle glitch slice layers (only transform & opacity) */}
                <div
                  aria-hidden="true"
                  className="void-glitch-layer pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-3 bg-[#e11d2e]/70"
                />
                <div
                  aria-hidden="true"
                  className="void-glitch-layer pointer-events-none absolute inset-x-16 top-1/2 h-0.5 translate-y-4 bg-white/40"
                />

                <div className="relative z-10 text-center">
                  <span className="font-display-blade block text-4xl tracking-[0.18em] text-[#f4f1f2]">
                    {SITE_CONTENT.theRing.voidTitle}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#b0acb1]">
                {SITE_CONTENT.theRing.voidDescription}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
