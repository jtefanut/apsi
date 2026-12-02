# EHMS — Eloquence Hosting Management System

Aplicație web de administrare pentru activitățile comerciale și operaționale ale unei companii de hosting, construită cu **Next.js 15**, **React 19**, **Tailwind CSS v4** și **TypeScript**. Dezvoltată pentru **GitHub Pages** (export static, fără backend/MySQL — date demo incluse).

## Descriere

EHMS centralizează informațiile și permite următarea etapelor principale ale relației comerciale:
1. Înregistrarea clienților în sistem
2. Consultarea produselor și serviciilor disponibile
3. Înregistrarea unei comenzi
4. Verificarea și confirmarea comenzii
5. Înregistrarea serviciului asociat comenzii (provisioning simulat)
6. Administrarea informațiilor privind facturarea
7. Înregistrarea și urmărirea plăților
8. Gestionarea solicitărilor de suport
9. Consultarea istoricului activității clientului

## Roluri de utilizator

- **Administrator** — acces complet, rapoarte centralizate
- **Comercial** — clienți și comenzi
- **Financiar-Contabil** — facturi și plăți
- **Tehnic** — servicii și infrastructură

## Cont demo

E-mail: `admin@eloquence.local`  
Parolă: `admin123`

## Structura

```
app/              # App Router (pagini EHMS)
lib/store.ts      # Store demo date (zustand) + autentificare simulată
middleware.ts     # Eliminat (nesuportat în export static)
next.config.js    # Configurație Next.js (output: 'export', fără basePath)
```

## Pagini

| Pagina | Descriere |
|--------|-----------|
| `/` | Panoul de control cu indicatori economico-finanțari |
| `/clients` | Evidență clienți (persoană fizică / juridică) |
| `/products` | Portofoliul de produse (hosting, VPS, domenii, e-mail, suport, administrate) |
| `/orders` | Comenzi (confirmare, provisioning serviciu) |
| `/invoices` | Facturi (emisiere, stare neachitat/achitat/întârziat) |
| `/payments` | Plăți (încasări, metode, facturi asociate) |
| `/services` | Servicii active (VPS, hosting, domenii, e-mail) |
| `/tickets` | Tichete de suport (prioritate, stare) |
| `/suppliers` | Furnizori de infrastructură (cost lunar, stare colaborare) |
| `/reports` | Rapoarte economico-finanțare (cifra de afacere, MRR, profit brut, rata facturilor achitate) |
| `/login` | Autentificare |

## Despliere pe GitHub Pages

Depozitul include un flux GitHub Actions (`.github/workflows/pages.yml`) care:
1. Rulează `npm ci` + `npm run build`
2. Încarcă artefactul `out/` pe GitHub Pages
3. Deschide site-ul la `https://jtefanut.github.io/apsi/`

### Activare GitHub Pages

1. Push pe ramura `main`
2. În repo: **Settings → Pages → Build and deployment → Source** = **GitHub Actions**
3. Site-ul va fi disponibil la: `https://jtefanut.github.io/apsi/`

## Dezvoltare locală

```bash
npm install
npm run dev      # dezvoltare la http://localhost:3000
npm run build    # build static în out/
npm run lint     # ESLint
```

## Note

- Exportul static (`output: 'export'`) dezactivează API route-urile și middleware-ul Next.js — toată logica rulează client-side cu date demo în memorie.
- Pentru mediu de producție real, datele ar trebui migrate într-o bază de date (MySQL, conform specificației originale) și autentificarea ar trebui conectată la un provider real.
- Fluxul de provisioning VPS este simulat (integrarea cu API-ul Proxmox VE este planificată pentru o etapă ulterioară).
