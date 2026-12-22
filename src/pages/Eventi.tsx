import { Check } from 'lucide-react'

import { ArrowLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Section, SectionHeading } from '../components/Section'
import { COOKING_CLASSES, EVENT_FORMATS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Eventi() {
  useDocumentTitle('Eventi e cene', 'Cene private a domicilio, eventi, cooking class, showcooking e cene a quattro mani con Chef Michela Domizi nelle Marche.')
  return (
    <>
      <PageHero image="catering" eyebrow="Eventi e cene" title={['A tavola', 'con me']} intro="Cene private a domicilio, eventi, cooking class, showcooking e cene a quattro mani. Ogni proposta nasce dal confronto con te, dalla stagione e dai produttori delle Marche." position="50% 50%" />
      {EVENT_FORMATS.map((v, i) => (
        <Section key={v.id} tone={i % 2 ? 'surface' : 'snow'} labelledBy={`format-${v.id}`}>
          <div className={cx('grid items-center gap-12 md:grid-cols-2 md:gap-20', i % 2 === 1 && 'md:[&>*:first-child]:order-2')}>
            <Reveal className="grid grid-cols-[1.4fr_1fr] gap-3">
              <Photo image={v.image} ratio="3/4" className="rounded-[var(--radius-xs)]" />
              <Photo image={v.detail} ratio="3/4" className="mt-16 rounded-[var(--radius-xs)]" />
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading id={`format-${v.id}`} eyebrow={v.kind} title={v.name} intro={v.description} />
              <ul className="mt-8 grid gap-3 border-t border-line pt-6 text-[15px]">
                {v.includes.map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <Check className="mt-1 size-3.5 shrink-0 text-brand-deep" strokeWidth={2} aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <ArrowLink to={`/preventivo?servizio=${v.id === 'cene-private' ? 'chef-privato' : 'eventi'}`} className="mt-8">
                Richiedi preventivo: data, luogo, ospiti, occasione
              </ArrowLink>
              <p className="mt-4 text-sm text-muted">Ti rispondo personalmente via email o WhatsApp con una proposta. Il preventivo è gratuito e senza impegno.</p>
            </Reveal>
          </div>
        </Section>
      ))}
      <Section tone="dusk" labelledBy="classes-h">
        <SectionHeading id="classes-h" tone="light" eyebrow="Cooking class e format" title="Imparare, guardare, condividere" intro="Cooking class e team building, showcooking dal vivo e cene a quattro mani: formule modulari, definite in base a spazio, ospiti e obiettivi." />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {COOKING_CLASSES.map((c) => (
            <Reveal key={c.id} className="group">
              <Photo image={c.image} ratio="4/3" zoom className="rounded-[var(--radius-xs)]" />
              <p className="caps mt-5 text-white/70">{c.duration}</p>
              <h3 className="mt-2 font-display text-[26px] leading-tight">{c.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{c.description}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-6">
          <ArrowLink to="/preventivo?servizio=eventi" tone="light">
            Richiedi preventivo: data, luogo, ospiti, occasione
          </ArrowLink>
          <p className="mt-4 text-sm text-white/70">Ti rispondo personalmente via email o WhatsApp con una proposta. Il preventivo è gratuito e senza impegno.</p>
        </div>
      </Section>
      <Section labelledBy="collaborazioni-h">
        <SectionHeading id="collaborazioni-h" eyebrow="Collaborazioni" title="La mappa delle collaborazioni" intro="Scopri tutti gli eventi, i progetti istituzionali e le collaborazioni di Chef Michela Domizi dal 2019 al 2026." />
        <div className="mt-8">
          <ArrowLink to="/collaborazioni">Vedi la mappa delle collaborazioni</ArrowLink>
        </div>
      </Section>
    </>
  )
}
