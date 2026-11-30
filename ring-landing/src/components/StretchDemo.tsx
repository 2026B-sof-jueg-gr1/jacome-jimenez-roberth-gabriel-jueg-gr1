import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SITE_CONTENT } from '../content';

interface Point {
  x: number;
  y: number;
}

const ANCHORS: { id: string; label: string; x: number; y: number }[] = [
  { id: 'a1', label: 'Torre Oeste', x: 115, y: 78 },
  { id: 'a2', label: 'Viga Central', x: 265, y: 58 },
  { id: 'a3', label: 'Arco Este', x: 425, y: 72 },
  { id: 'a4', label: 'Aguja Sur', x: 545, y: 110 },
];

/**
 * Interactive SVG demo where Ring stretches his blade-like arms toward the
 * pointer/touch target and swings between ruined structures with spring physics.
 */
export function StretchDemo() {
  const prefersReducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [target, setTarget] = useState<Point>({ x: 425, y: 72 });
  const [bodyPos, setBodyPos] = useState<Point>({ x: 290, y: 235 });
  const [activeAnchor, setActiveAnchor] = useState<string>('a3');

  const targetRef = useRef<Point>(target);
  const bodyRef = useRef<Point>(bodyPos);
  const velocityRef = useRef<Point>({ x: 0, y: 0 });

  useEffect(() => {
    targetRef.current = target;
  }, [target]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setBodyPos({
        x: 240 + (target.x - 320) * 0.25,
        y: 225 + (target.y - 140) * 0.18,
      });
      return;
    }

    let frameId = 0;
    const stiffness = 0.065;
    const damping = 0.84;

    const tick = () => {
      const t = targetRef.current;
      const b = bodyRef.current;
      const v = velocityRef.current;

      // Desired swing resting point hangs below and slightly toward target
      const desiredX = Math.max(90, Math.min(550, t.x * 0.65 + 110));
      const desiredY = Math.max(155, Math.min(280, t.y + 135));

      const fx = (desiredX - b.x) * stiffness;
      const fy = (desiredY - b.y) * stiffness;

      v.x = (v.x + fx) * damping;
      v.y = (v.y + fy) * damping;

      const nextX = b.x + v.x;
      const nextY = b.y + v.y;

      bodyRef.current = { x: nextX, y: nextY };
      setBodyPos({ x: nextX, y: nextY });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion, target.x, target.y]);

  const updateTargetFromClient = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = ((clientX - rect.left) / rect.width) * 640;
    const y = ((clientY - rect.top) / rect.height) * 360;
    setTarget({
      x: Math.max(30, Math.min(610, x)),
      y: Math.max(25, Math.min(315, y)),
    });
    setActiveAnchor('');
  };

  const handleAnchorSelect = (anchor: (typeof ANCHORS)[number]) => {
    setTarget({ x: anchor.x, y: anchor.y });
    setActiveAnchor(anchor.id);
  };

  // Elastic curve control point for primary arm
  const midX = (bodyPos.x + target.x) / 2;
  const sagY = Math.max(bodyPos.y, target.y) + 28;

  // Secondary trailing arm
  const offArmX = bodyPos.x - (target.x - bodyPos.x) * 0.28 - 42;
  const offArmY = Math.min(320, bodyPos.y + 48);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--act-border)] bg-[#071026] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox="0 0 640 360"
          role="img"
          aria-label={SITE_CONTENT.movement.interactiveHint}
          onPointerMove={(e) => updateTargetFromClient(e.clientX, e.clientY)}
          onPointerDown={(e) => updateTargetFromClient(e.clientX, e.clientY)}
          className="block h-[260px] w-full cursor-crosshair touch-none select-none sm:h-[340px]"
        >
          <defs>
            <radialGradient id="act2-sky" cx="75%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#1e3a8a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#071026" stopOpacity="1" />
            </radialGradient>
            <linearGradient id="crimson-blade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0a0708" />
              <stop offset="65%" stopColor="#881322" />
              <stop offset="100%" stopColor="#e11d2e" />
            </linearGradient>
          </defs>

          <rect width="640" height="360" fill="url(#act2-sky)" />

          {/* Painterly swirl arcs */}
          <path
            d="M-20 120 Q180 40 360 110 T680 90"
            fill="none"
            stroke="rgba(234, 179, 8, 0.16)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M-20 220 Q220 160 440 230 T680 185"
            fill="none"
            stroke="rgba(249, 115, 22, 0.14)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Ruined structures */}
          <path
            d="M0 360 V270 L65 270 V140 L125 140 V285 L220 285 V310 L390 310 V245 L465 245 V300 L560 300 V175 L640 175 V360 Z"
            fill="#060914"
          />

          {/* Anchor structures */}
          {ANCHORS.map((anchor) => {
            const isSelected = activeAnchor === anchor.id;
            return (
              <g key={anchor.id}>
                <line
                  x1={anchor.x}
                  y1={0}
                  x2={anchor.x}
                  y2={anchor.y}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="4"
                />
                <circle
                  cx={anchor.x}
                  cy={anchor.y}
                  r={isSelected ? 11 : 8}
                  fill={isSelected ? '#e11d2e' : '#0f172a'}
                  stroke={isSelected ? '#ffffff' : '#f97316'}
                  strokeWidth="2"
                />
              </g>
            );
          })}

          {/* Elastic trailing arm */}
          <path
            d={`M ${bodyPos.x} ${bodyPos.y - 4} Q ${bodyPos.x - 24} ${bodyPos.y + 22} ${offArmX} ${offArmY}`}
            fill="none"
            stroke="url(#crimson-blade)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Primary elastic stretching arm */}
          <path
            d={`M ${bodyPos.x} ${bodyPos.y - 6} Q ${midX} ${sagY} ${target.x} ${target.y}`}
            fill="none"
            stroke="#e11d2e"
            strokeWidth="9"
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
          <path
            d={`M ${bodyPos.x} ${bodyPos.y - 6} Q ${midX} ${sagY} ${target.x} ${target.y}`}
            fill="none"
            stroke="url(#crimson-blade)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Target grapple tip */}
          <circle
            cx={target.x}
            cy={target.y}
            r="6"
            fill="#e11d2e"
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          {/* Ring's body & legs */}
          <path
            d={`M ${bodyPos.x - 4} ${bodyPos.y + 6} L ${bodyPos.x - 16} ${bodyPos.y + 42} L ${bodyPos.x - 4} ${bodyPos.y + 38} Z`}
            fill="#0a0708"
            stroke="#e11d2e"
            strokeWidth="1.5"
          />
          <path
            d={`M ${bodyPos.x + 4} ${bodyPos.y + 6} L ${bodyPos.x + 18} ${bodyPos.y + 42} L ${bodyPos.x + 5} ${bodyPos.y + 38} Z`}
            fill="#0a0708"
            stroke="#e11d2e"
            strokeWidth="1.5"
          />
          <line
            x1={bodyPos.x}
            y1={bodyPos.y - 10}
            x2={bodyPos.x}
            y2={bodyPos.y + 10}
            stroke="#0a0708"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Ring's head & defiant eyes */}
          <circle
            cx={bodyPos.x}
            cy={bodyPos.y - 22}
            r="14"
            fill="#0a0708"
            stroke="#e11d2e"
            strokeWidth="1.75"
          />
          <path
            d={`M ${bodyPos.x - 9} ${bodyPos.y - 25} L ${bodyPos.x - 2} ${bodyPos.y - 22} L ${bodyPos.x - 7} ${bodyPos.y - 20} Z`}
            fill="#ffffff"
          />
          <path
            d={`M ${bodyPos.x + 9} ${bodyPos.y - 25} L ${bodyPos.x + 2} ${bodyPos.y - 22} L ${bodyPos.x + 7} ${bodyPos.y - 20} Z`}
            fill="#ffffff"
          />
          <path
            d={`M ${bodyPos.x - 3} ${bodyPos.y - 16} H ${bodyPos.x + 3} L ${bodyPos.x} ${bodyPos.y - 13} Z`}
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Bottom control bar (also accessible by keyboard) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1736] px-4 py-3 sm:px-6">
        <span className="text-xs font-medium text-[var(--act-text-muted)]">
          {SITE_CONTENT.movement.interactiveHint}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {ANCHORS.map((anchor) => (
            <button
              key={anchor.id}
              type="button"
              onClick={() => handleAnchorSelect(anchor)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                activeAnchor === anchor.id
                  ? 'border-[#e11d2e] bg-[#e11d2e] text-white'
                  : 'border-white/15 bg-white/5 text-[var(--act-text-muted)] hover:border-[#f97316] hover:text-white'
              }`}
            >
              {anchor.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
