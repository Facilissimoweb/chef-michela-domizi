import { Check } from 'lucide-react'

import type { Package } from '../content'
import { cx } from '../lib/cx'
import { ArrowLink } from './Button'
import { Photo } from './Photo'
import { Badge } from './Badge'

/** Un pacchetto: nessun codice, nessuno sconto. Il pulsante porta a /preventivo. */
export function PackageCard({ pkg, className, layout = 'stack' }: { pkg: Package; className?: string; layout?: 'stack' | 'row' }) {
  return (
    <article className={cx('group grid gap-6', layout === 'row' && 'md:grid-cols-[1.1fr_1fr] md:items-center md:gap-12', className)}>
      <div className="relative">
        <Photo image={pkg.image} ratio={layout === 'row' ? '3/2' : '4/3'} zoom className="rounded-[var(--radius-xs)]" />
        <Badge tone="glass" className="absolute top-4 left-4">
          {pkg.badge}
        </Badge>
      </div>
      <div>
        <h3 className="font-display text-[30px] leading-tight">{pkg.name}</h3>
        <p className="mt-2 text-[16px] text-muted">{pkg.summary}</p>
        <ul className="mt-5 flex flex-col gap-2 text-[15px]">
          {pkg.perks.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <Check className="mt-1 size-3.5 shrink-0 text-brand-deep" strokeWidth={2} aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ArrowLink to={`/preventivo?servizio=${pkg.serviceSlug}`} aria-label={`Richiedi preventivo per ${pkg.name}`}>
            Richiedi preventivo
          </ArrowLink>
        </div>
      </div>
    </article>
  )
}
