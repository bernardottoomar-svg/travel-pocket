# Travel Pocket — MASTER.md

**Versione obiettivo:** 1.0.0  
**Revisione della specifica:** 1.0 — 15 dicembre 2026  
**Stato:** specifica iniziale; implementazione e collaudo da completare  
**Scadenza:** rilascio e collaudo entro il 19 dicembre 2026

Questo documento è la fonte di riferimento funzionale, tecnica e grafica del progetto. Ogni modifica del perimetro richiede approvazione esplicita. Le scelte implementative qui proposte sono modificabili senza estendere le funzionalità. README.md, CHANGELOG.md e ROADMAP.md devono restare coerenti con il MASTER.

## 1. Obiettivo e perimetro

Travel Pocket è una PWA gratuita, in italiano, installabile su iPhone tramite Safari, per raccogliere, organizzare e consultare prenotazioni e documenti di più viaggi anche senza connessione. Deve essere veloce, semplice e riutilizzabile. Non sostituisce Wanderlog per gli itinerari. Non richiede account nell'app.

Priorità: affidabilità offline, integrità dei documenti, privacy, semplicità, costi nulli. Il primo collaudo reale riguarda il viaggio in Giappone; date, nominativi e documenti effettivi saranno inseriti esclusivamente sul dispositivo o in una cartella privata esterna al repository. Il codice pubblico non deve contenere questi dati, neppure come esempi.

## 2. Funzionalità approvate

### 2.1 Navigazione

Barra inferiore fissa con esattamente tre destinazioni: **Home**, **Archivio**, **Impostazioni**. Le schermate di viaggio, categoria, documento e modifica sono livelli di dettaglio, non ulteriori tab. Pulsante indietro nelle schermate secondarie.

### 2.2 Home

- Elenco viaggi futuri e in corso, ordinati per data di partenza crescente; stato vuoto con invito a creare un viaggio.
- Card: emoji facoltativa, nome, date di partenza e ritorno, passeggeri e numero di documenti.
- Creazione, modifica ed eliminazione del viaggio. Conferma esplicita prima di eliminare viaggio e relativi allegati.
- Tocco sulla card: apertura del dettaglio viaggio.
- Il viaggio è identificato da UUID; date obbligatorie, ritorno non precedente alla partenza; nome non vuoto; elenco passeggeri modificabile.

### 2.3 Dettaglio viaggio

Intestazione con nome e date, griglia delle categorie con icona, nome e conteggio documenti. Categorie iniziali per ogni nuovo viaggio:

| Chiave stabile | Etichetta | Icona indicativa |
| --- | --- | --- |
| flights | Voli | Aereo |
| accommodation | Alloggi | Letto |
| transport | Trasporti | Treno |
| attractions | Attrazioni | Biglietto |
| personal | Documenti personali | Documento identificativo |
| health | Salute e assicurazioni | Scudo con croce |
| other | Altri documenti | Cartella |

È possibile creare categorie personalizzate per il singolo viaggio, con nome non vuoto e non duplicato nello stesso viaggio. Non è prevista una gestione avanzata delle categorie in V1.

### 2.4 Categoria e documenti

- Elenco documenti della categoria con titolo e data facoltativa; stato vuoto chiaro.
- Selezione di uno o più file dall'app File o dal selettore di sistema: PDF, JPG, JPEG, PNG. Titolo iniziale derivato dal nome del file, modificabile.
- Metadati: UUID, viaggio, categoria, titolo, data facoltativa, note facoltative, nome originale, tipo MIME, dimensione in byte, allegato.
- Apertura integrale di PDF (anche multipagina) e immagini offline, con possibilità di ingrandire per leggere testi e QR statici. Un QR statico è visualizzabile offline; eventuali servizi associati al QR possono richiedere connessione.
- Modifica dei metadati, compresa categoria di appartenenza nello stesso viaggio; eliminazione con conferma. Non si introduce modifica del contenuto dei file.
- File non validi o non supportati: messaggio comprensibile; nessun record orfano. In selezioni multiple, segnalare quali file non sono stati salvati.

### 2.5 Archivio

