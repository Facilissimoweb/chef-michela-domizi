import { Link } from 'react-router'

import { FOOTER, NAV, SITE } from '../content'
import { Container } from './Section'
import { Logo } from './Logo'

const link = 'inline-flex min-h-10 items-center rounded-[var(--radius-xs)] text-white/75 transition-colors hover:text-white md:min-h-0'

export function Footer() {
  return (
    <footer className="on-dark bg-dusk text-white">
      <Container className="grid gap-14 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10 md:py-24">
        <div className="max-w-md">
          <Logo full className="!text-[34px]" />
          <h2 className="mt-10 font-display text-[28px]">{FOOTER.contactTitle}</h2>
          <p className="mt-2 text-[15px] text-white/75">{FOOTER.contactBody}</p>
          <p className="mt-6 flex flex-col text-[15px]">
            <a href={`mailto:${SITE.email}`} className={link}>
              {SITE.email}
            </a>
            {SITE.phoneHref ? (
              <a href={SITE.phoneHref} className={link}>
                {SITE.phone}
              </a>
            ) : (
              <span className="inline-flex min-h-10 items-center text-white/75 md:min-h-0">WhatsApp: {SITE.whatsapp}</span>
            )}
          </p>
          <Link to="/preventivo" className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-xs)] text-[15px] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            Richiedi un preventivo
          </Link>
        </div>
        <nav aria-label="Footer">
          <p className="caps text-white/60">Esplora</p>
          <ul className="mt-5 grid gap-0 text-[15px] md:gap-2.5">
            {NAV.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-8 text-[15px]">
          <div>
            <p className="caps text-white/60">Dove lavoro</p>
            <address className="mt-5 not-italic text-white/75">
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div>
            <p className="caps text-white/60">Contatti</p>
            <p className="mt-5 flex flex-col">
              <a href={`mailto:${SITE.email}`} className={link}>
                {SITE.email}
              </a>
              <span className="mt-2 text-white/60">Telefono/WhatsApp: {SITE.whatsapp}</span>
            </p>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            {FOOTER.legal} · P.IVA {SITE.vat}
          </p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <Link to="/privacy" className={link}>
                {FOOTER.privacy}
              </Link>
            </li>
            <li>
              <Link to="/cookie" className={link}>
                {FOOTER.cookie}
              </Link>
            </li>
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  )
}
