// Tutti i testi, i dati e i segnaposto del sito vivono qui. Inizia da questo file.
// I segnaposto visibili hanno la forma [DA FORNIRE: ...] e vanno sostituiti con i dati reali.

// ---------------------------------------------------------------------------
// Fotografie. Le schede sono vuote: ogni voce ha `src: null` e `label`.
// Per aggiungere una foto, mettila in public/images/ con un nome chiaro e
// scrivi il percorso in `src` (es. '/images/chef-ritratto.jpg').
// Finché `src` resta null, il sito mostra il segnaposto [DA FORNIRE: foto ...].

export type SiteImage = { src: string | null; label: string }

export const IMAGES = {
  hero: { src: null, label: 'foto della chef in cucina' },
  ritratto: { src: null, label: 'ritratto di Chef Michela Domizi' },
  piatto: { src: null, label: 'tortellini di caccia, zafferano di Matelica e tartufo nero' },
  filosofia: { src: null, label: 'prodotti di stagione delle Marche' },
  filosofia2: { src: null, label: 'piccoli produttori locali al lavoro' },
  cenaPrivata: { src: null, label: 'cena privata a domicilio' },
  catering: { src: null, label: 'evento e catering d’autore' },
  cookingClass: { src: null, label: 'cooking class' },
  showcooking: { src: null, label: 'showcooking' },
  quattroMani: { src: null, label: 'cena a quattro mani' },
  chefPrivato: { src: null, label: 'chef privato a domicilio' },
  consulenza: { src: null, label: 'consulenza per ristoranti' },
  ambassador: { src: null, label: 'chef ambassador dell’Università del Territorio Marchigiano' },
  marche: { src: null, label: 'paesaggio delle Marche' },
  biografia: { src: null, label: 'la chef al lavoro' },
} as const satisfies Record<string, SiteImage>

export type ImageKey = keyof typeof IMAGES

// ---------------------------------------------------------------------------
// La chef

const PHONE_PLACEHOLDER = '[DA FORNIRE: numero di telefono/WhatsApp]'

export const SITE = {
  name: 'Chef Michela Domizi',
  wordmark: 'Michela Domizi',
  tagline: 'Chef e consulente culinaria marchigiana',
  area: 'Macerata e Civitanova Marche, Marche, Italia',
  address: ['Macerata e Civitanova Marche', 'Marche, Italia'],
  phone: PHONE_PLACEHOLDER,
  phoneHref: null as string | null,
  whatsapp: PHONE_PLACEHOLDER,
  email: 'ciao@micheladomizi.com',
  vat: '[DA FORNIRE: P.IVA]',
  socials: [] as { label: string; href: string }[],
}

export const HERO = {
  titleLines: ['Cucina rurale', 'contemporanea'],
  eyebrow: 'Chef Michela Domizi · Marche',
}

export const NAV = {
  menu: 'Menu',
  contacts: 'Contatti',
  booking: 'Preventivo',
  place: 'Marche · Italia',
  links: [
    { to: '/', label: 'Home', image: 'hero' as ImageKey },
    { to: '/biografia', label: 'Biografia', image: 'ritratto' as ImageKey },
    { to: '/servizi', label: 'Servizi', image: 'chefPrivato' as ImageKey },
    { to: '/filosofia', label: 'Filosofia', image: 'filosofia' as ImageKey },
    { to: '/eventi', label: 'Eventi', image: 'catering' as ImageKey },
    { to: '/esperienze', label: 'Esperienze', image: 'cookingClass' as ImageKey },
    { to: '/pacchetti', label: 'Pacchetti', image: 'cenaPrivata' as ImageKey },
    { to: '/contatti', label: 'Contatti', image: 'marche' as ImageKey },
  ],
}

// ---------------------------------------------------------------------------
// Barra di richiesta rapida (nella hero) → /preventivo con i valori preselezionati

export const REQUEST_BAR = {
  service: 'Servizio',
  servicePlaceholder: 'Scegli il servizio',
  date: 'Data evento',
  datePlaceholder: 'Scegli una data',
  guests: 'Ospiti',
  guestsPlaceholder: 'Numero di ospiti',
  submit: 'Richiedi preventivo',
}

// ---------------------------------------------------------------------------
// Servizi (/servizi e /servizi/[slug]). Nessun prezzo: sono tutti su richiesta.