Mostra i viaggi conclusi, ordinati per data di ritorno decrescente. Un viaggio passa in Archivio quando la data locale corrente è successiva alla data di ritorno; nel giorno di ritorno resta in Home. Nessuna duplicazione dei dati: è una vista derivata. Ricalcolo all'apertura, al ritorno in primo piano e dopo modifica delle date. Le stesse funzionalità di consultazione, modifica ed eliminazione restano disponibili.

### 2.6 Impostazioni

Esclusivamente:

1. Esportazione JSON completa.
2. Esportazione JSON del singolo viaggio (selezione del viaggio, incluso se archiviato).
3. Importazione JSON.
4. Spazio occupato: somma dei byte degli allegati locali; eventuale stima browser distinta e indicata come tale.
5. Verifica disponibilità offline: stato effettivo del service worker e della cache essenziale; istruzione per prova in modalità aereo.
6. Versione dell'applicazione.

Nessun login, profilo, sincronizzazione o altra sezione.

## 3. Design e interfaccia

Mobile-first, lingua italiana, contrasto leggibile, font di sistema, niente font remoti o animazioni superflue. Palette proposta:

| Ruolo | Colore |
| --- | --- |
| Sfondo | `#F7F7F5` |
| Superficie card | `#FFFFFF` |
| Testo principale | `#202124` |
| Testo secondario | `#62666C` |
| Bordo | `#E1E3E5` |
| Accento / azione primaria | `#8B1E2D` |
| Testo su accento | `#FFFFFF` |

- Card con bordo leggero, angoli 12–16 px, spaziatura base 8 px, padding 16 px.
- Titoli chiari (24 px circa); testo base 16 px; etichette secondarie 14 px circa.
- Griglia categorie a due colonne su iPhone, adattiva su schermi stretti; conteggi anche a zero.
- Aree di tocco almeno 44 × 44 CSS px; pulsanti primari raggiungibili con una mano; azioni distruttive distinte e non basate sul solo colore.
- Barra inferiore con icona e testo, stato attivo rosso scuro, rispetto delle safe area iOS. Contenuto non coperto dalla barra.
- Form con etichette visibili, errori inline, feedback di salvataggio e conferme di eliminazione. Stati di caricamento e assenza dati espliciti.
- Icone SVG locali o integrate nel bundle; nessuna dipendenza da risorse grafiche esterne.

Schema indicativo delle schermate:

```text
HOME                  DETTAGLIO VIAGGIO         CATEGORIA
Travel Pocket         ← Nome viaggio            ← Voli
I miei viaggi         Date                      + Aggiungi documenti
[ + Nuovo viaggio ]   [Voli 2]  [Alloggi 3]     [Documento 1]
[ Card viaggio ]      [Trasporti] [Attrazioni]   [Documento 2]
[ Card viaggio ]      [Personali] [Salute]      ...
                      [Altri] [Personalizzata]
                      + Nuova categoria
Home | Archivio | Impostazioni (barra fissa)
```

## 4. Architettura tecnica

| Componente | Scelta |
| --- | --- |
| Frontend | React + TypeScript, Vite |
| Stili | CSS semplice, senza framework UI obbligatorio |
| Navigazione | Stato React o hash routing locale; niente server routing |
| Persistenza | IndexedDB, allegati Blob; API centralizzate |
| Offline | Service worker con precache generato in build (proposta: vite-plugin-pwa/Workbox) |
| PDF | PDF.js locale con worker e risorse necessarie incluse nel precache; niente CDN |
| Installazione | Manifest PWA, icone 192/512, apple-touch-icon, display standalone |
| Hosting | GitHub Pages, repository pubblico per il piano gratuito |
| CI/CD | GitHub Actions, build e pubblicazione della sola cartella dist |
| Importazione da PC | Python 3, sola libreria standard, esecuzione locale Windows |

Dipendenze ridotte, versioni risolte dal lockfile npm e build riproducibili tramite `npm ci`. Versione Node LTS compatibile con Vite, uguale in locale e CI. Scelte di libreria da confermare con build e test su iPhone; non cambiano il perimetro funzionale.

### 4.1 Struttura indicativa del repository

