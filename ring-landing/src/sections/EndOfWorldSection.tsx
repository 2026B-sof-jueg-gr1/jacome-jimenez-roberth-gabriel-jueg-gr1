import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

/**
 * Section 2: El fin del mundo
 * Cinematic scroll-triggered narrative blocks paired with an illustration
 * of protective domes under a pulsing red sun heartbeat.
 */
export function EndOfWorldSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="el-fin-del-mundo"
      act={1}
      ariaLabel={SITE_CONTENT.endOfWorld.title}
      className="border-t border-white/5"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Sticky visual of domes & pulsing red sun */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Reveal direction="left">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#e11d2e] uppercase">
              {SITE_CONTENT.endOfWorld.eyebrow}
            </p>
            <h2 className="font-display-blade mt-3 text-4xl text-[#f4f1f2] sm:text-5xl">
              {SITE_CONTENT.endOfWorld.title}
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#e11d2e]/25 bg-[#120a0d] p-6">
              {/* Pulsing red sun heartbeat (transforms & opacity only) */}
              <div className="relative mx-auto flex h-64 w-full items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#1f090e] via-[#12070a] to-[#0a0708]">
                <motion.div
                  aria-hidden="true"
                  className="absolute top-6 h-36 w-36 rounded-full bg-[#e11d2e]/30 blur-xl"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: [1, 1.18, 1.04, 1.22, 1],
                          opacity: [0.45, 0.85, 0.55, 0.9, 0.45],
                        }
                  }
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <motion.div
                  aria-hidden="true"
                  className="absolute top-11 h-24 w-24 rounded-full border border-[#ff6b78]/45 bg-gradient-to-b from-[#ff4d5a] to-[#990f1d]"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: [1, 1.06, 1.01, 1.08, 1],
                        }
                  }
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Protective domes silhouette */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 150"
                  className="relative z-10 h-32 w-full"
                  preserveAspectRatio="xMidYMax meet"
                >
                  {/* Horizon */}
                  <line
                    x1="0"
                    y1="138"
                    x2="400"
                    y2="138"
                    stroke="rgba(225,29,46,0.35)"
                    strokeWidth="1.5"
                  />
                  {/* Left smaller dome */}
                  <path
                    d="M36 138 A48 48 0 0 1 132 138 Z"
                    fill="#0d090b"
                    stroke="rgba(138,138,143,0.45)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M52 138 A32 32 0 0 1 116 138"
                    fill="none"
                    stroke="rgba(225,29,46,0.22)"
                    strokeWidth="1"
                  />
                  {/* Center main dome */}
                  <path
                    d="M135 138 A68 68 0 0 1 271 138 Z"
                    fill="#140d10"
                    stroke="rgba(244,241,242,0.45)"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M158 138 A45 45 0 0 1 248 138"
                    fill="none"
                    stroke="rgba(225,29,46,0.3)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Faint inner city lights */}
                  <rect x="184" y="114" width="6" height="24" fill="#2a1f24" />
                  <rect x="196" y="104" width="8" height="34" fill="#35242b" />
                  <rect x="210" y="118" width="6" height="20" fill="#2a1f24" />
                  <circle cx="200" cy="112" r="1.5" fill="#e11d2e" />
                  {/* Right faded/silent dome */}
                  <path
                    d="M286 138 A40 40 0 0 1 366 138 Z"
                    fill="#0a0708"
                    stroke="rgba(138,138,143,0.25)"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                </svg>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs tracking-widest text-[#8a8a8f] uppercase">
                <span>{SITE_CONTENT.endOfWorld.visualLabel}</span>
                <span className="inline-flex items-center gap-1.5 text-[#e11d2e]">
                  <span className="h-2 w-2 rounded-full bg-[#e11d2e]" />
                  CRÍTICO
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Cinematic scroll-triggered narrative blocks */}
        <div className="space-y-8 lg:col-span-7 lg:pt-8">
          {SITE_CONTENT.endOfWorld.blocks.map((block, index) => (
            <Reveal key={block.id} delay={index * 0.08} distance={28}>
              <article className="relative rounded-xl border border-white/10 bg-[#140d10]/80 p-6 backdrop-blur-sm sm:p-8">
                <span
                  aria-hidden="true"
                  className="font-display-blade absolute top-5 right-6 text-3xl text-[#e11d2e]/25"
                >
                  0{index + 1}
                </span>
                <p className="pr-8 text-base leading-relaxed text-[#e6e1e3] sm:text-lg">
                  {block.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
