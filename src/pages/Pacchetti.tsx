import { ArrowLink } from '../components/Button'
import { PackageCard } from '../components/PackageCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { PACKAGES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Pacchetti() {
  useDocumentTitle('Pacchetti', 'Pacchetti di Chef Michela Domizi: Cena Privata, Consulenza Strategica ed Evento Aziendale. Nessun prezzo fisso: richiedi un preventivo su misura.')
  return (
    <>
      <PageHero image="cenaPrivata" eyebrow="Pacchetti" title={['Tre percorsi,', 'un preventivo su misura']} intro="Cena Privata, Consulenza Strategica ed Evento Aziendale. Nessun codice e nessuno sconto: ogni proposta è calcolata sulla tua richiesta." position="50% 35%" />
      <Section labelledBy="packages-h">
        <h2 id="packages-h" className="sr-only">
          Pacchetti
        </h2>
        <div className="grid gap-20 md:gap-28">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.id}>
              <div className={i % 2 ? 'md:[&>article>div:first-child]:order-2' : ''}>
                <PackageCard pkg={p} layout="row" />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] text-muted">Hai un’esigenza diversa? Scrivimi e costruiamo il pacchetto insieme.</p>
          <ArrowLink to="/preventivo">Richiedi preventivo</ArrowLink>
        </div>
      </Section>
    </>
  )
}
