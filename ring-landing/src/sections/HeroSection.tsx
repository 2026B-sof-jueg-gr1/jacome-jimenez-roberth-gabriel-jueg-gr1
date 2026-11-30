import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AshParticles } from '../components/AshParticles';
import { DialogBubble } from '../components/DialogBubble';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';
import { asset } from '../lib/asset';

/**
 * Section 1: Hero
 * Full-screen dark composition with parallax ruins, masked Ring concept art,
 * crimson-edged title, handwritten dialog bubble, dual CTAs, and floating ash.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const ruinsY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const silhouetteY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.8], [0.85, 0.25]);

  return (
    <Section
      id="hero"
      act={1}
      fullBleed
      ariaLabel={SITE_CONTENT.hero.title}
      className="!py-0 min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-[#0a0708]"
    >
      <div
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden py-16 md:py-20"
      >
        {/* Atmospheric crimson radial haze */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: prefersReducedMotion ? 0.75 : glowOpacity,
            background:
              'radial-gradient(circle at 72% 45%, rgba(225, 29, 46, 0.24) 0%, rgba(10, 7, 8, 0.85) 55%, #0a0708 100%)',
          }}
        />

        {/* Parallax industrial ruins silhouette */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: ruinsY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] opacity-45"
        >
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 420V290L45 290V210L85 210V270L130 270V160L170 160V250L235 250V310L290 310V185L330 185V130L355 130V265L415 265V320L490 320V220L535 220V285L610 285V340L710 340V245L760 245V155L795 155V280L865 280V315L940 315V195L995 195V275L1080 275V140L1125 140V255L1190 255V305L1275 305V175L1325 175V280L1390 280V225L1440 225V420Z"
              fill="#140b0e"
            />
            <path
              d="M0 420V340L95 340V295L160 295V350L260 350V315L340 315V365L480 365V305L570 305V355L740 355V295L820 295V360L975 360V310L1060 310V365L1215 365V300L1310 300V355L1440 355V420Z"
              fill="#0d080a"
            />
          </svg>
        </motion.div>

        {/* Floating ash & embers */}
        <AshParticles />

        {/* Main content grid */}
        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left: Title, tagline, bubble, CTAs */}
          <div className="lg:col-span-7">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e11d2e]/35 bg-[#140d10]/90 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#e11d2e] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#e11d2e]" />
              {SITE_CONTENT.hero.actLabel}
            </motion.span>

            {/* Huge RING title with crimson blade edge */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative inline-block"
            >
              <span
                aria-hidden="true"
                className="font-display-blade pointer-events-none absolute top-1 left-1.5 text-[clamp(5.5rem,17vw,11.5rem)] leading-[0.84] text-[#e11d2e]/80 select-none"
              >
                {SITE_CONTENT.hero.title}
              </span>
              <h1 className="font-display-blade relative text-[clamp(5.5rem,17vw,11.5rem)] leading-[0.84] text-[#f4f1f2]">
                {SITE_CONTENT.hero.title}
              </h1>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-lg font-medium text-[#d4cfd3] sm:text-xl md:text-2xl"
            >
              {SITE_CONTENT.hero.tagline}
            </motion.p>

            {/* Ring's handwritten dialog bubble */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <DialogBubble variant="crimson" tail="bottom-left">
                {SITE_CONTENT.hero.bubble}
              </DialogBubble>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={SITE_CONTENT.hero.primaryHref}
                className="btn-crimson-flash inline-flex items-center gap-2.5 rounded-md border border-[#e11d2e] bg-[#e11d2e] px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_0_26px_rgba(225,29,46,0.42)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-base"
              >
                {SITE_CONTENT.hero.primaryCta}
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={SITE_CONTENT.hero.secondaryHref}
                className="btn-crimson-flash inline-flex items-center rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold tracking-wide text-[#f4f1f2] transition-colors duration-200 hover:border-[#e11d2e]/60 hover:bg-[#e11d2e]/10 sm:text-base"
              >
                {SITE_CONTENT.hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          {/* Right: Giant Ring silhouette / masked concept art composition */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: silhouetteY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#e11d2e]/30 bg-[#120a0c] shadow-[0_0_60px_rgba(225,29,46,0.22)]">
              <img
                src={asset("/assets/characters/ring-concept.jpg")}
                alt={SITE_CONTENT.hero.imageAlt}
                className="h-full w-full object-cover object-[24%_18%] contrast-115 saturate-110"
              />
              {/* Dark vignette + crimson rim gradient mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,7,8,0.18) 0%, rgba(10,7,8,0.1) 50%, rgba(10,7,8,0.92) 100%), radial-gradient(circle at 42% 35%, transparent 35%, rgba(10,7,8,0.75) 100%)',
                }}
              />
              {/* Blade accent corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#e11d2e] to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 hidden justify-center md:flex">
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#8a8a8f] uppercase">
            {SITE_CONTENT.hero.scrollHint}
          </span>
        </div>
      </div>
    </Section>
  );
}