export type Service = {
  slug: string
  name: string
  kind: string
  image: ImageKey
  short: string
  description: string[]
  includes: string[]
  forWho: string
}

export const SERVICES: Service[] = [
  {
    slug: 'chef-privato',
    name: 'Chef Privato a Domicilio',
    kind: 'Cene private e piccole occasioni',
    image: 'chefPrivato',
    short: 'Cucino a casa tua, con i prodotti delle Marche e il menù che costruiamo insieme.',
    description: [
      'Porto la mia cucina a casa tua: una cena per due, un pranzo in famiglia o una serata con gli amici. Scegliamo insieme il menù, nel rispetto della stagione e di chi siede a tavola.',
      'La spesa parte dai piccoli produttori locali. Io arrivo, cucino e servo; tu pensi solo a goderti la serata.',
    ],
    includes: ['Menù su misura, costruito con te', 'Scelta dei produttori e spesa', 'Preparazione, impiattamento e servizio a domicilio', 'Riordino della cucina a fine pasto'],
    forWho: 'Coppie, famiglie, gruppi di amici, piccole ricorrenze.',
  },
  {
    slug: 'consulenza-ristorazione',
    name: 'Consulenza per Ristoranti',
    kind: 'Ristorazione e formazioni',
    image: 'consulenza',
    short: 'Supporto ristoranti, trattorie e brigate su menù, materie prime e organizzazione di cucina.',
    description: [
      'Affianco ristoratori e brigate che vogliono tornare alla cucina rurale contemporanea: materie prime vere, stagionalità e una carta che racconta il territorio.',
      'Il lavoro parte dall’ascolto del locale e dei suoi fornitori, poi tocca il menù, i costi e la formazione di chi sta in cucina.',
    ],
    includes: ['Analisi della cucina e della carta attuale', 'Nuovo menù legato alla stagione', 'Ricerca e selezione dei produttori locali', 'Formazione della brigata in cucina'],
    forWho: 'Ristoranti, trattorie, agriturismi e giovani cuochi.',
  },
  {
    slug: 'chef-ambassador',
    name: 'Chef Ambassador',
    kind: 'Università del Territorio Marchigiano',
    image: 'ambassador',
    short: 'Rappresento l’Università del Territorio Marchigiano per promuovere i prodotti e la cultura del cibo delle Marche.',
    description: [
      'Come Chef Ambassador dell’Università del Territorio Marchigiano porto la cucina marchigiana fuori dai confini della regione: incontri, dimostrazioni ed eventi dedicati ai prodotti del territorio.',
      'Una cucina fatta di memoria rurale, di stagioni e di piccoli produttori, raccontata con piatti contemporanei.',
    ],
    includes: ['Incontri e dimostrazioni di cucina', 'Promozione dei prodotti marchigiani', 'Collaborazioni con enti e aziende del territorio'],
    forWho: 'Enti, aziende, fiere ed eventi legati al territorio marchigiano.',
  },
  {
    slug: 'eventi',
    name: 'Eventi e Catering',
    kind: 'Eventi privati e aziendali',
    image: 'catering',
    short: 'Catering d’autore per matrimoni, eventi aziendali e feste private.',
    description: [
      'Porto la cucina rurale contemporanea a eventi di ogni misura: dal ricevimento intimo alla cena aziendale. Ogni proposta nasce dal territorio e dalla stagione.',
      'Cene private a domicilio ed eventi con catering sono costruiti su misura, dalla scelta dei prodotti al servizio a tavola.',
    ],
    includes: ['Proposta di menù su misura', 'Coordinamento con i produttori locali', 'Preparazione e servizio in loco', 'Sopralluogo e organizzazione condivisa'],
    forWho: 'Aziende, coppie, famiglie e associazioni.',
  },
]

// ---------------------------------------------------------------------------
// Filosofia del gusto (/filosofia)

