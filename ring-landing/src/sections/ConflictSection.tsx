import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

/**
 * Section 4: El conflicto
 * Two-column split highlighting Ring's rejection by humanity, his objective,
 * and a spoiler-safe mystery teaser about his past.
 */
export function ConflictSection() {
  return (
    <Section
      id="el-conflicto"
      act={1}
      ariaLabel={SITE_CONTENT.conflict.title}
      className="border-t border-white/5"
    >
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.22em] text-[#e11d2e] uppercase">
          {SITE_CONTENT.conflict.eyebrow}
        </p>
        <h2 className="font-display-blade mt-3 text-4xl text-[#f4f1f2] sm:text-5xl">
          {SITE_CONTENT.conflict.title}
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left column: Central conflict + Objective */}
        <Reveal direction="left" className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#140d10]/85 p-7 sm:p-9">
          <p className="text-xl leading-relaxed font-medium text-[#f4f1f2] sm:text-2xl">
            {SITE_CONTENT.conflict.statement}
          </p>

          <div className="mt-8 border-t border-[#e11d2e]/25 pt-6">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#e11d2e] uppercase">
              {SITE_CONTENT.conflict.objectiveLabel}
            </span>
            <p className="mt-2 text-base leading-relaxed text-[#b0acb1] sm:text-lg">
              {SITE_CONTENT.conflict.objective}
            </p>
          </div>
        </Reveal>

        {/* Right column: Mystery teaser (no spoilers) */}
        <Reveal
          direction="right"
          delay={0.12}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e11d2e]/35 bg-gradient-to-br from-[#1a0a0f] via-[#12090c] to-[#0a0708] p-7 sm:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#e11d2e]/15 blur-2xl"
          />

          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#e11d2e] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e11d2e]" />
              {SITE_CONTENT.conflict.teaserLabel}
            </span>
            <p className="mt-5 text-lg leading-relaxed text-[#e6e1e3] sm:text-xl">
              {SITE_CONTENT.conflict.teaser}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs tracking-[0.24em] text-[#8a8a8f] uppercase">
            <span className="h-px flex-1 bg-white/15" />
            <span>[ • • • ]</span>
            <span className="h-px flex-1 bg-white/15" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
