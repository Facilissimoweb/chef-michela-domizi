import { PageHero } from '../components/PageHero'
import { Section, SectionHeading } from '../components/Section'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type MappingEvent = {
  period: string
  event: string
  place: string
  partner: string
  role: string
}

const MAPPING_EVENTS: MappingEvent[] = [
  {
    period: '17–20 settembre 2026',
    event: 'PanFest a Fromago (spazio Obrador en Vivo)',
    place: 'Zamora, Spagna (calle Viriato)',
    partner: 'Fromago, PanFest, Molinos del Duero',
    role: 'Uno dei 4 maestri artigiani invitati per dimostrazioni su impasti e farine',
  },
  {
    period: '5 settembre 2026',
    event: 'Presentazione docufilm Il Mangiastorie al Festival del Cinema di Venezia',
    place: 'Venezia (Casa Cinema Giovani)',
    partner: 'AMAP Marche, Fondazione Marche Cultura',
    role: 'Chef incaricata del catering/buffet dedicato alla biodiversità agraria marchigiana',
  },
  {
    period: '10 marzo 2026',
    event: 'Cena in anteprima nuovo bistrot NaturaSì',
    place: 'Urbisaglia, MC (Cantina Muròla)',
    partner: 'NaturaSì (punti vendita Corridonia e Civitanova)',
    role: 'Preparazione del menù vegetariano con tartufo; indicata alla guida della futura cucina del bistrot di Corridonia',
  },
  {
    period: 'Agosto 2025',
    event: 'Onda d’Arte',
    place: 'Civitanova Marche, MCR',
    partner: 'Rassegna Onda d’Arte',
    role: 'Partecipazione come chef nel programma della manifestazione',
  },
  {
    period: '21 giugno 2025',
    event: 'Musicultura – La Controra (Food Sound System)',
    place: 'Macerata (Palazzo Buonaccorsi / Arena Sferisterio)',
    partner: 'Treccani Esperienze, Donpasta, Musicultura',
    role: 'Cura del menù dedicato di piatti della tradizione e dei percorsi enogastronomici',
  },
  {
    period: 'Novembre 2024',
    event: 'Sinestevia',
    place: 'Civitanova Marche, MC (via Conchiglia)',
    partner: 'Con la partecipazione di Varnelli e Cantine Bisci',
    role: 'Chef ospite per la rassegna tra arte, musica e sapori',
  },
  {
    period: '23 settembre 2024',
    event: 'Docufilm Il Mangiastorie alla scoperta della Biodiversità (Incanto Short Film Festival)',
    place: 'Marche',
    partner: 'AMAP Marche, Il Mangiastorie',
    role: 'Una delle 5 chef marchigiane protagoniste del progetto audiovisivo',
  },
  {
    period: '2024',
    event: 'Collaborazione video Molinos del Duero',
    place: 'Online (canale YouTube Molinos del Duero)',
    partner: 'Molinos del Duero (Spagna)',
    role: 'Video-ricette di pasta fresca artigianale con farine biologiche e integrali',
  },
  {
    period: 'Giugno 2023',
    event: 'Tartufo tutto l’anno nelle Marche e A cena con il Tuber aestivum',
    place: 'Abbazia di Sant’Urbano, MC',
    partner: 'Regione Marche, ATIM, Varnelli',
    role: 'Chef coinvolta nel progetto regionale e nella cena collettiva con altri chef maceratesi',
  },
  {
    period: '9 marzo 2023',
    event: 'Cena di tartufo a Casa Marche',
    place: 'Macerata',
    partner: 'Casa Marche (Mymarca), Vini PROVIMA',
    role: 'Protagonista della cena evento a numero chiuso (max 30 posti)',
  },
  {
    period: 'Ottobre 2022',
    event: 'Segnalazione Accademia Italiana della Cucina',
    place: 'San Severino Marche, MC',
    partner: 'Civiltà della Tavola n. 352',
    role: 'Riconoscimento critico in cucina a La Sella di Pitino',
  },
  {
    period: 'Agosto 2020',
    event: 'Intervista e progetto Waveco',
    place: 'San Severino Marche, MC',
    partner: 'Waveco (Next Cooking Generation)',
    role: 'Chef intervistata e contributrice al team (Coniglio Slow Food)',
  },
  {
    period: 'Maggio–giugno 2019',
    event: 'Rassegna Venerdì di gusto',
    place: 'San Severino Marche, MC (Palazzo Gentili)',
    partner: 'Palazzo Gentili',
    role: 'Chef della serata conclusiva insieme allo chef Citeroni (Osteria Ophis)',
  },
  {
    period: '2019',
    event: 'Le Donne del Vino nelle Marche',
    place: 'La Sella di Pitino, San Severino Marche, MC',
    partner: 'Le Donne del Vino',
    role: 'La Sella di Pitino ha ospitato una tappa dell’iniziativa dedicata alle donne del vino marchigiane',
  },
]

