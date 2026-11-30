export type ThreatLevel = 'Normal' | 'Fuerte' | 'Titánico';

interface ThreatBadgeProps {
  level: ThreatLevel;
}

const THREAT_CONFIG: Record<
  ThreatLevel,
  { pips: number; border: string; text: string; bg: string }
> = {
  Normal: {
    pips: 1,
    border: 'rgba(148, 163, 184, 0.4)',
    text: '#e2e8f0',
    bg: 'rgba(148, 163, 184, 0.12)',
  },
  Fuerte: {
    pips: 2,
    border: 'rgba(249, 115, 22, 0.55)',
    text: '#fdba74',
    bg: 'rgba(249, 115, 22, 0.14)',
  },
  Titánico: {
    pips: 3,
    border: 'rgba(225, 29, 46, 0.7)',
    text: '#fda4af',
    bg: 'rgba(225, 29, 46, 0.18)',
  },
};

/**
 * Threat level indicator for Bestiario cards (Normal, Fuerte, Titánico).
 */
export function ThreatBadge({ level }: ThreatBadgeProps) {
  const cfg = THREAT_CONFIG[level];

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-widest uppercase"
      style={{
        borderColor: cfg.border,
        color: cfg.text,
        backgroundColor: cfg.bg,
      }}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-0.5">
        {[1, 2, 3].map((pip) => (
          <span
            key={pip}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: pip <= cfg.pips ? cfg.text : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </span>
      {level}
    </span>
  );
}
