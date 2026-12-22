import { Check } from 'lucide-react'
import { useParams } from 'react-router'

import { ArrowLink, ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Section, SectionHeading } from '../components/Section'
import { ServiceCard } from '../components/ServiceCard'
import { SERVICES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)
  useDocumentTitle(service?.name ?? 'Servizio non trovato', service?.short)
  if (!service) return <NotFound />
  const others = SERVICES.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHero image={service.image} eyebrow={service.kind} title={[service.name]} intro={service.short} />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_380px] lg:gap-20">
          <div>
            <Photo image={service.image} ratio="3/2" className="rounded-[var(--radius-xs)]" />
            <div className="mt-12 grid gap-5 text-[17px] leading-relaxed text-muted">
              {service.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h2 className="mt-14 font-display text-[30px]">Cosa comprende</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-[16px] sm:grid-cols-2">
              {service.includes.map((a) => (
                <li key={a} className="flex items-start gap-3 border-b border-line pb-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand-deep" strokeWidth={1.75} aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[15px] text-muted">
              <span className="caps text-brand-deep">A chi è rivolto</span>
              <br />
              {service.forWho}
            </p>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-surface p-6 shadow-[var(--shadow-card)] md:p-8">
              <p className="caps text-muted">Preventivo</p>
              <p className="mt-2 font-display text-[30px] leading-tight">Su richiesta</p>
              <p className="mt-3 text-[15px] text-muted">Ogni richiesta è gratuita e senza impegno. Rispondo personalmente con una proposta su misura.</p>
              <ButtonLink to={`/preventivo?servizio=${service.slug}`} size="lg" className="mt-7 w-full">
                Richiedi preventivo
              </ButtonLink>
              <div className="mt-4 flex justify-center">
                <ArrowLink to="/contatti">Oppure scrivimi</ArrowLink>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="surface" labelledBy="other-services">
        <SectionHeading id="other-services" eyebrow="Altri servizi" title="Altri modi per lavorare insieme" />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {others.map((s) => (
            <ServiceCard key={s.slug} service={s} ratio="4/3" />
          ))}
        </div>
      </Section>
    </>
  )
}