```text
travel-pocket/
├── MASTER.md
├── README.md
├── CHANGELOG.md
├── ROADMAP.md
├── .gitignore
├── .github/workflows/deploy.yml
├── package.json
├── package-lock.json
├── vite.config.ts
├── index.html
├── public/
│   └── icons/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles.css
│   ├── components/
│   ├── screens/
│   ├── data/
│   │   ├── types.ts
│   │   ├── db.ts
│   │   └── backup.ts
│   └── lib/
│       ├── dates.ts
│       └── files.ts
└── scripts/
    └── build_trip.py
```

I nomi dei file sono indicativi; evitare componenti e astrazioni non necessari. Non includere cartelle di viaggi reali o backup nel repository. `dist`, `node_modules`, file `.env*`, backup e cartelle locali private vanno esclusi; mantenere comunque tutti i documenti personali fuori dalla working tree. Prima di ogni commit verificare `git status` e i file in staging. `.gitignore` non protegge file già tracciati.

### 4.2 GitHub Pages e PWA

- Branch `main`; Pages con sorgente GitHub Actions; HTTPS.
- Repository suggerito `travel-pocket`; Vite base `/travel-pocket/` (adattare se cambia nome), manifest start_url e scope relativi/coerenti, service worker limitato a tale percorso.
- Workflow: checkout, setup Node, `npm ci`, lint/test disponibili, `npm run build`, upload artefatto dist e deploy Pages. Permessi minimi necessari per pubblicazione.
- Nessun dato personale, segreto, telemetria, servizio cloud o API per i documenti.
- La prima apertura e l'installazione richiedono rete; inizializzare anche dall'icona della schermata Home e attendere che la cache sia pronta prima di partire.

## 5. Modello dati

Versioni separate per applicazione (`1.0.0`), database (`1` iniziale) e schema backup (`1` iniziale). UUID generati con `crypto.randomUUID()` o equivalente affidabile; Python con `uuid.uuid4()`. Date senza orario `YYYY-MM-DD`, interpretate come date civili locali, non via parsing UTC implicito.

| Entità | Campi |
| --- | --- |
| Trip | `id`, `name`, `emoji?`, `startDate`, `endDate`, `passengers: string[]` |
| Category | `id`, `tripId`, `name`, `builtinKey?` (chiave stabile delle categorie di default) |
| Document | `id`, `tripId`, `categoryId`, `title`, `date?`, `notes?`, `fileName`, `mimeType`, `sizeBytes`, `blob` |

- IndexedDB: database `travel-pocket`, object store `trips`, `categories`, `documents`, chiave primaria `id`; indici su `tripId` e, per i documenti, `categoryId`.
- Vincoli applicativi: categorie e documenti appartengono a un viaggio esistente; categoria del documento appartiene allo stesso viaggio; chiavi default uniche per viaggio; conteggi derivati, non memorizzati.
- Operazioni correlate (creazione viaggio e categorie, cancellazioni a cascata, importazione) in transazioni atomiche. Preparare e validare i Blob prima della transazione.
- Non conservare gli allegati in localStorage. Revocare gli object URL dopo l'uso. Non mettere file privati in Cache Storage del service worker.
- Migrazioni IndexedDB additive/non distruttive; nessuna cancellazione automatica del database in caso di aggiornamento o errore.

## 6. Formato JSON di scambio — schema 1

Contratto comune ad app e script Python. Campi facoltativi omessi quando assenti. Il backup contiene viaggi, categorie e documenti, inclusi gli allegati Base64 non prefissati da `data:`. Esempio schematico con un viaggio fittizio, senza allegati; l'esportazione reale include tutte le categorie del viaggio.

