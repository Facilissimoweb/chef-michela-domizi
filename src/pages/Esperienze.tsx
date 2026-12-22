import { useSearchParams } from 'react-router'

import { ArrowLink } from '../components/Button'
import { ExperienceCard } from '../components/ExperienceCard'
import { PageHero } from '../components/PageHero'
import { Section } from '../components/Section'
import { Segmented } from '../components/Segmented'
import { EXPERIENCE_CATEGORIES, EXPERIENCES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Filter = (typeof EXPERIENCE_CATEGORIES)[number]

export function Esperienze() {
  useDocumentTitle('Esperienze', 'Cene degustazione, cooking class e team building, showcooking e cene a quattro mani con Chef Michela Domizi. Tutte su richiesta.')
  const [params, setParams] = useSearchParams()
  const raw = params.get('categoria')
  const category: Filter = EXPERIENCE_CATEGORIES.includes(raw as Filter) ? (raw as Filter) : 'Tutte'
  const items = EXPERIENCES.filter((e) => category === 'Tutte' || e.category === category)
  return (
    <>
      <PageHero image="cookingClass" eyebrow="Esperienze" title={['Format ed esperienze', 'su misura']} intro="Cene degustazione, cooking class, showcooking e cene a quattro mani. Ogni esperienza è su richiesta: scrivimi per un preventivo." position="50% 55%" />
      <Section labelledBy="exp-h">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="exp-h" className="font-display text-title">
            {items.length} {items.length === 1 ? 'esperienza' : 'esperienze'}
          </h2>
          <Segmented
            label="Categoria"
            value={category}
            onChange={(v) => setParams(v === 'Tutte' ? {} : { categoria: v }, { replace: true, preventScrollReset: true })}
            options={EXPERIENCE_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] text-muted">Tutti i format sono su richiesta. Il preventivo è gratuito e senza impegno.</p>
          <ArrowLink to="/preventivo">Richiedi preventivo</ArrowLink>
        </div>
      </Section>
    </>
  )
}
