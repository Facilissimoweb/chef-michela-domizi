import { cx } from '../lib/cx'

/** Mappa disegnata delle Marche: costa adriatica, Ancona, Civitanova Marche, Fermo e Macerata. */
export function MarcheMap({ className }: { className?: string }) {
  const contours = Array.from({ length: 7 }, (_, i) => i)
  return (
    <figure className={cx('relative overflow-hidden bg-brand-soft', className)}>
      <svg viewBox="0 0 600 420" className="block h-auto w-full" role="img" aria-labelledby="map-t">
        <title id="map-t">Mappa: Ancona a nord sulla costa, Civitanova Marche e Fermo lungo la costa adriatica, Macerata nell’entroterra. La chef lavora tra Macerata e Civitanova Marche.</title>
        {/* Mare Adriatico */}
        <path d="M600 0 L600 420 L360 420 C 420 330, 470 230, 500 140 C 515 92, 540 40, 560 0 Z" fill="#ead9da" />
        {/* Colline dell’entroterra */}
        <g fill="none" stroke="#c9b9bb" strokeWidth="1">
          {contours.map((i) => (
            <path
              key={i}
              d={`M${-20 + i * 14} ${390 - i * 26} C ${120 + i * 18} ${350 - i * 30}, ${170 - i * 4} ${290 - i * 24}, ${250 + i * 10} ${240 - i * 20} S ${360 - i * 8} ${150 - i * 8}, ${470 - i * 10} ${90 - i * 8}`}
              opacity={0.35 + i * 0.06}
            />
          ))}
        </g>
        {/* Costa */}
        <path d="M560 0 C 540 40, 515 92, 500 140 C 470 230, 420 330, 360 420" fill="none" stroke="var(--color-brand-deep)" strokeWidth="2" strokeLinecap="round" />
        <text x="520" y="330" fontFamily="Newsreader, serif" fontStyle="italic" fontSize="18" fill="var(--color-brand-deep)" transform="rotate(-62 520 330)">
          Mare Adriatico
        </text>
        {/* Città */}
        {[
          { x: 492, y: 128, name: 'Ancona' },
          { x: 440, y: 252, name: 'Civitanova Marche' },
          { x: 418, y: 292, name: 'Fermo' },
        ].map((c) => (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r="4.5" fill="var(--color-muted)" />
            <text x={c.x - 12} y={c.y + 4} textAnchor="end" fontFamily="Outfit, sans-serif" fontSize="13" fill="var(--color-ink)">
              {c.name}
            </text>
          </g>
        ))}
        <circle cx="312" cy="218" r="18" fill="var(--color-brand)" opacity="0.18" />
        <circle cx="312" cy="218" r="8" fill="var(--color-brand)" />
        <text x="326" y="212" fontFamily="Newsreader, serif" fontStyle="italic" fontSize="20" fill="var(--color-ink)">
          Macerata
        </text>
        <text x="326" y="230" fontFamily="Outfit, sans-serif" fontSize="11" fill="#4a4646" letterSpacing="1.2">
          BASE DELLA CHEF
        </text>
        {/* Linea tra le due basi */}
        <path d="M312 218 C 360 224, 400 238, 440 252" fill="none" stroke="var(--color-brand-deep)" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
        {/* Rosa dei venti */}
        <g transform="translate(556 64)" stroke="#4a4646" strokeWidth="1.2" fill="none">
          <circle r="16" />
          <path d="M0 -22 L5 0 L0 22 L-5 0 Z" />
          <path d="M-22 0 L0 -5 L22 0 L0 5 Z" />
        </g>
        <text x="556" y="30" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="11" fill="#4a4646">
          N
        </text>
      </svg>
    </figure>
  )
}
