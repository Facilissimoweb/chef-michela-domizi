import { ArrowLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Section, SectionHeading } from '../components/Section'
import { PHILOSOPHY } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Filosofia() {
  useDocumentTitle('Filosofia del gusto', 'La filosofia di Chef Michela Domizi: cucina rurale contemporanea delle Marche, stagionalità biologica, piccoli produttori locali, km zero e rifiuto della chimica industriale.')
  return (
    <>
      <PageHero image="filosofia" eyebrow={PHILOSOPHY.eyebrow} title={['Stagioni, produttori,', 'territorio']} intro="Cucina rurale contemporanea delle Marche: memoria della campagna, prodotti veri, nessuna scorciatoia." position="50% 50%" />
      <Section labelledBy="philosophy-intro">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal>
            <SectionHeading id="philosophy-intro" eyebrow={PHILOSOPHY.eyebrow} title={PHILOSOPHY.title} />
            <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-muted">
              {PHILOSOPHY.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
              {PHILOSOPHY.stats.map((f) => (
                <div key={f.label} className="border-t border-line pt-4">
                  <dt className="text-[15px] text-muted">{f.label}</dt>
                  <dd className="mt-1 font-display text-[28px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
            <Photo image={PHILOSOPHY.image} ratio="3/4" className="rounded-[var(--radius-xs)]" />
            <Photo image={PHILOSOPHY.image2} ratio="3/4" className="mt-14 rounded-[var(--radius-xs)]" />
          </Reveal>
        </div>
      </Section>
      <Section tone="surface" labelledBy="dish-h">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal>
            <Photo image={PHILOSOPHY.dish.image} ratio="5/4" className="rounded-[var(--radius-xs)]" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading id="dish-h" eyebrow={PHILOSOPHY.dish.title} title={PHILOSOPHY.dish.name} intro={PHILOSOPHY.dish.body} />
            <div className="mt-8 flex flex-wrap gap-6">
              <ArrowLink to="/biografia">La storia della chef</ArrowLink>
              <ArrowLink to="/preventivo">Richiedi un preventivo</ArrowLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