export function MappaturaEventi() {
  useDocumentTitle(
    'Mappatura eventi e collaborazioni',
    'Eventi, progetti istituzionali e collaborazioni della chef Michela Domizi dal 2019 al 2026.',
  )
  return (
    <>
      <PageHero
        image="catering"
        eyebrow="Mappatura eventi e collaborazioni"
        title={['Eventi e', 'collaborazioni']}
        intro="Iniziative, progetti istituzionali e collaborazioni di Chef Michela Domizi dal 2019 al 2026, in ordine cronologico inverso."
        position="50% 50%"
      />

      {/* Schema rapido - tabella cronologica */}
      <Section labelledBy="schema-h">
        <SectionHeading
          id="schema-h"
          eyebrow="Schema rapido"
          title="Tabella cronologica sintetica"
          intro="Ogni iniziativa una sola volta, in ordine cronologico inverso, con i riferimenti essenziali."
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="caps py-4 pr-4 text-brand-deep">Periodo</th>
                <th className="caps py-4 pr-4 text-brand-deep">Evento o progetto</th>
                <th className="caps py-4 pr-4 text-brand-deep">Luogo</th>
                <th className="caps py-4 pr-4 text-brand-deep">Partner o ente di riferimento</th>
                <th className="caps py-4 text-brand-deep">Ruolo della chef</th>
              </tr>
            </thead>
            <tbody>
              {MAPPING_EVENTS.map((e, i) => (
                <tr key={i} className="border-b border-line/60 align-top">
                  <td className="py-4 pr-4 font-display text-[16px] text-brand-deep">{e.period}</td>
                  <td className="py-4 pr-4 font-medium">{e.event}</td>
                  <td className="py-4 pr-4 text-muted">{e.place}</td>
                  <td className="py-4 pr-4 text-muted">{e.partner}</td>
                  <td className="py-4 text-muted">{e.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Eventi e progetti recenti (2025-2026) */}
      <Section tone="surface" labelledBy="recenti-h">
        <SectionHeading
          id="recenti-h"
          eyebrow="Eventi e progetti recenti"
          title="2025–2026"
          intro="Palcoscenici culturali, istituzionali e internazionali."
        />
        <div className="mt-10 grid gap-8 text-[16px] leading-relaxed text-muted">
          <div>
            <h3 className="font-display text-[22px] text-ink">PanFest a Fromago – Zamora, Spagna (17–20 settembre 2026)</h3>
            <p className="mt-2">
              Nell’ambito della grande fiera gastronomica internazionale di Zamora dedicata al formaggio e ai cereali (sviluppata su un percorso urbano di circa 3 km con quasi 500 stand), Michela Domizi è stata invitata nello spazio PanFest in calle Viriato come uno dei quattro maestri artigiani di riferimento, accanto a Josep Pascual, Francesco Genchi e Florindo Fierro. Nel laboratorio aperto Obrador en Vivo, promosso da Molinos del Duero come tappa di avvicinamento al concorso mondiale del pane previsto per il settembre 2027, ha condotto dimostrazioni dal vivo sulle tecniche artigianali di lavorazione di impasti e farine.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Festival del Cinema di Venezia – AMAP Marche (5 settembre 2026)</h3>
            <p className="mt-2">
              Presso Casa Cinema Giovani a Venezia, nel quadro delle iniziative legate alla Mostra Internazionale d’Arte Cinematografica promosse con il supporto di Fondazione Marche Cultura, la chef ha curato il servizio di catering e degustazione per la presentazione ufficiale del docufilm “Il Mangiastorie alla scoperta della Biodiversità”. La proposta gastronomica ha valorizzato direttamente i prodotti della biodiversità agraria marchigiana tutelati dalla Legge Regionale 12/2003 (Progetto Biodiversità Agraria 8.01).
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Anteprima nuovo bistrot NaturaSì – Urbisaglia e Corridonia (10 marzo 2026)</h3>
            <p className="mt-2">
              Alla Cantina Muròla di Urbisaglia, Michela Domizi ha firmato il menù vegetariano a base di tartufo per circa 85 ospiti tra clienti fidelizzati e vertici nazionali di NaturaSì, incluso il presidente Fabio Brescacin. La serata, promossa dalla titolare Silvia Tomoleoni in occasione del decennale del negozio di Corridonia, ha presentato ufficialmente in anteprima lo stile culinario del nuovo bistrot aziendale, la cui cucina è stata annunciata sotto la guida della chef.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Onda d’Arte – Civitanova Marche (agosto 2025)</h3>
            <p className="mt-2">
              La chef ha preso parte al programma inaugurale della rassegna civitanovese Onda d’Arte, articolata in oltre cinquanta appuntamenti tra musica, danza, spettacoli e cultura gastronomica.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Musicultura e Treccani Esperienze – Macerata (21 giugno 2025)</h3>
            <p className="mt-2">
              Nel cortile di Palazzo Buonaccorsi, per l’appuntamento de La Controra intitolato “DonPasta – Food Sound System” e realizzato in collaborazione con Treccani Esperienze nell’ambito delle finali di Musicultura all’Arena Sferisterio, Michela Domizi ha firmato un menù dedicato ai piatti della tradizione marchigiana, accompagnando la performance dal vivo di cucina e musica di Donpasta.
            </p>
          </div>
        </div>
      </Section>

      {/* Docufilm, cultura gastronomica e collaborazioni brand */}
      <Section labelledBy="docufilm-h">
        <SectionHeading
          id="docufilm-h"
          eyebrow="Docufilm, cultura gastronomica e collaborazioni brand"
          title="Progetti audiovisivi e collaborazioni"
        />
        <div className="mt-10 grid gap-8 text-[16px] leading-relaxed text-muted">
          <div>
            <h3 className="font-display text-[22px] text-ink">“Il Mangiastorie alla scoperta della Biodiversità” – AMAP Marche (2024)</h3>
            <p className="mt-2">
              Presentato il 23 settembre 2024 all’Incanto Short Film Festival, il docufilm promosso da AMAP in collaborazione con Il Mangiastorie (regia di Davide Mancini) racconta le eccellenze agricole locali a rischio di erosione genetica. Michela Domizi è stata selezionata tra le cinque chef marchigiane protagoniste del progetto, insieme a Giulia Carnaroli, Maria Vittoria Griffoni, Barbara Settembri e Sabrina Tuzi.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Sinestevia – Civitanova Marche (novembre 2024)</h3>
            <p className="mt-2">
              Rassegna dedicata all’incontro tra arte, musica e sapori in via Conchiglia, con la partecipazione di Varnelli e delle cantine Bisci. La chef vi ha preso parte in rappresentanza della cucina del territorio maceratese accanto a colleghi come Diego Ciciliani (Lo Smeraldo).
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Molinos del Duero – Collaborazione video internazionale</h3>
            <p className="mt-2">
              Sul canale YouTube ufficiale dell’azienda molitoria spagnola Molinos del Duero, Michela Domizi ha realizzato tutorial tecnici dedicati alla pasta fresca italiana fatta a mano, tra cui ravioli artigianali con farina di farro integrale e tagliatelle con farina di grano biologica W200.
            </p>
          </div>
        </div>
      </Section>

      {/* Archivio storico del percorso a La Sella di Pitino (2019-2023) */}
      <Section tone="surface" labelledBy="archivio-h">
        <SectionHeading
          id="archivio-h"
          eyebrow="Archivio storico"
          title="Il percorso a La Sella di Pitino (2019–2023)"
          intro="Tappi precedenti più significative legate alla gestione della cucina del ristorante La Sella di Pitino di San Severino Marche, utili per documentare la continuità e il radicamento della chef sul territorio."
        />
        <div className="mt-10 grid gap-8 text-[16px] leading-relaxed text-muted">
          <div>
            <h3 className="font-display text-[22px] text-ink">Tartufo tutto l’anno nelle Marche (giugno 2023)</h3>
            <p className="mt-2">
              Coinvolta nel progetto regionale promosso da ATIM e Varnelli, la chef ha preso parte alla cena collettiva “A cena con il Tuber aestivum” presso l’Abbazia di Sant’Urbano insieme ad altri chef maceratesi, tra cui Rodrigo Aleandri Staffolani (Misidia), Mirko Pezzanesi (Il Casolare dei Segreti) e Diego Ciciliani (Lo Smeraldo).
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Cena di tartufo a Casa Marche – Macerata (9 marzo 2023)</h3>
            <p className="mt-2">
              Serata a numero chiuso (massimo 30 partecipanti) organizzata da Mymarca presso Casa Marche con menù dedicato al tartufo in abbinamento ai vini PROVIMA.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Accademia Italiana della Cucina (ottobre 2022)</h3>
            <p className="mt-2">
              Il ristorante La Sella di Pitino (di Stefano della Mora, con Michela Domizi in cucina) è recensito sul periodico Civiltà della Tavola (n. 352) con valutazione 7,3.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Waveco – Innovazione in cucina (2020)</h3>
            <p className="mt-2">
              Intervistata dal blog aziendale di Waveco nell’agosto 2020 sull’evoluzione della ristorazione post-pandemia e citata tra gli chef del team con la creazione “Coniglio Slow Food”.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Palazzo Gentili – San Severino Marche (maggio–giugno 2019)</h3>
            <p className="mt-2">
              Protagonista della serata conclusiva della rassegna di alta cucina “Venerdì di gusto” al fianco dello chef Citeroni (Osteria Ophis, già premiato da L’Espresso e Gambero Rosso), in un calendario che ha visto ospiti anche gli chef Recanati e Biagiola.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[22px] text-ink">Le Donne del Vino nelle Marche</h3>
            <p className="mt-2">
              La Sella di Pitino ha ospitato una tappa dell’iniziativa dedicata alle donne del vino marchigiane, riportata da Il Resto del Carlino.
            </p>
          </div>
        </div>
      </Section>

      {/* Note editoriali */}
      <Section labelledBy="note-h">
        <SectionHeading
          id="note-h"
          eyebrow="Note editoriali"
          title="Verifiche consigliate prima della pubblicazione"
          intro="Quattro dettagli che dalle fonti pubbliche risultano incompleti o da confermare direttamente con la chef."
        />
        <div className="mt-10 grid gap-6 text-[16px] leading-relaxed text-muted">
          <div>
            <h3 className="font-display text-[20px] text-ink">Ruolo attuale al Garden Bistrot NaturaSì di Corridonia</h3>
            <p className="mt-2">
              Dopo l’anteprima del marzo 2026 e la ricerca di personale per un’apertura prevista a novembre, alcuni blog e portali locali hanno riportato l’inaugurazione del Garden Bistrot NaturaSì presso il Corridomnia Shopping Park (via Mattei 177), senza però nominare direttamente la chef negli estratti di apertura. Conviene confermare con Michela Domizi la data esatta di avvio e la qualifica precisa da esporre in homepage.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[20px] text-ink">Dettaglio della partecipazione a Onda d’Arte (2025)</h3>
            <p className="mt-2">
              I programmi pubblici confermano la presenza di Michela Domizi, ma non specificano il titolo dell’intervento o del menù presentato: può essere arricchito con una riga descrittiva fornita dalla chef.
            </p>
          </div>
          <div>
            <h3 className="font-display text-[20px] text-ink">Omissione dei dati amministrativi dell’evento di Venezia</h3>
            <p className="mt-2">
              Nel decreto pubblico AMAP sono riportati dettagli fiscali e contabili (numero fattura, regime forfettario, compenso di € 800,00, CIG e Partita IVA). Sul sito ufficiale conviene mantenere esclusivamente il contesto istituzionale, la data e la sede (Casa Cinema Giovani).
            </p>
          </div>
          <div>
            <h3 className="font-display text-[20px] text-ink">Datazione di due voci minori</h3>
            <p className="mt-2">
              È utile integrare l’anno esatto della tappa di Le Donne del Vino a La Sella di Pitino e le date di pubblicazione dei video Molinos del Duero, così come verificare l’eventuale aggiunta di immagini ufficiali dei piatti e dei crediti fotografici di ogni evento.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