```json
{
  "format": "travel-pocket",
  "schemaVersion": 1,
  "scope": "trip",
  "exportedAt": "2026-12-15T08:00:00Z",
  "trips": [
    {
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Viaggio dimostrativo",
      "startDate": "2027-01-10",
      "endDate": "2027-01-12",
      "passengers": []
    }
  ],
  "categories": [
    {"id":"00000000-0000-4000-8000-000000000011","tripId":"00000000-0000-4000-8000-000000000001","name":"Voli","builtinKey":"flights"},
    {"id":"00000000-0000-4000-8000-000000000012","tripId":"00000000-0000-4000-8000-000000000001","name":"Alloggi","builtinKey":"accommodation"},
    {"id":"00000000-0000-4000-8000-000000000013","tripId":"00000000-0000-4000-8000-000000000001","name":"Trasporti","builtinKey":"transport"},
    {"id":"00000000-0000-4000-8000-000000000014","tripId":"00000000-0000-4000-8000-000000000001","name":"Attrazioni","builtinKey":"attractions"},
    {"id":"00000000-0000-4000-8000-000000000015","tripId":"00000000-0000-4000-8000-000000000001","name":"Documenti personali","builtinKey":"personal"},
    {"id":"00000000-0000-4000-8000-000000000016","tripId":"00000000-0000-4000-8000-000000000001","name":"Salute e assicurazioni","builtinKey":"health"},
    {"id":"00000000-0000-4000-8000-000000000017","tripId":"00000000-0000-4000-8000-000000000001","name":"Altri documenti","builtinKey":"other"}
  ],
  "documents": []
}
```

Ogni elemento di `documents` contiene i campi del modello Document, sostituendo `blob` con `dataBase64: string`. `scope` è `trip` per un singolo viaggio o `all` per il backup completo. `exportedAt` è un timestamp ISO 8601 UTC. MIME ammessi: `application/pdf`, `image/jpeg`, `image/png`. Nome file originario preservato.

### 6.1 Esportazione

- Leggere uno snapshot coerente del database; convertire i Blob in Base64, mantenendo metadati e relazioni.
- Produrre file `.json` salvabile/condivisibile tramite le funzionalità di sistema di iPhone; verificare il salvataggio effettivo nell'app File.
- Avviso prima dell'esportazione: il backup contiene dati personali; Base64 non è cifratura. Custodire in luogo sicuro. L'app non invia il backup a servizi esterni.
- Dimensione Base64 circa 33% maggiore dei byte binari, oltre ai metadati; gestione esplicita di errori di memoria o spazio. Nessun limite arbitrario promesso come compatibilità garantita.

### 6.2 Importazione

- Verificare formato/versione/scope, tipi, UUID, unicità, date, campi obbligatori, relazioni, categorie predefinite, MIME, firma dei file e Base64 decodificabile con dimensione corrispondente; rifiutare versioni future non supportate.
- Mostrare risultato della validazione ed eventuali errori prima di scrivere. Nessuna cancellazione o sostituzione implicita di dati esistenti.
- Politica iniziale conservativa proposta: importare tutti i viaggi con ID nuovi; se un viaggio ha ID già presente, saltare l'intero viaggio con relativo riepilogo. Non fondere né sovrascrivere record. Per viaggi nuovi, eventuali collisioni di ID figli con altri viaggi causano rifiuto dell'importazione, senza modifiche. Segnalare possibili duplicati con stesso nome e date ma UUID diversi, chiedendo conferma prima di inserirli.
- Importazione atomica dei viaggi ammessi, riepilogo di importati/saltati/errori. Ripristino completo su archivio vuoto; su archivio non vuoto valgono le stesse regole conservative. Nessuna eliminazione globale automatica.
- Errori di quota o transazione: conservare i dati precedenti e spiegare l'errore.

## 7. Due modalità di caricamento

### 7.1 Da smartphone

Aprire viaggio → categoria → Aggiungi documenti → selezionare uno o più file dal selettore iOS → controllare formato e salvare come Blob in IndexedDB. Nessun upload verso un server. Se il file proviene da un provider cloud, deve essere già disponibile localmente per poterlo selezionare offline.

### 7.2 Da PC Windows

Script `scripts/build_trip.py` eseguito localmente, senza Internet o dipendenze esterne. Esempio di cartella privata **fuori dal repository**:

```text
D:\ViaggiPrivati\Esempio\
├── trip.json
├── Voli\
├── Alloggi\
├── Trasporti\
├── Attrazioni\
├── Documenti personali\
├── Salute e assicurazioni\
├── Altri documenti\
└── Categoria personalizzata\
```

Esempio `trip.json` (UUID stabile, da generare per ogni viaggio):

```json
{
  "id": "00000000-0000-4000-8000-000000000001",
  "name": "Viaggio dimostrativo",
  "emoji": "✈️",
  "startDate": "2027-01-10",
  "endDate": "2027-01-12",
  "passengers": []
}
```