export const PHILOSOPHY = {
  eyebrow: 'La filosofia del gusto',
  title: 'La terra prima di tutto, la chimica mai.',
  body: [
    'Cucina rurale contemporanea delle Marche: tengo la memoria della campagna e la porto nel piatto di oggi. Ogni ricetta parte da ciò che la stagione offre e da chi lo coltiva.',
    'Rifiuto la chimica industriale. Scelgo stagionalità biologica, piccoli produttori locali e filiera corta. Il piatto identitario è un esempio: tortellini di caccia, zafferano di Matelica e tartufo nero.',
    'Il cibo è anche etica: rispetto per chi lavora la terra, per gli animali e per chi siede a tavola.',
  ],
  stats: [
    { value: '4', label: 'stagioni: il menù cambia con il raccolto' },
    { value: '1 a 1', label: 'con i piccoli produttori locali' },
    { value: 'Km 0', label: 'filiera corta e tracciabile' },
    { value: '0', label: 'chimica industriale in cucina' },
  ],
  image: 'filosofia' as ImageKey,
  image2: 'filosofia2' as ImageKey,
  dish: {
    title: 'Il piatto identitario',
    name: 'Tortellini di caccia, zafferano di Matelica e tartufo nero',
    body: 'Pasta tirata a mano, ripieno di caccia delle colline marchigiane, zafferano di Matelica e tartufo nero. È il piatto che racconta la mia cucina: memoria rurale, prodotti del territorio e stagionalità.',
    image: 'piatto' as ImageKey,
  },
}

// ---------------------------------------------------------------------------
// Home

export const HOME = {
  about: {
    eyebrow: 'Chi è la chef',
    title: 'Cucina rurale contemporanea delle Marche, senza scorciatoie.',
    body: [
      'Chef Michela Domizi è nata nel 1976 a Civitanova Marche. Autodidatta, oltre 30 anni di esperienza in cucina, oggi è Chef Ambassador dell’Università del Territorio Marchigiano.',
      'La sua cucina parte dalla memoria rurale: stagionalità biologica, piccoli produttori locali e nessuna chimica industriale. Il piatto identitario sono i tortellini di caccia, zafferano di Matelica e tartufo nero.',
    ],
    cta: 'Leggi la biografia',
    stats: [
      { value: '30+', label: 'anni di esperienza' },
      { value: '4', label: 'aree di servizio' },
      { value: '2', label: 'province servite' },
      { value: '100%', label: 'materie prime locali' },
    ],
  },
  services: {
    eyebrow: 'Servizi',
    title: 'Come posso cucinare per te',
    intro: 'Tre modi per lavorare insieme: a casa tua, dentro il tuo ristorante o come ambasciatrice del territorio.',
    cta: 'Tutti i servizi',
  },
  philosophy: { eyebrow: 'La filosofia del gusto', title: 'Stagioni, produttori, territorio', cta: 'Scopri la filosofia' },
  events: { eyebrow: 'Eventi e cene', title: 'Due modi per stare a tavola', cta: 'Tutti gli eventi' },
  experiences: { eyebrow: 'Format ed esperienze', title: 'Esperienze su misura', cta: 'Tutte le esperienze' },
  packages: { eyebrow: 'Pacchetti', title: 'Tre percorsi, un preventivo su misura', cta: 'Tutti i pacchetti' },
  arrival: { eyebrow: 'Dove lavoro', title: 'Dove lavoro', cta: 'Contatti e zona' },
}

// ---------------------------------------------------------------------------
// Biografia (/biografia)

export const BIO = {
  eyebrow: 'Biografia',
  title: 'Oltre 30 anni di cucina, una vita nelle Marche.',
  intro: 'Chef Michela Domizi è nata nel 1976 a Civitanova Marche. Oltre 30 anni di esperienza in cucina, tutti da autodidatta. Oggi è Chef Ambassador dell’Università del Territorio Marchigiano.',
  image: 'ritratto' as ImageKey,
  image2: 'biografia' as ImageKey,
  timeline: [
    { year: '1976', title: 'Civitanova Marche', body: 'Nasco nel 1976 a Civitanova Marche, sulla costa adriatica. La cucina di casa e la memoria rurale delle colline sono il primo libro di ricette.' },
    { year: 'Anni ’90', title: 'Bar e marketing', body: 'Lavoro nel mondo dei bar e del marketing. Sono anni di contatto con il pubblico e con i prodotti del territorio, lontani ma non troppo dalla cucina.' },
    { year: '2013', title: 'La Sella di Pitino', body: 'Nel 2013 arrivo a La Sella di Pitino, tra le colline. È qui che la cucina rurale contemporanea diventa il mio linguaggio.' },
    { year: 'Oggi', title: 'Chef Ambassador', body: 'Oggi sono chef autodidatta e Chef Ambassador dell’Università del Territorio Marchigiano. Lavoro tra Macerata e Civitanova Marche e porto la cucina marchigiana anche fuori regione.' },
  ],
  dishTitle: 'Il piatto identitario',
  dish: 'Tortellini di caccia, zafferano di Matelica e tartufo nero: la memoria rurale delle Marche in un piatto contemporaneo.',
}

