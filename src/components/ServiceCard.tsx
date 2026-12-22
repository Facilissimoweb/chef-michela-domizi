import { Link } from 'react-router'

import type { Service } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

/** Un servizio in griglia: foto, categoria, nome e descrizione breve. Nessun prezzo. */
export function ServiceCard({ service, className, ratio = '4/5' }: { service: Service; className?: string; ratio?: string }) {
  return (
    <article className={cx('group relative flex flex-col', className)}>
      <Photo image={service.image} ratio={ratio} zoom className="rounded-[var(--radius-xs)]" />
      <p className="caps mt-5 text-brand-deep">{service.kind}</p>
      <h3 className="mt-2 font-display text-[26px] leading-tight">
        <Link to={`/servizi/${service.slug}`} className="rounded-[var(--radius-xs)] after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-brand-deep">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] text-muted">{service.short}</p>
      <p className="mt-3 text-sm text-muted">{service.forWho}</p>
    </article>
  )
}
