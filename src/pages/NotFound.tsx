import { ButtonLink } from '../components/Button'
import { Frame, FrameTitle } from '../components/Frame'
import { Nav } from '../components/Nav'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Pagina non trovata', 'La pagina che cercavi non esiste. Torna alla home di Chef Michela Domizi.')
  return (
    <Frame image="marche" height="page" position="50% 40%" dim={0.3}>
      <Nav />
      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-16 text-center text-white">
        <p className="caps mb-6 text-white/85">Errore 404</p>
        <FrameTitle lines={['Pagina non trovata']} className="!text-[clamp(1.85rem,0.9rem+4.4vw,4.8rem)]" />
        <p className="mt-6 max-w-md text-[17px] text-white/90">La pagina che cercavi non esiste o è stata spostata.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="light">
            Torna alla home
          </ButtonLink>
          <ButtonLink to="/servizi" variant="glass">
            Vedi i servizi
          </ButtonLink>
        </div>
      </div>
    </Frame>
  )
}
