# 💾 Project Inspector — Floppy Edition

> *Un analizzatore di `package.json` con estetica brutale anni '80/'90, ispirato al Commodore 64.*

```
**** PROJECT INSPECTOR V1 ****
64K RAM SYSTEM. PRONTO.

READY. █
```

## Cos'è

**Project Inspector** è una web app che analizza il tuo `package.json` e ti restituisce:

- **Tipo di progetto** — Next.js, React SPA + Vite, React SPA generico, Node/JS
- **Stack rilevato** — framework, bundler, TypeScript
- **Warning** — script mancanti (test, lint)
- **Suggerimenti** — best practice per migliorare la configurazione

Il tutto con un'interfaccia **retro CRT** completa di scanline, cursore lampeggiante e un **floppy disk cliccabile** per caricare il file.

## Screenshot

Carica un `package.json` cliccando sul floppy disk e guarda l'analisi apparire sullo schermo come un terminale degli anni '80.

## Tech Stack

| Tecnologia | Versione |
|---|---|
| React | 19 |
| TypeScript | 5.9 |
| Vite | 8 |
| ESLint | 9 |
| Font | Press Start 2P |

## Quick Start

```bash
# Installa le dipendenze
npm install

# Avvia in modalità sviluppo
npm run dev

# Build per produzione
npm run build

# Preview della build
npm run preview

# Linting
npm run lint
```

## Come funziona

1. Apri l'app nel browser
2. Clicca sul **floppy disk** (o trascinaci sopra il mouse)
3. Seleziona un file `package.json`
4. L'analisi appare istantaneamente sullo schermo CRT

## Struttura

```
src/
├── App.tsx        # Componente principale + logica di analisi
├── App.css        # Stili retro: floppy disk, CRT, risultati
├── index.css      # Theme globale C64, animazioni, effetti CRT
└── main.tsx       # Entry point React
```

## Licenza

MIT
