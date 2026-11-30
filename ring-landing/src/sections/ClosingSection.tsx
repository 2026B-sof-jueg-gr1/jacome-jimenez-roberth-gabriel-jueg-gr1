import { useState, type FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SITE_CONTENT } from '../content';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Section 10: Cierre emocional + Lista de espera
 * Warm sunflower/watercolor Act III palette with spoiler-safe hopeful closing line
 * and a client-side simulated waitlist form.
 */
export function ClosingSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError(SITE_CONTENT.closing.invalidEmailError);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setError('');
    setSubmitted(false);
  };

  return (
    <Section
      id="cierre"
      act={3}
      ariaLabel={SITE_CONTENT.closing.eyebrow}
      className="relative overflow-hidden border-t border-white/10"
    >
      {/* Warm watercolor & sunflower aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(251, 191, 36, 0.22), transparent 50%), radial-gradient(circle at 80% 35%, rgba(232, 121, 249, 0.18), transparent 52%), radial-gradient(circle at 50% 90%, rgba(45, 212, 191, 0.2), transparent 55%)',
        }}
      />

      <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#fbbf24] uppercase">
          {SITE_CONTENT.closing.eyebrow}
        </p>

        <blockquote className="font-display-blade mt-5 text-4xl leading-tight text-[#fefce8] sm:text-6xl">
          “{SITE_CONTENT.closing.quote}”
        </blockquote>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--act-text-muted)] sm:text-lg">
          {SITE_CONTENT.closing.subtitle}
        </p>

        {/* Waitlist card */}
        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-[#fbbf24]/35 bg-[#1a1729]/90 p-6 text-left shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8">
          {submitted ? (
            <div role="status" aria-live="polite" className="text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2dd4bf]/20 text-lg text-[#2dd4bf]">
                ✓
              </span>
              <h3 className="font-display-blade mt-3 text-3xl tracking-wider text-[#fefce8]">
                {SITE_CONTENT.closing.successTitle}
              </h3>
              <p className="mt-2 text-sm text-[var(--act-text-muted)] sm:text-base">
                {SITE_CONTENT.closing.successMessage}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 text-xs font-semibold tracking-widest text-[#fbbf24] uppercase underline-offset-4 hover:underline"
              >
                {SITE_CONTENT.closing.resetLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-xs font-semibold tracking-widest text-[#fefce8] uppercase"
                >
                  {SITE_CONTENT.closing.emailLabel}
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="waitlist-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={SITE_CONTENT.closing.emailPlaceholder}
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'waitlist-error' : undefined}
                    className="w-full flex-1 rounded-md border border-white/20 bg-[#110f1d] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#fbbf24] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-crimson-flash shrink-0 cursor-pointer rounded-md border border-[#fbbf24] bg-[#fbbf24] px-6 py-3 text-sm font-bold tracking-wide text-[#0a0708] shadow-[0_0_24px_rgba(251,191,36,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {SITE_CONTENT.closing.submitLabel}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  id="waitlist-error"
                  role="alert"
                  className="text-xs font-medium text-[#fda4af]"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