Comando previsto (da implementare):

```powershell
py scripts/build_trip.py "D:\ViaggiPrivati\Esempio" --output "D:\ViaggiPrivati\esempio-backup.json"
```

- Leggere la configurazione; creare sempre le sette categorie standard, anche se vuote; cartelle di primo livello aggiuntive = categorie personalizzate. Leggere i file supportati nelle cartelle di categoria, senza ricorsione nella V1; segnalare sottocartelle o file ignorati.
- Titolo dal nome senza estensione; data e note facoltative compilabili in app. Verificare tipi e integrità; produrre il contratto schema 1.
- ID viaggio stabile nel file di configurazione; ID categorie e documenti derivabili tramite UUIDv5 da ID viaggio e chiave/percorso relativo normalizzato. Non modificare la configurazione senza richiesta.
- Il JSON è un archivio di importazione, non una sincronizzazione incrementale: se il viaggio è già presente, l'app non lo sovrascrive. Per aggiunte successive usare il caricamento diretto nell'app. Conservare il backup prima di eventuale sostituzione manuale.
- Il trasferimento su iPhone avviene mediante un metodo scelto dall'utente, ad esempio AirDrop da un Mac o copia locale tramite strumenti compatibili Windows/iPhone; il file va reso disponibile nell'app File. Non è previsto un servizio di trasferimento dentro Travel Pocket.

## 8. Offline, privacy e limiti

- Precache completo delle risorse di avvio, CSS, JS, icone, manifest e viewer PDF/worker con le risorse ausiliarie necessarie. Verificare che eventuali chunk dinamici o asset grandi non vengano esclusi dal precache.
- Navigazione locale e operazioni IndexedDB devono funzionare senza rete. Nessuna chiamata a CDN; nessuna richiesta di rete per aprire un allegato. Immagini e PDF letti direttamente dai Blob locali.
- Verifica offline: controllare registrazione, controllo della pagina e cache delle risorse essenziali della versione attiva. `navigator.onLine` da solo non prova il funzionamento offline.
- Richiedere `navigator.storage.persist()` quando disponibile; gestire esito negativo o non supportato e usare `navigator.storage.estimate()` come stima, non garanzia.
- Aggiornamenti: nuove risorse versionate e precache completato prima di attivare la nuova versione; evitare attivazioni forzate durante scritture; ricaricare in modo coerente. Non toccare IndexedDB se non per migrazioni necessarie. Non cancellare cache di altre PWA sullo stesso origin.
- I dati restano nell'area di storage dell'app e del relativo origin/contesto di installazione; non presumere che Safari e app installata condividano i dati. Importare e collaudare dall'icona installata. Non cambiare origin senza backup e ripristino.
- Lo storage locale iOS può essere eliminato per pressione di spazio, rimozione dell'app o cancellazione dei dati del sito. La persistenza riduce il rischio ma non garantisce conservazione assoluta. Conservare una copia JSON separata e le stampe dei documenti essenziali.
- L'app non implementa cifratura propria né autenticazione. Proteggere dispositivo e backup. Il sito pubblico distribuisce il codice: solo versioni fidate devono essere pubblicate, poiché il codice in esecuzione può accedere ai dati locali. Non includere dati reali in log, commit, issue, artefatti CI o fixture.

## 9. Esclusioni V1.0

Itinerari, calendario, spese, mappe, notifiche, prenotazioni automatiche, login, account, backend, database remoto, sincronizzazione cloud, integrazioni esterne, OCR, lettura automatica dei QR, condivisione automatica tra dispositivi, funzionalità non approvate. Nessuna funzione di questo elenco va implementata senza approvazione.

## 10. Roadmap di sviluppo

Obiettivo operativo: completare il codice essenziale e pubblicarlo entro il 18 dicembre, mantenendo il 19 dicembre per prove reali e correzioni. Stima di pianificazione, non garanzia di completamento.

