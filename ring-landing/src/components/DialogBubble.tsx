import type { ReactNode } from 'react';

type TailPosition = 'bottom-left' | 'bottom-right' | 'left' | 'right' | 'none';
type BubbleVariant = 'dark' | 'crimson';

interface DialogBubbleProps {
  children: ReactNode;
  tail?: TailPosition;
  variant?: BubbleVariant;
  className?: string;
}

const TAIL_CLASSES: Record<Exclude<TailPosition, 'none'>, string> = {
  'bottom-left': '-bottom-3 left-6 rotate-12',
  'bottom-right': '-bottom-3 right-6 -rotate-12 scale-x-[-1]',
  left: 'top-1/2 -left-3 -translate-y-1/2 rotate-90',
  right: 'top-1/2 -right-3 -translate-y-1/2 -rotate-90',
};

/**
 * Handwritten comic speech bubble reserved exclusively for Ring's dialogue,
 * inspired by `public/assets/characters/ring-concept.jpg`.
 */
export function DialogBubble({
  children,
  tail = 'bottom-left',
  variant = 'dark',
  className = '',
}: DialogBubbleProps) {
  const isCrimson = variant === 'crimson';

  return (
    <div
      className={`font-ring-hand relative inline-block rounded-2xl border px-5 py-3 text-xl leading-snug tracking-wide sm:text-2xl ${
        isCrimson
          ? 'border-[#e11d2e]/70 bg-[#1a090c]/95 text-[#f8f5f6] shadow-[0_0_28px_rgba(225,29,46,0.28)]'
          : 'border-white/25 bg-[#0e0a0b]/95 text-white shadow-[0_10px_30px_rgba(0,0,0,0.55)]'
      } ${className}`}
    >
      <span className="relative z-10 block">{children}</span>

      {tail !== 'none' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 20"
          className={`pointer-events-none absolute h-4 w-5 ${TAIL_CLASSES[tail]}`}
        >
          <path
            d="M2 0 C4 9, 10 15, 22 18 C13 13, 11 7, 13 0 Z"
            fill={isCrimson ? '#1a090c' : '#0e0a0b'}
            stroke={isCrimson ? 'rgba(225,29,46,0.7)' : 'rgba(255,255,255,0.25)'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