// ---------------------------------------------------------------------------
// Eventi (/eventi): formati di evento e cooking class

export type EventFormat = {
  id: string
  name: string
  kind: string
  image: ImageKey
  detail: ImageKey
  description: string
  includes: string[]
}

export const EVENT_FORMATS: EventFormat[] = [
  {
    id: 'cene-private',
    name: 'Cene Private a Domicilio',
    kind: 'A casa tua · su richiesta',
    image: 'cenaPrivata',
    detail: 'piatto',
    description: 'Una cena privata nella tua casa, cucinata da me con i prodotti delle Marche. Il menù nasce da un confronto con te: stagione, gusti e occasione. Io porto la cucina, tu la tavola.',
    includes: ['Menù su misura', 'Spesa dai piccoli produttori locali', 'Cucina e servizio a domicilio'],
  },
  {
    id: 'catering-eventi',
    name: 'Eventi e Catering d’autore',
    kind: 'Aziende, matrimoni, feste',
    image: 'catering',
    detail: 'showcooking',
    description: 'Catering d’autore per eventi aziendali, matrimoni e feste private. Ogni proposta racconta il territorio: cucina rurale contemporanea, materie prime stagionali e cura del servizio.',
    includes: ['Proposta di menù su misura', 'Coordinamento dei produttori', 'Preparazione e servizio in loco'],
  },
]

export const COOKING_CLASSES: { id: string; name: string; image: ImageKey; duration: string; description: string }[] = [
  {
    id: 'cooking-class',
    name: 'Cooking Class e Team Building',
    image: 'cookingClass',
    duration: 'Durata da concordare',
    description: 'Lezione di cucina marchigiana con pasta fatta a mano e prodotti di stagione. Adatta anche ai gruppi aziendali come attività di team building.',
  },
  {
    id: 'showcooking',
    name: 'Showcooking',
    image: 'showcooking',
    duration: 'Durata da concordare',
    description: 'Dimostrazione dal vivo davanti al pubblico: dalla materia prima al piatto finito, con racconto dei produttori e del territorio.',
  },
  {
    id: 'quattro-mani',
    name: 'Cena a quattro mani',
    image: 'quattroMani',
    duration: 'Una serata',
    description: 'Una cena a quattro mani con un altro chef: due cucine che si incontrano in un menù condiviso.',
  },
]

// ---------------------------------------------------------------------------
// Esperienze (/esperienze). Tutte su richiesta: nessun prezzo.

export const EXPERIENCE_CATEGORIES = ['Tutte', 'Cene', 'Corsi', 'Aziende', 'Collaborazioni'] as const

export type Experience = {
  id: string
  name: string
  category: Exclude<(typeof EXPERIENCE_CATEGORIES)[number], 'Tutte'>
  image: ImageKey
  duration: string
  price: string
  description: string
  serviceSlug: string
}

export const EXPERIENCES: Experience[] = [
  { id: 'cena-degustazione', name: 'Cena degustazione', category: 'Cene', image: 'cenaPrivata', duration: 'Una serata', price: 'Su richiesta', serviceSlug: 'chef-privato', description: 'Un menù a portate dedicato alla cucina rurale contemporanea delle Marche, costruito con i prodotti della stagione.' },
  { id: 'cooking-class', name: 'Cooking Class e Team Building', category: 'Corsi', image: 'cookingClass', duration: 'Durata da concordare', price: 'Su richiesta', serviceSlug: 'eventi', description: 'Pasta fatta a mano, prodotti locali e memoria rurale: una lezione per imparare facendo, anche con la tua squadra di lavoro.' },
  { id: 'showcooking', name: 'Showcooking', category: 'Aziende', image: 'showcooking', duration: 'Durata da concordare', price: 'Su richiesta', serviceSlug: 'eventi', description: 'Cucino dal vivo davanti agli ospiti e racconto i produttori e il territorio, dalla materia prima al piatto finito.' },
  { id: 'cena-quattro-mani', name: 'Cena a quattro mani', category: 'Collaborazioni', image: 'quattroMani', duration: 'Una serata', price: 'Su richiesta', serviceSlug: 'chef-privato', description: 'Insieme a un altro chef per un menù condiviso: due cucine, due storie, una sola tavola.' },
]

