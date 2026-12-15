import { useState } from 'react';
const tabs = ['Home','Archivio','Impostazioni'] as const;
export default function App() {
 const [tab,setTab] = useState<(typeof tabs)[number]>('Home');
 return <><header>Travel Pocket</header><main><h1>{tab === 'Home' ? 'I miei viaggi' : tab}</h1><p>{tab === 'Home' ? 'Nessun viaggio presente.' : tab === 'Archivio' ? 'Nessun viaggio concluso.' : 'Versione di sviluppo 0.1.0'}</p><p className="muted">Struttura iniziale — funzionalità in sviluppo.</p></main><nav aria-label="Navigazione principale">{tabs.map(t=><button key={t} aria-current={tab===t?'page':undefined} onClick={()=>setTab(t)}>{t}</button>)}</nav></>;
}
