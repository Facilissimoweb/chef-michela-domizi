import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/** Il wordmark: il nome in corsivo serif da display. */
export function Logo({ className, full = false, asLink = true }: { className?: string; full?: boolean; asLink?: boolean }) {
  const mark = (
    <span className={cx('font-display-italic text-[18px] leading-none md:text-[25px] !font-medium tracking-[-0.01em]', className)}>
      {full ? SITE.name : SITE.wordmark}
      {!full && <span className="sr-only">, Chef Michela Domizi, home</span>}
    </span>
  )
  if (!asLink) return mark
  return (
    <Link to="/" className="inline-flex min-h-10 items-center rounded-[var(--radius-xs)] px-1" aria-label={full ? `${SITE.name}, home` : undefined}>
      {mark}
    </Link>
  )
}
