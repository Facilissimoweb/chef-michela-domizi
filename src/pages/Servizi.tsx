import { ArrowLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { ServiceCard } from '../components/ServiceCard'
import { SERVICES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Servizi() {
  useDocumentTitle('Servizi', 'Servizi di Chef Michela Domizi: chef privato a domicilio, consulenza per ristoranti, chef ambassador ed eventi tra Macerata e Civitanova Marche.')
  return (
    <>
      <PageHero image="chefPrivato" eyebrow="Servizi" title={['Quattro modi', 'per lavorare insieme']} intro="Chef privato a domicilio, consulenza per ristoranti, chef ambassador ed eventi. Ogni servizio è su richiesta: nessun prezzo fisso, un preventivo su misura." position="50% 55%" />
      <Section labelledBy="services-list">
        <h2 id="services-list" className="sr-only">
          Servizi
        </h2>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 2) * 0.08}>
              <ServiceCard service={service} ratio="3/2" />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] text-muted">Non sai quale servizio fa per te? Scrivi cosa hai in mente.</p>
          <ArrowLink to="/preventivo">Richiedi preventivo</ArrowLink>
        </div>
      </Section>
    </>
  )
}
