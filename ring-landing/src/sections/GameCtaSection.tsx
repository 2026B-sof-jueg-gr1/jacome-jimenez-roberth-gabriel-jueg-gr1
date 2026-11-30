import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

export function GameCtaSection() {
  return (
    <Section
      id="jugar"
      ariaLabel={SITE_CONTENT.gameCta.title}
      className="border-y border-[#e11d2e]/25 bg-[#140b0e]"
    >
      <Reveal>
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display-blade text-[clamp(2.5rem,7vw,5rem)] leading-tight text-[#f4f1f2]">
            {SITE_CONTENT.gameCta.title}
          </h2>
          <a
            href={SITE_CONTENT.gameCta.href}
            className="btn-crimson-flash mt-8 inline-flex items-center justify-center rounded-md border border-[#e11d2e] bg-[#e11d2e] px-10 py-5 text-xl font-bold tracking-wide text-white shadow-[0_0_30px_rgba(225,29,46,0.5)] transition-transform duration-200 hover:-translate-y-1 sm:text-2xl"
          >
            {SITE_CONTENT.gameCta.buttonLabel}
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
