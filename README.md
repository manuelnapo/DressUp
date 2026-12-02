# DressUp — Virtual Try-On Atelier

**DressUp** è una web app **mobile-first** di *virtual try-on* e gestione del guardaroba digitale. Permette di provare virtualmente i propri capi su una foto a figura intera, combinare più strati, sperimentare diverse condizioni di luce e salvare gli outfit migliori nel proprio lookbook personale.

---

## L'esperienza in 4 viste

| Vista | Cosa offre |
| :--- | :--- |
| **Camerino** | Specchio virtuale interattivo con scansione neurale simulata, modalità *Combina* multi-capo, filtri luce (*Studio*, *Calda*, *Sera*), zoom e *Fit Pins* sui dettagli sartoriali. |
| **Armadio** | Catalogo personale ricercabile e filtrabile per categoria/stagione, con registrazione di nuovi capi (da asset studio o foto personalizzata) e tracciamento degli indossamenti. |
| **Lookbook** | Archivio degli outfit salvati e look editoriali filtrabili per occasione (*Lavoro & Smart*, *Casual Chic*, *Serata*, *Weekend*), riapribili o modificabili nel camerino. |
| **Profilo** | Gestione della foto base (personale o demo) e calibrazione biometrica (*altezza*, *taglia*, *silhouette*, *guida posa*). |

---

## Stack e Architettura

- **Zero build, avvio immediato**: Single Page Application in **HTML5**, **Tailwind CSS** (via CDN) e **Vanilla JavaScript** modulare, compatibile anche con apertura diretta da `file://`.
- **Motore & Stato**: routing hash-based (`js/app.js`), persistenza locale tramite `localStorage` (`js/state.js`) e compositing dinamico dei look (`js/tryon-engine.js`, `js/assets-data.js`).
- **Controlli Demo integrati**: pannello notifiche con registro attività, reset istantaneo della demo (*Ripristina Demo*) o avvio da zero (*Inizia da Zero*).

---

## Struttura del progetto

```text
├── index.html          # Shell mobile-first, app bar, navigazione e modali
├── css/app.css         # Animazioni (scan beam, filtri luce, transizioni)
├── js/
│   ├── app.js          # Router SPA, navbar, toast e gestione modali
│   ├── state.js        # Stato centralizzato e persistenza localStorage
│   ├── assets-data.js  # Catalogo capi, look, combinazioni e fit pins
│   ├── tryon-engine.js # Motore di risoluzione outfit e animazione try-on
│   └── views/          # Viste: camerino.js, armadio.js, lookbook.js, profilo.js
└── assets/             # Immagini studio dei capi e dei look full-body
```

---

## Avvio rapido

Apri `index.html` direttamente nel browser oppure servi la cartella con un qualsiasi server statico locale.
