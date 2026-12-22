import { Clock } from 'lucide-react'
import { Link } from 'react-router'

import type { Experience } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

export function ExperienceCard({ item, className }: { item: Experience; className?: string }) {
  return (
    <article className={cx('group relative flex flex-col', className)}>
      <Photo image={item.image} ratio="4/3" zoom className="rounded-[var(--radius-xs)]" />
      <div className="mt-4 flex items-center gap-3 text-sm text-muted">
        <span className="caps text-brand-deep">{item.category}</span>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5" strokeWidth={1.5} aria-hidden />
          {item.duration}
        </span>
      </div>
      <h3 className="mt-2 font-display text-[24px] leading-tight">
        <Link to={`/preventivo?servizio=${item.serviceSlug}`} className="rounded-[var(--radius-xs)] after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-brand-deep">
          {item.name}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] text-muted">{item.description}</p>
      <p className="mt-3 text-[15px]">{item.price}</p>
    </article>
  )
}
