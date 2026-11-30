import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Custom pointer trail with a stretching crimson blade stroke.
 * Active only on fine-pointer devices and disabled when `prefers-reduced-motion` is set.
 */
export function StretchCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const trailRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  const pointer = useRef({ x: -100, y: -100, visible: false });
  const lagged = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine)');
    setEnabled(media.matches);

    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX;
      pointer.current.y = e.clientY;
      pointer.current.visible = true;
    };

    const onLeave = () => {
      pointer.current.visible = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let frameId = 0;

    const render = () => {
      const p = pointer.current;
      const l = lagged.current;

      l.x += (p.x - l.x) * 0.24;
      l.y += (p.y - l.y) * 0.24;

      const dx = p.x - l.x;
      const dy = p.y - l.y;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const stretch = Math.min(3.4, 1 + dist * 0.085);

      if (dotRef.current) {
        dotRef.current.style.opacity = p.visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${p.x - 4}px, ${p.y - 4}px, 0)`;
      }

      if (trailRef.current) {
        trailRef.current.style.opacity = p.visible ? '0.85' : '0';
        trailRef.current.style.transform = `translate3d(${l.x - 10}px, ${l.y - 1.5}px, 0) rotate(${angle}deg) scaleX(${stretch})`;
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <div
        ref={trailRef}
        className="fixed top-0 left-0 h-[3px] w-5 origin-left rounded-full bg-gradient-to-r from-[#e11d2e]/20 to-[#e11d2e] opacity-0 shadow-[0_0_10px_rgba(225,29,46,0.7)]"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-white opacity-0 ring-2 ring-[#e11d2e]"
      />
    </div>
  );
}