| Fase | Data obiettivo | Deliverable / verifica |
| --- | --- | --- |
| 0 — Avvio | 15/12 | MASTER, repository, ambiente Windows, scaffold Vite e prima build |
| 1 — Struttura e storage | 15–16/12 | UI tre tab, CRUD viaggi, categorie, archivio, IndexedDB |
| 2 — Documenti | 16/12 | Selezione multipla, Blob, metadati, apertura PDF e immagini |
| 3 — Backup | 17/12 | JSON schema 1, import/export, duplicati, script Python |
| 4 — PWA e deploy | 17–18/12 | Manifest, icone, cache, storage persistente, Pages, verifica offline |
| 5 — Collaudo | 18–19/12 | Prove su iPhone installato e secondo dispositivo, correzioni, backup e tag v1.0.0 |

Testare build e funzioni a ogni fase. In caso di difficoltà, ridurre complessità implementativa, non eliminare requisiti approvati in modo implicito. Se un criterio non è soddisfatto, indicarlo e non dichiarare la V1 completata.

## 11. Criteri di accettazione V1.0

Tutti inizialmente da verificare. Testare con dati fittizi prima dei documenti reali, poi collaudare l'archivio privato del viaggio sull'iPhone.

- [ ] 1. Installazione da Safari: Aggiungi a schermata Home, avvio standalone e icona corretta.
- [ ] 2. Creazione di almeno due viaggi, modifica di date/passeggeri, categorie predefinite e personalizzate; eliminazioni confermate.
- [ ] 3. Caricamento multiplo di PDF e immagini da iPhone, conteggi corretti, modifica ed eliminazione dei documenti.
- [ ] 4. Generazione JSON con lo script Python da cartelle locali Windows, anche senza Internet.
- [ ] 5. Importazione completa del viaggio; allegati leggibili, ID e relazioni validi; reimportazione senza sovrascrittura; JSON corrotto rifiutato senza perdita dati.
- [ ] 6. Modalità aereo con Wi-Fi spento: chiudere l'app e riaprirla dall'icona; navigare, aprire PDF multipagina e immagini, ingrandire QR statici; creare/modificare viaggio, aggiungere file locale, importare/esportare JSON e riaprire dopo un riavvio del dispositivo.
- [ ] 7. Esportare archivio completo e ripristinarlo su installazione separata vuota, verificando conteggi, metadati e contenuti (non cancellare l'unica copia per il test).
- [ ] 8. Trasferire il backup singolo su secondo dispositivo e consultarlo offline senza account nell'app.
- [ ] 9. Pubblicare un aggiornamento di prova, ricaricare e riaprire offline; tutti i viaggi e Blob precedenti restano leggibili.
- [ ] 10. Viaggi con ritorno passato in Archivio; ritorno oggi in Home; modificare data e verificare lo spostamento automatico e tutte le funzioni dell'archivio.

Ulteriori controlli trasversali: validazione form, errori spazio, backup con documenti di dimensioni realistiche, nessuna richiesta esterna per allegati, nessun dato privato nel repository, cache viewer completa e leggibilità su iPhone. Registrare esiti e difetti in ROADMAP/CHANGELOG senza dati personali.

## 12. Metodo di lavoro e versionamento

- Prima di modificare codice esistente, leggere file e stato del repository. Non sovrascrivere lavoro non verificato.
- Una fase o modifica coerente per commit, con istruzioni precise: file, comandi, prova attesa. Evitare commit di file personali, verificare diff e staging.
- README: installazione, comandi sviluppo/build, deploy, uso offline, backup, script PC, limiti e privacy.
- CHANGELOG: modifiche reali e correzioni per versione. ROADMAP: fasi, stato e test mancanti. MASTER: requisiti e decisioni approvate.
- Comandi standard: `npm install` durante configurazione dipendenze, `npm ci` in CI, `npm run dev`, `npm run build`, `npm run preview`, `npm run lint` se configurato. La prova PWA va fatta su build production/Pages, non dedotta dal solo dev server.
- Versione visibile in Impostazioni; allineare package.json, release e changelog. Tag `v1.0.0` solo dopo criteri di accettazione superati.

## 13. Riferimenti tecnici ufficiali

- Vite: https://vite.dev/guide/
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- IndexedDB: https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API
- Storage API: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API
- PDF.js: https://mozilla.github.io/pdf.js/
- Vite PWA: https://vite-pwa-org.netlify.app/

Fine specifica.
