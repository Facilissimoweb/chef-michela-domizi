import { ArrowLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Section, SectionHeading } from '../components/Section'
import { Stat } from '../components/Stat'
import { BIO, HOME } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Biografia() {
  useDocumentTitle('Biografia', 'Chef Michela Domizi, nata nel 1976 a Civitanova Marche: oltre 30 anni di cucina, Chef Ambassador dell’Università del Territorio Marchigiano.')
  return (
    <>
      <PageHero image="ritratto" eyebrow={BIO.eyebrow} title={['Chef Michela Domizi']} intro={BIO.intro} position="50% 35%" />
      <Section labelledBy="bio-h">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal>
            <SectionHeading id="bio-h" eyebrow="La storia" title={BIO.title} />
            <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-muted">
              <p>{BIO.intro}</p>
              <p>Nata nel 1976 e cresciuta respirando l’autentico senso di ospitalità dell’hotel e ristorante di famiglia a Civitanova Marche, la mia vita è stata indissolubilmente legata ai gesti, ai ritmi e alla dedizione sacra della cucina tradizionale.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
              {HOME.about.stats.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
            <Photo image={BIO.image} ratio="3/4" className="rounded-[var(--radius-xs)]" />
            <Photo image={BIO.image2} ratio="3/4" className="mt-14 rounded-[var(--radius-xs)]" />
          </Reveal>
        </div>
      </Section>
      <Section tone="surface" labelledBy="timeline-h">
        <SectionHeading id="timeline-h" eyebrow="Le tappe" title="Dalle colline a oggi" />
        <ol className="mt-12 border-t border-line">
          {BIO.timeline.map((t) => (
            <li key={t.year} className="grid gap-3 border-b border-line py-8 md:grid-cols-[180px_220px_1fr] md:items-baseline md:gap-8">
              <span className="font-display text-[28px] leading-none text-brand-deep">{t.year}</span>
              <h3 className="font-display text-[24px] leading-tight">{t.title}</h3>
              <p className="text-[16px] leading-relaxed text-muted">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section labelledBy="dish-h">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal>
            <Photo image="piatto" ratio="5/4" className="rounded-[var(--radius-xs)]" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading id="dish-h" eyebrow={BIO.dishTitle} title="Tortellini di caccia, zafferano di Matelica e tartufo nero" intro={BIO.dish} />
            <div className="mt-8 flex flex-wrap gap-6">
              <ArrowLink to="/filosofia">La filosofia del gusto</ArrowLink>
              <ArrowLink to="/preventivo">Richiedi un preventivo</ArrowLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
