import { AlertCircle, Check, CircleCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { DateField } from '../components/DateField'
import { Checkbox, Field, FormMessage, Input, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Container } from '../components/Section'
import { Stepper } from '../components/Stepper'
import { REQUEST_PAGE, SERVICES } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { formatEuro, timingLabel } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatLong, parseISO } from '../shared/dates'
import { validateQuoteRequest, type FieldErrors } from '../shared/validation'

type FormState = {
  service: string
  description: string
  eventDate: string | null
  guests: number
  budget: number
  timing: number
  name: string
  email: string
  whatsapp: string
  privacy: boolean
}

const STEP_FIELDS: (keyof FormState)[][] = [
  ['service', 'eventDate', 'guests'],
  ['description'],
  ['budget'],
  ['timing'],
  ['name', 'email', 'whatsapp'],
  ['privacy'],
]

const TOTAL_STEPS = REQUEST_PAGE.steps.length

function clampStep(n: number) {
  return Number.isInteger(n) && n >= 1 && n <= TOTAL_STEPS ? n : 1
}

export function Preventivo() {
  useDocumentTitle('Richiedi un preventivo', 'Richiesta preventivo gratuita con Chef Michela Domizi: servizio, budget, tempistica e contatti. Risposta personale via email o WhatsApp.')
  const [params, setParams] = useSearchParams()
  const [step, setStep] = useState(() => clampStep(Number(params.get('step') ?? 1)))
  const [form, setForm] = useState<FormState>(() => {
    const svc = params.get('servizio') ?? ''
    const data = params.get('data') ?? ''
    const ospiti = Number(params.get('ospiti') ?? 2)
    return {
      service: SERVICES.some((s) => s.slug === svc) ? svc : '',
      description: '',
      eventDate: parseISO(data) ? data : null,
      guests: Number.isFinite(ospiti) ? Math.min(1000, Math.max(1, Math.round(ospiti))) : 2,
      budget: 1000,
      timing: 12,
      name: '',
      email: '',
      whatsapp: '',
      privacy: false,
    }
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ loading: boolean; error?: string }>({ loading: false })
  const [confirmed, setConfirmed] = useState<{ reference: string; form: FormState } | null>(null)
  const top = useRef<HTMLDivElement>(null)

  const payload = { kind: 'preventivo', ...form, eventDate: form.eventDate ?? '' } as Record<string, unknown>
  const allErrors = validateQuoteRequest(payload)
  const stepErrors = (n: number) => STEP_FIELDS[n - 1].some((f) => allErrors[f])

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
    setStatus({ loading: false })
  }

  const go = (n: number) => {
    setStep(n)
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('step', String(n))
        return next
      },
      { replace: true, preventScrollReset: true },
    )
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const canGo = (n: number) => {
    if (n === step) return false
    if (n < step) return true
    if (n === step + 1) return !stepErrors(step)
    return false
  }

  const next = () => {
    const errs: FieldErrors = {}
    for (const f of STEP_FIELDS[step - 1]) if (allErrors[f]) errs[f] = allErrors[f]
    setErrors(errs)
    if (Object.keys(errs).length) return
    go(step + 1)
  }

  const submit = async () => {
    const errs: FieldErrors = {}
    for (const f of STEP_FIELDS[step - 1]) if (allErrors[f]) errs[f] = allErrors[f]
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (Object.keys(allErrors).length) {
      const first = STEP_FIELDS.findIndex((fields) => fields.some((f) => allErrors[f])) + 1
      if (first > 0) go(first)
      return
    }
    setStatus({ loading: true })
    const res = await postJson<{ reference: string }>('/api/contact', payload)
    if (!res.ok) {
      // Invio fallito: nessuna schermata di successo. I dati restano nel modulo.
      setErrors(res.fieldErrors ?? {})
      setStatus({ loading: false, error: res.error })
      return
    }
    setConfirmed({ reference: res.data.reference, form })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHero image="cenaPrivata" height="short" eyebrow="Preventivo" title={[REQUEST_PAGE.title]} intro={REQUEST_PAGE.intro} position="50% 45%" />
      <div ref={top} className="scroll-mt-20" />
      <Container className="py-14 md:py-20">
        {confirmed ? (
          <Confirmation result={confirmed} />
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
            <div className="min-w-0">
              <Progress step={step} onStep={go} canGo={canGo} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="mt-10">
                  {step === 1 && <StepService form={form} set={set} errors={errors} />}
                  {step === 2 && <StepDescription form={form} set={set} errors={errors} />}
                  {step === 3 && <StepBudget form={form} set={set} errors={errors} />}
                  {step === 4 && <StepTiming form={form} set={set} errors={errors} />}
                  {step === 5 && <StepContacts form={form} set={set} errors={errors} />}
                  {step === 6 && <StepPrivacy form={form} set={set} errors={errors} status={status} onSubmit={submit} onBack={() => go(step - 1)} />}
                </motion.div>
              </AnimatePresence>
              {step < TOTAL_STEPS && (
                <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-8">
                  <Button variant="ghost" onClick={() => go(step - 1)} disabled={step === 1}>
                    Indietro
                  </Button>
                  <Button size="lg" onClick={next}>
                    Avanti
                  </Button>
                </div>
              )}
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Summary form={form} />
            </aside>
          </div>
        )}
      </Container>
    </>
  )
}