// ---------------------------------------------------------------------------
// Pacchetti (/pacchetti). Nessun codice, nessuno sconto: solo richiesta preventivo.

export type Package = {
  id: string
  name: string
  image: ImageKey
  badge: string
  summary: string
  perks: string[]
  serviceSlug: string
}

export const PACKAGES: Package[] = [
  {
    id: 'cena-privata',
    name: 'Cena Privata',
    image: 'cenaPrivata',
    badge: 'Su richiesta',
    summary: 'Una cena su misura a casa tua, dal menù al servizio in tavola.',
    perks: ['Menù costruito con te', 'Prodotti delle Marche di stagione', 'Cucina e servizio a domicilio'],
    serviceSlug: 'chef-privato',
  },
  {
    id: 'consulenza-strategica',
    name: 'Consulenza Strategica',
    image: 'consulenza',
    badge: 'Su richiesta',
    summary: 'Un percorso per ristoranti e trattorie: carta, materie prime e formazione della brigata.',
    perks: ['Analisi della cucina attuale', 'Nuovo menù di stagione', 'Formazione della brigata'],
    serviceSlug: 'consulenza-ristorazione',
  },
  {
    id: 'evento-aziendale',
    name: 'Evento Aziendale',
    image: 'catering',
    badge: 'Su richiesta',
    summary: 'Catering d’autore e showcooking per cene aziendali, team building e presentazioni.',
    perks: ['Proposta di menù su misura', 'Showcooking o cooking class', 'Coordinamento completo in loco'],
    serviceSlug: 'eventi',
  },
]

// ---------------------------------------------------------------------------
// Recensioni. Struttura pronta: inserisci le recensioni reali.

export const REVIEWS_TITLE = 'Dicono di me'
export const TESTIMONIALS = [
  { quote: '[DA FORNIRE: testo della recensione di un cliente]', name: '[DA FORNIRE: nome cliente]', place: '[DA FORNIRE: città]', stay: '[DA FORNIRE: servizio]' },
  { quote: '[DA FORNIRE: testo della recensione di un cliente]', name: '[DA FORNIRE: nome cliente]', place: '[DA FORNIRE: città]', stay: '[DA FORNIRE: servizio]' },
]

// ---------------------------------------------------------------------------
// Dove lavoro, contatti e FAQ

export const AREAS = [
  { title: 'Macerata', body: 'La mia provincia: cene private, consulenze e lezioni di cucina tra colline e borghi.' },
  { title: 'Civitanova Marche', body: 'La città dove sono nata nel 1976, sulla costa adriatica: cene ed eventi a domicilio.' },
  { title: 'Fermo e Ancona', body: 'Lavoro anche nelle province di Fermo e Ancona, con gli stessi produttori locali.' },
  { title: 'Trasferte', body: 'Per eventi fuori dalle Marche scrivimi: valutiamo insieme modalità e tempi.' },
]

export const CONTACT = {
  subjects: ['Richiesta preventivo', 'Cena privata a domicilio', 'Consulenza per ristoranti', 'Eventi e catering', 'Cooking class e team building', 'Chef Ambassador', 'Altro'],
}

export const FAQ = [
  { q: 'In quali zone lavori?', a: 'Lavoro a Macerata e Civitanova Marche e nelle province di Fermo e Ancona. Per altre zone, compresa una trasferta fuori regione, scrivimi: valutiamo insieme fattibilità e tempi.' },
  { q: 'Come si prenota?', a: 'Compila la richiesta di preventivo su /preventivo con servizio, data e ospiti. Ti rispondo con una proposta e i dettagli. La data è confermata solo quando ti rispondo io, tramite email o WhatsApp.' },
  { q: 'Gestisci allergie e menù speciali?', a: 'Sì. Segnala allergie, intolleranze o scelte alimentari già nella richiesta: costruisco il menù tenendone conto. Per allergie gravi chiedo sempre conferma prima dell’evento.' },
  { q: 'Quanto anticipo serve?', a: 'Nella richiesta puoi indicare da una settimana a un anno prima. Ti confermo la disponibilità per la tua data; per eventi grandi e catering consiglio di scrivere il prima possibile.' },
  { q: 'Il preventivo è gratuito?', a: 'Sì. La richiesta e il preventivo sono gratuiti e senza impegno. Paghi solo se decidi di confermare il servizio.' },
]

