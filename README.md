# Chef Michela Domizi — sito vetrina

Sito vetrina per Chef Michela Domizi, chef e consulente culinaria marchigiana:
cucina rurale contemporanea delle Marche, chef privato a domicilio, consulenza
per ristoranti, eventi e catering tra Macerata e Civitanova Marche.

## Rotte

- `/` home a sezioni (hero con barra richiesta rapida, chi è la chef, servizi, filosofia, eventi, esperienze, recensione, pacchetti, dove lavoro)
- `/biografia`, `/filosofia`, `/servizi`, `/servizi/[slug]`, `/eventi`, `/esperienze`, `/pacchetti`
- `/contatti` (recapiti, mappa delle Marche, modulo, FAQ)
- `/preventivo` (modulo in 6 passi: servizio, descrizione, budget 300–10.000 €, tempistica 1 settimana–1 anno, contatti, privacy)
- `/privacy`, `/cookie`, pagina 404

## Avvio

```sh
bun install
bun run dev        # http://localhost:5315 (Vite + Worker)
bun run build      # dist/client + dist/chef_michela_domizi/index.js
bun run typecheck
```

## Testi, dati e immagini

- **`src/content.ts`** contiene tutti i testi, i servizi, i pacchetti, le FAQ e i segnaposto.
- I segnaposto visibili hanno la forma `[DA FORNIRE: ...]`: numero di telefono/WhatsApp, P.IVA, recensioni, date delle informative legali.
- **Le schede fotografiche sono vuote.** In `IMAGES` ogni voce ha `src: null` e `label`: il sito mostra `[DA FORNIRE: foto — ...]`. Per aggiungere una foto, mettila in `public/images/` con un nome chiaro (es. `chef-ritratto.jpg`) e scrivi il percorso in `src`.
- Le pagine sono in `src/pages/`, le rotte in `src/App.tsx`.

## Prima della pubblicazione

Dati da fornire, da cercare come `[DA FORNIRE: ...]` in `src/content.ts`:

- numero di telefono/WhatsApp;
- P.IVA;
- testo, nome, città e servizio delle due recensioni;
- data di aggiornamento di privacy e cookie;
- periodo di conservazione dei dati;
- conferma se mantenere Google Fonts o caricare i font dal sito.

Altri passi:

- aggiungere le foto in `public/images/` e compilare `src` in `IMAGES`;
- impostare i secret del Worker per l'invio email (`RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`).

## Invio email (modulo `/preventivo` e `/contatti`)

Il Worker (`src/worker/index.ts`) espone `POST /api/contact`. L'endpoint convalida i dati e invia una email reale alla chef con l'API di [Resend](https://resend.com). La logica comune sta in `src/server/contact.ts`.

1. Crea un account su Resend e una chiave API.
2. Copia `.env.example` in `.env` e inserisci `RESEND_API_KEY` per lo sviluppo locale. `.env` è escluso da Git.
3. In produzione imposta i secret sul Worker:
   ```sh
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_TO
   npx wrangler secret put CONTACT_FROM
   ```
   `CONTACT_TO` è il destinatario (default `ciao@micheladomizi.com`). `CONTACT_FROM` deve essere un mittente verificato su Resend (per i test va bene `onboarding@resend.dev`).

Se la chiave manca o l'invio fallisce, l'endpoint risponde con un errore (503/502) e il modulo mostra il messaggio: nessuna schermata di successo e i dati restano nel modulo. Nessun dato viene salvato in un database.

## Deploy su Cloudflare Workers e Freebuff Sites

Dopo `bun run build`, pubblica la cartella con `deploy.json` (punta a `dist/client` e `dist/chef_michela_domizi/index.js`).

## Deploy su Vercel

Il progetto è pronto anche per Vercel:

- `vercel.json` imposta il comando di build `npm run build:vercel` e la cartella di output `dist/client`;
- `vite.vercel.config.ts` compila il solo sito statico (senza plugin Cloudflare);
- la rotta `/api/contact` gira come funzione serverless in `api/contact.ts`, che usa la stessa logica di `src/server/contact.ts`.

Passi:

1. In Vercel importa il repository `Facilissimoweb/chef-michela-domizi`, branch `main`, Root Directory `.`. Se il progetto Vercel punta a un altro repository con nome simile, scollegalo e importa quello giusto.
2. In Settings → Environment Variables imposta `RESEND_API_KEY`, `CONTACT_TO` e `CONTACT_FROM` (gli stessi valori del Worker).
3. Avvia il deploy. Senza `RESEND_API_KEY` il modulo risponde 503 e mostra un errore: nessun falso successo.