function Progress({ step, onStep, canGo }: { step: number; onStep: (s: number) => void; canGo: (s: number) => boolean }) {
  return (
    <nav aria-label="Passi della richiesta">
      <ol className="grid grid-cols-6 gap-2 border-b border-line">
        {REQUEST_PAGE.steps.map((label, i) => {
          const n = i + 1
          const current = n === step
          const done = n < step
          return (
            <li key={label}>
              <button
                type="button"
                disabled={!canGo(n) || current}
                aria-current={current ? 'step' : undefined}
                onClick={() => onStep(n)}
                className={cx(
                  'relative flex w-full items-center gap-3 pb-4 text-left transition-colors disabled:cursor-default',
                  current ? 'text-ink' : done ? 'text-ink hover:text-brand-deep' : 'text-muted',
                )}
              >
                <span className={cx('inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-[13px] tabular-nums', current || done ? 'border-ink bg-ink text-white' : 'border-line-strong')}>
                  {done ? <Check className="size-3.5" strokeWidth={2} aria-hidden /> : n}
                </span>
                <span className="eyebrow hidden lg:inline">{label}</span>
                <span className="sr-only lg:hidden">{label}</span>
                {current && <motion.span layoutId="step-line" className="absolute inset-x-0 -bottom-px h-[2px] bg-ink" />}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

type StepProps = {
  form: FormState
  set: <K extends keyof FormState>(k: K, v: FormState[K]) => void
  errors: FieldErrors
}

function StepHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <h2 className="font-display text-title">{title}</h2>
      <p className="mt-2 max-w-2xl text-muted">{intro}</p>
    </>
  )
}

function StepService({ form, set, errors }: StepProps) {
  return (
    <section aria-labelledby="service-h" className="grid gap-10">
      <div>
        <h2 id="service-h" className="font-display text-title">
          Quale servizio ti interessa?
        </h2>
        <p className="mt-2 text-muted">Scegli il servizio principale. Ne parliamo insieme nella proposta.</p>
        <div role="radiogroup" aria-label="Servizio" className="mt-8 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => {
            const active = form.service === s.slug
            return (
              <button
                key={s.slug}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => set('service', s.slug)}
                className={cx('flex flex-col items-start gap-1 border p-5 text-left transition-colors', active ? 'border-ink bg-ink text-white' : 'border-line-strong hover:border-ink')}
              >
                <span className={cx('caps', active ? 'text-white/70' : 'text-brand-deep')}>{s.kind}</span>
                <span className="font-display text-[24px] leading-tight">{s.name}</span>
                <span className={cx('text-[15px]', active ? 'text-white/80' : 'text-muted')}>{s.short}</span>
              </button>
            )
          })}
        </div>
        {errors.service && (
          <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-danger">
            <AlertCircle className="size-4" aria-hidden /> {errors.service}
          </p>
        )}
      </div>
      <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-12">
        <div>
          <DateField label="Data evento (facoltativa)" value={form.eventDate} onChange={(d) => set('eventDate', d)} error={errors.eventDate} />
          <p className="mt-2 text-sm text-muted">Puoi aggiungerla anche dopo: la confermiamo insieme.</p>
        </div>
        <Stepper label="Ospiti" hint="Numero indicativo di partecipanti" value={form.guests} min={1} max={100} onChange={(n) => set('guests', n)} />
      </div>
    </section>
  )
}