export const FOOTER = {
  contactTitle: 'Parliamo del tuo evento',
  contactBody: 'Scrivimi per una cena privata, un evento o una consulenza. Ti rispondo personalmente.',
  legal: '© 2026 Chef Michela Domizi',
  vatLabel: '[DA FORNIRE: P.IVA]',
  privacy: 'Informativa privacy',
  cookie: 'Informativa cookie',
}

// ---------------------------------------------------------------------------
// Modulo di richiesta preventivo (/preventivo)

export const REQUEST_PAGE = {
  title: 'Richiedi un preventivo',
  intro: 'Sei passi, pochi minuti. La richiesta è gratuita e senza impegno.',
  steps: ['Servizio', 'Descrizione', 'Budget', 'Tempistica', 'Contatti', 'Privacy'],
  budget: { min: 300, max: 10000, step: 50 },
  timing: { min: 1, max: 52 },
  confirmTitle: 'Richiesta inviata',
  confirmBody: 'La tua richiesta è arrivata a Chef Michela Domizi. Ti risponderà personalmente via email o WhatsApp con una proposta. La data non è ancora confermata.',
}

// ---------------------------------------------------------------------------
// Legale

export const PRIVACY = {
  title: 'Informativa privacy',
  updated: 'Ultimo aggiornamento: [DA FORNIRE: data]',
  sections: [
    { h: 'Titolare del trattamento', p: 'Chef Michela Domizi · P.IVA [DA FORNIRE: P.IVA] · Macerata e Civitanova Marche, Marche, Italia · ciao@micheladomizi.com · [DA FORNIRE: numero di telefono/WhatsApp].' },
    { h: 'Quali dati raccolgo', p: 'I dati che invii con il modulo di contatto o di richiesta preventivo: nome, email, numero WhatsApp, descrizione della richiesta, budget indicativo, tempistica, data evento e numero di ospiti.' },
    { h: 'Perché li raccolgo', p: 'Solo per rispondere alla tua richiesta e preparare il preventivo. La base giuridica è il consenso che dai con il modulo.' },
    { h: 'Come viaggiano i dati', p: 'Il modulo invia i dati al server del sito, che inoltra il messaggio via email alla chef tramite un servizio di invio email. Il sito non usa database e non crea profili.' },
    { h: 'Per quanto tempo', p: 'Conservo i messaggi il tempo necessario a gestire la richiesta e gli obblighi di legge. [DA FORNIRE: periodo di conservazione].' },
    { h: 'I tuoi diritti', p: 'Puoi chiedere accesso, rettifica o cancellazione dei tuoi dati scrivendo a ciao@micheladomizi.com. Puoi proporre reclamo al Garante per la protezione dei dati personali.' },
  ],
}

export const COOKIE = {
  title: 'Informativa cookie',
  updated: 'Ultimo aggiornamento: [DA FORNIRE: data]',
  sections: [
    { h: 'Cookie tecnici', p: 'Questo sito non usa cookie di profilazione né strumenti di analisi. Usa solo cookie tecnici necessari al funzionamento.' },
    { h: 'Cookie di terze parti', p: 'Il sito carica i caratteri tipografici da Google Fonts. Il browser contatta quel servizio per mostrare i testi. [DA FORNIRE: conferma se vuoi mantenere Google Fonts o caricare i font dal sito].' },
    { h: 'Consenso', p: 'Poiché non ci sono cookie di profilazione, non è richiesto un banner di consenso. Se in futuro aggiungerai strumenti di analisi o marketing, questa informativa va aggiornata.' },
    { h: 'Contatti', p: 'Per chiarimenti scrivi a ciao@micheladomizi.com.' },
  ],
}
