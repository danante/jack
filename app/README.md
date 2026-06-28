# Mada Jack's Safari — Site web

Site premium de **Mada Jack's Safari**, tour-opérateur local à Madagascar.
Voir la documentation produit & design dans [`/docs`](../docs) et [`/design`](../design).

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS v4** (tokens via `@theme` dans `src/styles/globals.css`)
- **React Router** (multi-pages)
- **i18next / react-i18next** — FR + EN (MG prévu post-v1)
- Polices auto-hébergées **Fraunces** (serif) + **Inter** (sans) via Fontsource
- Icônes **lucide-react**

## Démarrage

```bash
npm install
npm run dev      # serveur de dev
npm run build    # build de production (-> dist/)
npm run preview  # prévisualise le build
npm run lint     # ESLint
npm run format   # Prettier
```

## Structure

```
src/
├── components/
│   ├── ui/          # primitives (Container, Section, LanguageSwitcher)
│   ├── layout/      # Header, Footer, FloatingWhatsApp, Logo, Layout, SkipLink
│   └── PagePlaceholder.tsx
├── pages/           # Home, About, Destinations, Tours, Reviews, Contact, NotFound
├── data/            # navigation, siteConfig (placeholders)
├── i18n/            # config + locales/{fr,en}.json
├── lib/             # utils, whatsapp
├── types/           # interfaces partagées
└── styles/          # globals.css (design tokens @theme)
```

## Design Tokens

Tous les tokens (couleurs, typographie, rayons, ombres) sont définis dans
`src/styles/globals.css` via le bloc `@theme` de Tailwind v4. Ils sont disponibles
à la fois comme **variables CSS** et comme **utilitaires Tailwind**
(`bg-cream-100`, `text-amber-500`, `text-display-xl`, `rounded-lg`, `shadow-md`...).

Règle de marque : **ambre = action de marque (inline)**, **vert WhatsApp = bouton
flottant uniquement**.

## Déploiement — Cloudflare Pages (statique)

- **Build command :** `npm run build`
- **Output directory :** `dist`
- Le fichier [`public/_redirects`](./public/_redirects) assure le fallback SPA
  (`/* /index.html 200`) pour le routing côté client.

## Notes

- Logo = **placeholder typographique** (monogramme « M » + wordmark + sous-titre).
  Le vrai logo le remplacera sans changer l'API du composant `Logo`.
- Coordonnées (WhatsApp, email) = **placeholders** dans `src/data/siteConfig.ts`.
- Pas de Supabase ni Cloudinary à ce stade.
- L'italique réel de Fraunces (mots-accents) sera câblé au Lot 2.