function StepDescription({ form, set, errors }: StepProps) {
  return (
    <section aria-labelledby="desc-h" className="grid gap-8">
      <div>
        <h2 id="desc-h" className="font-display text-title">
          Raccontami il tuo evento
        </h2>
        <p className="mt-2 text-muted">Occasione, luogo, ospiti, allergie o preferenze alimentari: tutto quello che ti aiuta a spiegarmi cosa hai in mente.</p>
      </div>
      <Field label="Descrizione" error={errors.description} hint="Almeno 10 caratteri. Massimo 2.000.">
        <Textarea rows={7} value={form.description} onChange={(e) => set('description', e.target.value)} maxLength={2000} />
      </Field>
    </section>
  )
}

function StepBudget({ form, set, errors }: StepProps) {
  const { min, max, step } = REQUEST_PAGE.budget
  return (
    <section aria-labelledby="budget-h" className="grid gap-8">
      <StepHeader title="Qual è il budget indicativo?" intro="Serve solo a orientare la proposta. Nessun impegno: il preventivo è gratuito." />
      <div className="border border-line bg-surface p-6 md:p-8">
        <p className="caps text-muted">Budget indicativo</p>
        <p className="mt-2 font-display text-[44px] leading-none md:text-[56px]" aria-live="polite">
          {formatEuro(form.budget)}
        </p>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={form.budget}
          onChange={(e) => set('budget', Number(e.target.value))}
          aria-label="Budget indicativo in euro"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={form.budget}
          aria-valuetext={formatEuro(form.budget)}
          className="mt-8 h-2 w-full cursor-pointer accent-[var(--color-brand-deep)]"
        />
        <div className="mt-3 flex justify-between text-sm text-muted tabular-nums">
          <span>{formatEuro(min)}</span>
          <span>{formatEuro(max)}</span>
        </div>
      </div>
      {errors.budget && (
        <p role="alert" className="flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="size-4" aria-hidden /> {errors.budget}
        </p>
      )}
    </section>
  )
}

function StepTiming({ form, set, errors }: StepProps) {
  const { min, max } = REQUEST_PAGE.timing
  return (
    <section aria-labelledby="timing-h" className="grid gap-8">
      <StepHeader title="Con quanto anticipo?" intro="Da una settimana a un anno prima dell’evento. Se non hai ancora una data, indica un periodo indicativo." />
      <div className="border border-line bg-surface p-6 md:p-8">
        <p className="caps text-muted">Tempistica</p>
        <p className="mt-2 font-display text-[44px] leading-none md:text-[56px]" aria-live="polite">
          {timingLabel(form.timing)}
        </p>
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={form.timing}
          onChange={(e) => set('timing', Number(e.target.value))}
          aria-label="Tempistica in settimane prima dell’evento"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={form.timing}
          aria-valuetext={timingLabel(form.timing)}
          className="mt-8 h-2 w-full cursor-pointer accent-[var(--color-brand-deep)]"
        />
        <div className="mt-3 flex justify-between text-sm text-muted">
          <span>1 settimana</span>
          <span>1 anno</span>
        </div>
      </div>
      {errors.timing && (
        <p role="alert" className="flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="size-4" aria-hidden /> {errors.timing}
        </p>
      )}
    </section>
  )
}

function StepContacts({ form, set, errors }: StepProps) {
  return (
    <section aria-labelledby="contacts-h" className="grid gap-8">
      <div>
        <h2 id="contacts-h" className="font-display text-title">
          Come ti ricontatto?
        </h2>
        <p className="mt-2 text-muted">Ti rispondo personalmente via email o WhatsApp.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Field label="Nome" error={errors.name}>
          <Input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
        </Field>
        <Field label="WhatsApp" error={errors.whatsapp} hint="Con prefisso, per esempio +39" className="md:col-span-2">
          <Input type="tel" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} autoComplete="tel" />
        </Field>
      </div>
    </section>
  )
}

