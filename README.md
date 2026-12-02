# ELOQUENCE HOSTING — APSI

Site-ul de prezentare al platformei de hosting (proiect universitar APSI), construit cu **Next.js 15**, **React 19**, **Tailwind CSS v4** și **TypeScript**.

## Structura

```
app/              # App Router (pagini, layout-uri, API route-uri)
components/       # Componente React reutilizabile
lib/              # Logică de business, store de date, autentificare, traduceri
middleware.ts     # Middleware Next.js (localizare, protecție rute)
next.config.js    # Configurație Next.js (export static pentru GitHub Pages)
```

## Despliere pe GitHub Pages

Depozitul include un pipeline CI/CD din două fluxuri GitHub Actions:

1. **`.github/workflows/ci.yml`** — rulează la fiecare push / PR pe `main`:
   - instalează dependențele (`npm ci`)
   - rulează ESLint
   - verifica build-ul static (`npm run build`)

2. **`.github/workflows/pages.yml`** — rulează la push pe `main`:
   - build static (`next build` cu `output: 'export'`)
   - folosit `actions/upload-pages-artifact` (folderul `out/`)
   - deschide site-ul pe GitHub Pages (`actions/deploy-pages`)

### Cum activezi GitHub Pages

1. Îmbină codul pe ramura `main`.
2. În repo, merge la **Settings → Pages**.
3. Setează **Build and deployment → Source** pe **GitHub Actions**.
4. După primul push pe `main`, site-ul va fi disponibil la:
   `https://jtefanut.github.io/apsi/`

### Variabile de mediu

Creează un fișier `.env` local (nu este inclus în repo) inspirat de `.env.example`:

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=ro
SESSION_SECRET=change-me-in-production-32-chars-min
```

## Dezvoltare locală

```bash
# Instalează dependențele
npm install

# Rulează în mod dezvoltare
npm run dev

# Build static (pentru GitHub Pages)
npm run build

# Lint
npm run lint
```

## Note despre exportul static

Pentru compatibilitate cu GitHub Pages (hosting static, fără server Node.js):
- `next.config.js` folosește `output: 'export'` + `trailingSlash: true` + `images.unoptimized: true`.
- Rutile dinamice (`/catalog/[category]`, `/legal/[page]`) sunt prerendate la build prin `generateStaticParams`.
- `layout.tsx` nu mai forțează `runtime = 'nodejs'`.
- API route-urile (`/api/*`) nu sunt expuse pe hosting static (comportament standard Next.js `export`).
