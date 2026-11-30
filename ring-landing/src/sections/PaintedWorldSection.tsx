import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

function PainterlyPlaceholder({ id }: { id: string }) {
  if (id === 'soles-y-lunas') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="pw-sky-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill="url(#pw-sky-1)" />
        <circle cx="130" cy="82" r="48" fill="#fbbf24" fillOpacity="0.9" />
        <circle cx="130" cy="82" r="62" fill="none" stroke="#fef08a" strokeOpacity="0.35" strokeWidth="6" strokeDasharray="12 8" />
        {/* Twisted black branches */}
        <path
          d="M275 220 Q268 145 250 110 Q232 76 190 50 M250 110 Q285 82 318 60 M266 150 Q218 134 185 142"
          fill="none"
          stroke="#0a0708"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="205" cy="70" r="6" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="295" cy="88" r="8" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'ciudades-torcidas') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="pw-sky-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill="url(#pw-sky-2)" />
        {/* Crooked black buildings */}
        <polygon points="20,220 35,90 78,84 85,220" fill="#090708" />
        <polygon points="88,220 104,55 152,65 145,220" fill="#050507" />
        <polygon points="158,220 175,98 228,88 218,220" fill="#090708" />
        <polygon points="235,220 245,45 304,58 292,220" fill="#050507" />
        {/* Yellow windows */}
        <rect x="48" y="112" width="10" height="14" fill="#fde047" />
        <rect x="118" y="88" width="12" height="16" fill="#fde047" />
        <rect x="116" y="118" width="12" height="16" fill="#facc15" />
        <rect x="262" y="82" width="12" height="18" fill="#fde047" />
        <rect x="188" y="122" width="11" height="15" fill="#facc15" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="pw-sky-3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="45%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#e11d2e" />
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#pw-sky-3)" />
      <path
        d="M-10 70 Q90 10 180 75 T370 65"
        fill="none"
        stroke="#fde047"
        strokeOpacity="0.45"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M-10 140 Q100 185 200 130 T370 145"
        fill="none"
        stroke="#0f172a"
        strokeOpacity="0.45"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M0 220 Q90 175 180 198 T360 182 V220 Z"
        fill="#082f49"
      />
    </svg>
  );
}

/**
 * Section 8: Un mundo pintado
 * Gallery of painterly placeholders opening the palette into intense Act II colors.
 */
export function PaintedWorldSection() {
  return (
    <Section
      id="mundo-pintado"
      act={2}
      ariaLabel={SITE_CONTENT.paintedWorld.title}
      className="border-t border-white/10"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[var(--act-secondary)] uppercase">
            {SITE_CONTENT.paintedWorld.eyebrow}
          </p>
          <h2 className="font-display-blade mt-3 text-4xl text-[var(--act-text)] sm:text-5xl">
            {SITE_CONTENT.paintedWorld.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--act-text-muted)] sm:text-lg">
            {SITE_CONTENT.paintedWorld.description}
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {SITE_CONTENT.paintedWorld.pieces.map((piece, index) => (
          <Reveal key={piece.id} delay={index * 0.1}>
            <figure className="group overflow-hidden rounded-2xl border border-white/15 bg-[var(--act-surface)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <PainterlyPlaceholder id={piece.id} />
                </div>
                <span className="absolute right-3 bottom-3 rounded bg-black/75 px-2.5 py-1 text-[10px] tracking-wider text-white/75 uppercase">
                  {piece.placeholderNote}
                </span>
              </div>
              <figcaption className="p-5">
                <h3 className="font-display-blade text-2xl tracking-wider text-white">
                  {piece.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--act-text-muted)]">
                  {piece.caption}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