function StepPrivacy({ form, set, errors, status, onSubmit, onBack }: StepProps & { status: { loading: boolean; error?: string }; onSubmit: () => Promise<void>; onBack: () => void }) {
  return (
    <section aria-labelledby="privacy-h">
      <h2 id="privacy-h" className="font-display text-title">
        Ultimo passo
      </h2>
      <p className="mt-2 text-muted">Controlla il riepilogo e accetta l’informativa privacy. Poi invia la richiesta.</p>
      <form
        noValidate
        className="mt-8 grid gap-8"
        onSubmit={(e) => {
          e.preventDefault()
          void onSubmit()
        }}
      >
        <dl className="grid gap-3 border border-line bg-surface p-5 text-[15px] md:p-6">
          <Row label="Servizio" value={SERVICES.find((s) => s.slug === form.service)?.name ?? '—'} />
          <Row label="Data evento" value={form.eventDate ? formatLong(form.eventDate) : 'Da definire'} />
          <Row label="Ospiti" value={String(form.guests)} />
          <Row label="Budget indicativo" value={formatEuro(form.budget)} />
          <Row label="Tempistica" value={timingLabel(form.timing)} />
          <Row label="Nome" value={form.name || '—'} />
          <Row label="Email" value={form.email || '—'} />
          <Row label="WhatsApp" value={form.whatsapp || '—'} />
        </dl>
        <Checkbox
          checked={form.privacy}
          onChange={(e) => set('privacy', e.target.checked)}
          error={errors.privacy}
          label={
            <>
              Ho letto l’
              <Link to="/privacy" className="text-brand-deep underline underline-offset-4">
                informativa privacy
              </Link>{' '}
              e acconsento al trattamento dei dati per ricevere il preventivo.
            </>
          }
        />
        {status.error && (
          <FormMessage tone="error">
            {status.error} I dati che hai inserito sono rimasti nel modulo: correggi o riprova.
          </FormMessage>
        )}
        <div className="flex items-center justify-between gap-4 border-t border-line pt-8">
          <Button variant="ghost" onClick={onBack}>
            Indietro
          </Button>
          <Button type="submit" size="lg" loading={status.loading}>
            Invia richiesta
          </Button>
        </div>
      </form>
    </section>
  )
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  )
}

function Summary({ form }: { form: FormState }) {
  const service = SERVICES.find((s) => s.slug === form.service)
  return (
    <div className="border border-line bg-surface">
      {service ? <Photo image={service.image} ratio="16/9" /> : <Photo image="cenaPrivata" ratio="16/9" />}
      <div className="p-6 md:p-7">
        <p className="caps text-muted">La tua richiesta</p>
        <h2 className="mt-2 font-display text-[26px] leading-tight">{service?.name ?? 'Preventivo su richiesta'}</h2>
        <dl className="mt-6 grid gap-3">
          <Row label="Servizio" value={service?.name ?? '—'} />
          <Row label="Data evento" value={form.eventDate ? formatLong(form.eventDate) : 'Da definire'} />
          <Row label="Ospiti" value={String(form.guests)} />
          <Row label="Budget" value={formatEuro(form.budget)} />
          <Row label="Tempistica" value={timingLabel(form.timing)} />
        </dl>
        <p className="mt-5 text-sm text-muted">Il preventivo è gratuito e senza impegno. Nessun pagamento online.</p>
      </div>
    </div>
  )
}

function Confirmation({ result }: { result: { reference: string; form: FormState } }) {
  const { reference, form } = result
  const service = SERVICES.find((s) => s.slug === form.service)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_1fr] md:items-center">
      <Photo image={service?.image ?? 'cenaPrivata'} ratio="4/5" className="rounded-[var(--radius-xs)]" />
      <div role="status">
        <CircleCheck className="size-9 text-success" strokeWidth={1.25} aria-hidden />
        <h2 ref={heading} tabIndex={-1} className="mt-5 font-display text-display focus:outline-none">
          {REQUEST_PAGE.confirmTitle}
        </h2>
        <p className="mt-4 text-[17px] text-muted">{REQUEST_PAGE.confirmBody}</p>
        <dl className="mt-8 grid gap-3 border-t border-line pt-6 text-[15px]">
          <Row label="Riferimento" value={<span className="font-medium tracking-wide">{reference}</span>} />
          <Row label="Servizio" value={service?.name ?? '—'} />
          <Row label="Data evento" value={form.eventDate ? formatLong(form.eventDate) : 'Da definire'} />
          <Row label="Ospiti" value={String(form.guests)} />
          <Row label="Budget indicativo" value={formatEuro(form.budget)} />
          <Row label="Tempistica" value={timingLabel(form.timing)} />
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/">Torna alla home</ButtonLink>
          <ButtonLink to="/contatti" variant="outline">
            Contatti
          </ButtonLink>
        </div>
      </div>
    </motion.div>
  )
}
