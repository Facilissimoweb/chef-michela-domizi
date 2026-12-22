import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { MarcheMap } from '../components/MarcheMap'
import { PageHero } from '../components/PageHero'
import { Section, SectionHeading } from '../components/Section'
import { AREAS, CONTACT, FAQ, SITE } from '../content'
import { postJson } from '../lib/api'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateContact, type FieldErrors } from '../shared/validation'

export function Contatti() {
  useDocumentTitle('Contatti', 'Contatta Chef Michela Domizi: email ciao@micheladomizi.com. Lavora a Macerata e Civitanova Marche, Fermo, Ancona e trasferte. Domande frequenti.')
  return (
    <>
      <PageHero image="marche" height="short" eyebrow="Contatti" title={['Scrivimi']} intro="Per una cena privata, un evento o una consulenza. Ti rispondo personalmente." position="50% 50%" />
      <Section labelledBy="contact-h">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading id="contact-h" eyebrow="Recapiti" title="Parliamo del tuo evento" intro="Raccontami cosa hai in mente: data, ospiti e luogo. Se preferisci, compila la richiesta di preventivo." />
            <ul className="mt-10 grid gap-5 text-[16px]">
              <li className="flex items-start gap-4">
                <Phone className="mt-1 size-4 text-brand-deep" strokeWidth={1.5} aria-hidden />
                {SITE.phoneHref ? (
                  <a href={SITE.phoneHref} className="inline-flex min-h-10 items-center rounded-[var(--radius-xs)] hover:text-brand-deep">
                    {SITE.phone}
                  </a>
                ) : (
                  <span className="inline-flex min-h-10 items-center">Telefono/WhatsApp: {SITE.whatsapp}</span>
                )}
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 size-4 text-brand-deep" strokeWidth={1.5} aria-hidden />
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center rounded-[var(--radius-xs)] hover:text-brand-deep">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 size-4 text-brand-deep" strokeWidth={1.5} aria-hidden />
                <address className="not-italic">{SITE.address.join(', ')}</address>
              </li>
            </ul>
            <p className="mt-8 text-sm text-muted">
              Per un preventivo dettagliato usa la{' '}
              <Link to="/preventivo" className="text-brand-deep underline underline-offset-4">
                richiesta di preventivo
              </Link>
              .
            </p>
          </div>
          <ContactForm />
        </div>
      </Section>
      <Section tone="surface" labelledBy="area-h">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <MarcheMap className="rounded-[var(--radius-xs)]" />
          <div>
            <SectionHeading id="area-h" eyebrow="Dove lavoro" title="Macerata, Civitanova e dintorni" />
            <div className="mt-8 grid gap-6">
              {AREAS.map((a) => (
                <div key={a.title} className="border-t border-line pt-4">
                  <h3 className="font-display text-[22px]">{a.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section labelledBy="faq-h">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="faq-h" eyebrow="Domande frequenti" title="Prima di scrivere" />
          <Accordion items={FAQ} />
        </div>
      </Section>
    </>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: CONTACT.subjects[0], message: '', privacy: false })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ loading: boolean; error?: string; done?: string }>({ loading: false })
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }
  return (
    <form
      noValidate
      className="grid gap-8 border border-line bg-surface p-6 md:p-10"
      onSubmit={async (e) => {
        e.preventDefault()
        const errs = validateContact(form)
        setErrors(errs)
        if (Object.keys(errs).length) return setStatus({ loading: false, error: 'Controlla i campi evidenziati.' })
        setStatus({ loading: true })
        const res = await postJson<{ reference: string }>('/api/contact', { kind: 'contatto', ...form })
        if (!res.ok) {
          setErrors(res.fieldErrors ?? {})
          return setStatus({ loading: false, error: res.error })
        }
        setStatus({ loading: false, done: `Messaggio inviato. Ti risponderò a ${form.email}. Riferimento ${res.data.reference}.` })
        setForm({ name: '', email: '', subject: CONTACT.subjects[0], message: '', privacy: false })
      }}
    >
      <div className="grid gap-8 md:grid-cols-2">
        <Field label="Nome" error={errors.name}>
          <Input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
        </Field>
      </div>
      <Field label="Argomento" error={errors.subject}>
        <Select value={form.subject} onChange={(e) => set('subject', e.target.value)}>
          {CONTACT.subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
      </Field>
      <Field label="Messaggio" error={errors.message}>
        <Textarea rows={5} value={form.message} onChange={(e) => set('message', e.target.value)} maxLength={2000} />
      </Field>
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
            e acconsento al trattamento dei dati per ricevere una risposta.
          </>
        }
      />
      {status.error && <FormMessage tone="error">{status.error}</FormMessage>}
      {status.done && <FormMessage tone="success">{status.done}</FormMessage>}
      <Button type="submit" size="lg" loading={status.loading} className="justify-self-start">
        Invia messaggio
      </Button>
    </form>
  )
}
