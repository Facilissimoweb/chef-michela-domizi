import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'

import { REQUEST_BAR, SERVICES } from '../content'
import { cx } from '../lib/cx'
import { useMediaQuery } from '../lib/useMediaQuery'
import { formatShort } from '../shared/dates'
import { ArrowButton, Button } from './Button'
import { Calendar } from './Calendar'
import { Listbox } from './Listbox'
import { Popover } from './Popover'
import { Stepper } from './Stepper'

export type QuickRequest = { service: string | null; date: string | null; guests: number }

export const DEFAULT_REQUEST: QuickRequest = { service: null, date: null, guests: 2 }

const SERVICE_OPTIONS = SERVICES.map((s) => ({ value: s.slug, label: s.name }))

/** Un campo etichettato della barra: etichetta maiuscola sopra un valore con freccia e filetto. */
function BarField({ label, value, placeholder, open, toggle, id, triggerRef, error }: { label: string; value: string | null; placeholder: string; open: boolean; toggle: () => void; id: string; triggerRef: React.RefObject<HTMLButtonElement | null>; error?: boolean }) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-[18px]">
      <span id={labelId} className="eyebrow !text-[12px] !tracking-[0.07em] text-white/70">
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-labelledby={labelId}
        aria-describedby={`${labelId}-v`}
        aria-invalid={error || undefined}
        onClick={toggle}
        className={cx(
          'group flex min-h-10 w-full items-center justify-between gap-3 border-b pb-[13px] text-left text-[15px] leading-none font-light transition-colors duration-[var(--duration-fast)] lg:min-h-0',
          error ? 'border-[#ff9aa3]' : 'border-white/25 hover:border-white/60',
          open && 'border-white/80',
        )}
      >
        <span id={`${labelId}-v`} className={cx('truncate', value ? 'text-white' : 'text-white/85')}>
          {value ?? placeholder}
        </span>
        <ChevronDown className={cx('size-4 shrink-0 text-white/85 transition-transform duration-[var(--duration-base)]', open && 'rotate-180')} strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  )
}

/**
 * La barra in vetro fumé sulla hero: servizio, data evento e ospiti, poi
 * porta a /preventivo con i valori preselezionati nell'URL.
 */
export function RequestBar({ initial = DEFAULT_REQUEST, className, children }: { initial?: QuickRequest; className?: string; children?: ReactNode }) {
  const navigate = useNavigate()
  const [request, setRequest] = useState<QuickRequest>(initial)
  const [openField, setOpenField] = useState<'service' | 'date' | 'guests' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const wide = useMediaQuery('(min-width: 768px)')
  const errorId = useId()

  const set = (patch: Partial<QuickRequest>) => {
    setError(null)
    setRequest((r) => ({ ...r, ...patch }))
  }
  const openOnly = (field: typeof openField) => (o: boolean) => setOpenField(o ? field : null)

  const serviceValue = request.service ? (SERVICES.find((s) => s.slug === request.service)?.name ?? null) : null
  const dateValue = request.date ? formatShort(request.date) : null
  const guestsValue = request.guests !== DEFAULT_REQUEST.guests ? `${request.guests} ${request.guests === 1 ? 'ospite' : 'ospiti'}` : null

  const submit = () => {
    if (!request.service) {
      setError('Scegli il servizio.')
      setOpenField('service')
      return
    }
    const p = new URLSearchParams()
    p.set('servizio', request.service)
    if (request.date) p.set('data', request.date)
    p.set('ospiti', String(request.guests))
    navigate(`/preventivo?${p.toString()}`)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      aria-label="Richiesta rapida"
      aria-describedby={error ? errorId : undefined}
      className={cx('on-dark glass relative grid gap-3 px-4 py-4 text-white md:grid-cols-3 md:gap-x-10 md:px-10 md:py-7 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:gap-8 lg:px-12 xl:gap-[54px] xl:px-[99px] xl:pt-[27px] xl:pb-[22px]', className)}
    >
      <Popover
        label="Scegli il servizio"
        placement="top"
        sheet
        align="stretch"
        open={openField === 'service'}
        onOpenChange={openOnly('service')}
        panelClassName="min-w-[260px]"
        trigger={({ open, toggle, id, ref }) => (
          <BarField label={REQUEST_BAR.service} value={serviceValue} placeholder={REQUEST_BAR.servicePlaceholder} open={open} toggle={toggle} id={id} triggerRef={ref} error={!!error} />
        )}
      >
        {(close) => (
          <Listbox
            label="Servizio"
            autoFocus
            options={SERVICE_OPTIONS}
            value={request.service ?? ''}
            onChange={(v) => {
              set({ service: v })
              close()
            }}
          />
        )}
      </Popover>

      <Popover
        label="Scegli la data dell’evento"
        placement="top"
        sheet
        panelClassName="w-[min(92vw,360px)] p-5"
        open={openField === 'date'}
        onOpenChange={openOnly('date')}
        trigger={({ open, toggle, id, ref }) => (
          <BarField label={REQUEST_BAR.date} value={dateValue} placeholder={REQUEST_BAR.datePlaceholder} open={open} toggle={toggle} id={id} triggerRef={ref} />
        )}
      >
        {(close) => (
          <div>
            <Calendar
              mode="single"
              months={1}
              value={request.date}
              onChange={(iso) => {
                set({ date: iso })
                close()
              }}
            />
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <button type="button" className="text-sm text-muted underline underline-offset-4" onClick={() => { set({ date: null }); close() }}>
                Nessuna data
              </button>
              <Button size="sm" onClick={close}>
                Fatto
              </Button>
            </div>
          </div>
        )}
      </Popover>

      <Popover
        label="Numero di ospiti"
        placement="top"
        sheet
        align={wide ? 'start' : 'stretch'}
        open={openField === 'guests'}
        onOpenChange={openOnly('guests')}
        panelClassName="w-full min-w-[280px] p-6"
        trigger={({ open, toggle, id, ref }) => (
          <BarField label={REQUEST_BAR.guests} value={guestsValue} placeholder={REQUEST_BAR.guestsPlaceholder} open={open} toggle={toggle} id={id} triggerRef={ref} />
        )}
      >
        {(close) => (
          <div className="flex flex-col gap-5">
            <Stepper label="Ospiti" hint="Indicativi: li confermiamo insieme" value={request.guests} min={1} max={100} onChange={(n) => set({ guests: n })} />
            <Button size="sm" onClick={close}>
              Fatto
            </Button>
          </div>
        )}
      </Popover>

      <div className="flex items-end lg:pb-[4px]">
        <ArrowButton type="submit" tone="light" className="!text-[15px] !tracking-[0.06em] lg:-mb-px">
          {REQUEST_BAR.submit}
        </ArrowButton>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-sm text-[#ffd0d4] lg:absolute lg:right-12 lg:bottom-[calc(100%+12px)] lg:rounded-[var(--radius-xs)] lg:bg-scrim/80 lg:px-3 lg:py-1.5 xl:right-[99px]">
          {error}
        </p>
      )}
      {children}
    </form>
  )
}
