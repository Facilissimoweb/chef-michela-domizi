import { CalendarDays, ChevronDown } from 'lucide-react'
import { useId } from 'react'

import { cx } from '../lib/cx'
import { formatShort } from '../shared/dates'
import { Calendar } from './Calendar'
import { Popover } from './Popover'

const trigger =
  'flex w-full items-center justify-between gap-3 border-b border-line-strong py-2.5 text-left text-[15px] transition-colors hover:border-ink/60 aria-expanded:border-ink aria-[invalid=true]:border-danger'

/** Una data singola su superfici chiare. I giorni per cui `isDisabled` dà true sono barrati. */
export function DateField({ label = 'Data', value, onChange, error, isDisabled, className }: { label?: string; value: string | null; onChange: (iso: string) => void; error?: string; isDisabled?: (iso: string) => boolean; className?: string }) {
  const id = useId()
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <span id={`${id}-l`} className="caps text-muted">
        {label}
      </span>
      <Popover
        label="Scegli una data"
        panelClassName="w-[min(88vw,340px)] p-5"
        trigger={({ open, toggle, id: pid, ref }) => (
          <button ref={ref} type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? pid : undefined} aria-labelledby={`${id}-l ${id}-v`} aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-e` : undefined} onClick={toggle} className={trigger}>
            <span id={`${id}-v`} className={cx('inline-flex items-center gap-2.5', value ? 'text-ink' : 'text-muted')}>
              <CalendarDays className="size-4 text-muted" strokeWidth={1.5} aria-hidden />
              {value ? formatShort(value) : 'Scegli una data'}
            </span>
            <ChevronDown className="size-4 text-muted" strokeWidth={1.5} aria-hidden />
          </button>
        )}
      >
        {(close) => (
          <Calendar
            mode="single"
            months={1}
            value={value}
            isDisabled={isDisabled}
            onChange={(iso) => {
              onChange(iso)
              close()
            }}
          />
        )}
      </Popover>
      {error && (
        <p id={`${id}-e`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
