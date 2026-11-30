import { motion, useReducedMotion } from 'framer-motion';

interface ParticleSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  isEmber: boolean;
}

const ASH_PARTICLES: ParticleSpec[] = [
  { id: 1, left: '6%', size: 3, duration: 11, delay: 0, driftX: 18, isEmber: false },
  { id: 2, left: '14%', size: 4, duration: 14, delay: 1.5, driftX: -22, isEmber: true },
  { id: 3, left: '22%', size: 2.5, duration: 9.5, delay: 0.8, driftX: 14, isEmber: false },
  { id: 4, left: '31%', size: 3.5, duration: 13, delay: 2.4, driftX: -16, isEmber: false },
  { id: 5, left: '42%', size: 4.5, duration: 12, delay: 0.4, driftX: 24, isEmber: true },
  { id: 6, left: '53%', size: 2.5, duration: 10.5, delay: 3.1, driftX: -12, isEmber: false },
  { id: 7, left: '64%', size: 3.5, duration: 15, delay: 1.2, driftX: 20, isEmber: false },
  { id: 8, left: '72%', size: 4, duration: 11.5, delay: 2.8, driftX: -18, isEmber: true },
  { id: 9, left: '81%', size: 3, duration: 13.5, delay: 0.6, driftX: 15, isEmber: false },
  { id: 10, left: '89%', size: 4.5, duration: 10, delay: 1.9, driftX: -20, isEmber: true },
  { id: 11, left: '95%', size: 2.5, duration: 12.5, delay: 3.6, driftX: 10, isEmber: false },
  { id: 12, left: '47%', size: 3, duration: 16, delay: 4.2, driftX: -14, isEmber: false },
];

/**
 * Floating ash and crimson ember particles for Act I.
 * Animates only `transform` and `opacity` and disables motion when reduced motion is preferred.
 */
export function AshParticles() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {ASH_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.isEmber ? '#e11d2e' : '#8a8a8f',
            boxShadow: p.isEmber ? '0 0 8px rgba(225, 29, 46, 0.7)' : 'none',
          }}
          initial={{ y: 20, x: 0, opacity: 0 }}
          animate={{
            y: [20, -480],
            x: [0, p.driftX, -p.driftX * 0.5],
            opacity: [0, 0.75, 0.45, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
