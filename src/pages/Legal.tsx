import { PageHero } from '../components/PageHero'
import { Section } from '../components/Section'
import { COOKIE, PRIVACY } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Doc = { title: string; updated: string; sections: { h: string; p: string }[] }

export function Privacy() {
  return <LegalPage doc={PRIVACY} eyebrow="Privacy" image="marche" />
}

export function Cookie() {
  return <LegalPage doc={COOKIE} eyebrow="Cookie" image="marche" />
}

function LegalPage({ doc, eyebrow, image }: { doc: Doc; eyebrow: string; image: 'marche' }) {
  useDocumentTitle(doc.title, `${doc.title} del sito di Chef Michela Domizi.`)
  return (
    <>
      <PageHero image={image} height="short" eyebrow={eyebrow} title={[doc.title]} intro={doc.updated} position="50% 50%" />
      <Section labelledBy="legal-h">
        <div className="mx-auto max-w-3xl">
          <h2 id="legal-h" className="sr-only">
            {doc.title}
          </h2>
          <div className="border-t border-line">
            {doc.sections.map((s) => (
              <section key={s.h} className="border-b border-line py-8">
                <h3 className="font-display text-[26px] leading-tight">{s.h}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.p}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
