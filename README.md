# Travel Pocket

PWA italiana per documenti di viaggio offline. Specifica: [MASTER.md](MASTER.md). Versione di sviluppo 0.1.0.

## Sviluppo
Node.js 24 LTS; `npm install`, `npm run dev`, `npm run build`. GitHub Actions esegue build e deploy. Finché manca il lockfile la CI usa npm install; passare a npm ci dopo averlo versionato.

## Privacy
Non caricare documenti, backup o dati reali nel repository. L'app usa IndexedDB locale. Questa versione non è ancora pronta per uso in viaggio: allegati, backup e cache offline non implementati.
