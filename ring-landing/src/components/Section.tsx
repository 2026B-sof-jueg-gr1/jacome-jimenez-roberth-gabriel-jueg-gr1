import { useEffect, useRef, type ReactNode } from 'react';
import { useAct } from './ActProvider';
import type { ActNumber } from '../content';

interface SectionProps {
  id: string;
  act?: ActNumber;
  ariaLabel?: string;
  className?: string;
  containerClassName?: string;
  fullBleed?: boolean;
  children: ReactNode;
}

/**
 * Semantic narrative section wrapper.
 * Automatically notifies `ActProvider` when it enters the center band of the viewport.
 */
export function Section({
  id,
  act,
  ariaLabel,
  className = '',
  containerClassName = '',
  fullBleed = false,
  children,
}: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setCurrentAct } = useAct();

  useEffect(() => {
    if (!act || !sectionRef.current) return;

    const element = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrentAct(act);
          }
        }
      },
      {
        root: null,
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0,
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [act, setCurrentAct]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-section-act={act}
      aria-label={ariaLabel}
      className={`relative scroll-mt-20 py-20 md:py-28 ${className}`}
    >
      {fullBleed ? (
        children
      ) : (
        <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${containerClassName}`}>
          {children}
        </div>
      )}
    </section>
  );
}
