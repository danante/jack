# SEO, Accessibilité & Performance — décisions (Lot 7)

> Phase : J3 (préparation lancement) · Dernière mise à jour : 2026-06-27
> Cible d'hébergement : **Cloudflare Pages** (statique). Pas de Supabase ni Cloudinary.

Ce document récapitule les choix techniques du Lot 7 et ce qui reste à faire avant
la mise en ligne.

---

## 1. SEO — méta-données par page

- **`react-helmet-async`** gère le `<head>` par page. `HelmetProvider` enveloppe
  l'app dans [main.tsx](../app/src/main.tsx).
- Composant [`Seo`](../app/src/components/Seo.tsx) : `title`, `description`,
  `canonical`, **Open Graph** et **Twitter Cards**, + `<html lang>` synchronisé.
- Textes SEO **bilingues FR/EN** centralisés dans
  [`src/data/seo.ts`](../app/src/data/seo.ts), résolus via `useLocale`.
- Chaque page rend `<Seo …>` ; la 404 ajoute `noindex, follow`.

### Open Graph / Twitter
- `og:type=website`, `og:site_name`, `og:title/description/url/image`,
  `og:locale` (+ `og:locale:alternate`).
- `twitter:card=summary_large_image`.
- **Image OG** : placeholder `public/og-image.svg`. ⚠️ **À remplacer par un PNG/JPG
  1200×630** avant le lancement (les SVG ne sont pas lus par tous les réseaux).

### Bilingue & URLs
- FR/EN sont gérés **côté client** (i18next), **sans préfixe d'URL** (pas de
  `/fr` `/en`). Le `canonical` pointe donc sur l'URL unique de la page, et on
  signale l'autre langue via `og:locale:alternate`. Pas de `hreflang` (même URL).
- Si un vrai SEO multilingue par URL devient nécessaire, ce sera une évolution
  (routes localisées + sitemap hreflang).

---

## 2. Données structurées (JSON-LD)

- [`StructuredData`](../app/src/components/StructuredData.tsx) injecte un bloc
  `application/ld+json` de type **`TravelAgency`** (rendu une fois via le Layout).
- Contient : nom, description, `url`, `image`, `telephone`, `email`, `areaServed`
  (Madagascar), `knowsLanguage` (fr/en/mg), `address` (Toliara), `geo`,
  `aggregateRating` (4.9 / 120 avis) et `sameAs` (vide — **à compléter**).
- ⚠️ La note agrégée et les coordonnées sont des **placeholders** alignés sur le
  contenu actuel — à confirmer avec Jack.

---

## 3. Fichiers de référencement

- [`public/robots.txt`](../app/public/robots.txt) : autorise tout + référence le sitemap.
- [`public/sitemap.xml`](../app/public/sitemap.xml) : 6 URLs (accueil, about,
  destinations, tours, reviews, contact).
- ⚠️ **Domaine placeholder** (`mada-jacks-safari.pages.dev`) dans `robots.txt`,
  `sitemap.xml` et [`src/lib/seo.ts`](../app/src/lib/seo.ts) → **à remplacer par le
  vrai domaine** avant le lancement (un seul endroit côté code : `SITE_URL`).

---

## 4. Accessibilité (WCAG AA — en cours)

- **Hiérarchie des titres** : un seul `<h1>` par page (Hero / PageHero), sections en
  `<h2>` (SectionHeader), cartes en `<h3>`. Vérifié sur les 6 pages.
- **Images** : `alt` descriptifs et **localisés** (destinations, circuits, régions,
  portrait de Jack) ; `alt=""` + `aria-hidden` pour les visuels décoratifs (hero, 4x4).
- **Menu mobile** : `role="dialog"`, `aria-modal`, `aria-label`, focus déplacé dans
  le panneau à l'ouverture, fermeture à `Échap`, scroll du body verrouillé.
- **Formulaire de contact** : `label` liés (`htmlFor`), `aria-required`,
  `autocomplete` (name/email), champs ≥ 48px, texte 16px (pas de zoom auto iOS).
- **Focus visible** global (anneau bleu contrasté) + **skip link** « Aller au contenu ».
- **`prefers-reduced-motion`** respecté (framer-motion `useReducedMotion` + CSS).
- Boutons icône (burger, WhatsApp, langue) avec libellé accessible (`aria-label`).

### Restes a11y (à auditer avant lancement)
- Piégeage complet du focus dans le menu mobile (actuellement : focus déplacé + Échap).
- Contraste réel **texte blanc sur vert WhatsApp** à valider (signalé dès le Design System).
- Test lecteur d'écran (NVDA/VoiceOver) de bout en bout.

---

## 5. Performance & bundle

### Code-splitting
- **Routes en `React.lazy` + `Suspense`** (dans [App.tsx](../app/src/App.tsx) /
  [Layout.tsx](../app/src/components/layout/Layout.tsx)) : chaque page est un chunk
  séparé, chargé à la demande.
- **`manualChunks`** (vite.config) sépare les grosses dépendances en chunks
  cachables indépendamment :

| Chunk | Contenu | Taille (gzip) |
|-------|---------|---------------|
| `react` | react, react-dom, react-router | ~53 Ko |
| `motion` | framer-motion | ~43 Ko |
| `i18n` | i18next + react-i18next | ~18 Ko |
| `index` | code app partagé (entrée) | ~14 Ko |
| `Home`, `About`… | une page par chunk (lazy) | 1–5 Ko |

> L'entrée initiale est passée de **~138 Ko gzip (un seul bundle)** à **~14 Ko**
> (+ vendors mis en cache et réutilisés entre les pages).

### ⚠️ Piège résolu : `vite.config.js` fantôme
`tsc -b` (projet `tsconfig.node.json` composite) **émettait un `vite.config.js` +
`.d.ts`** à côté de la source. Vite charge le `.js` **en priorité** sur le `.ts`,
ce qui faisait silencieusement ignorer toute modif de `vite.config.ts` (ex.
`manualChunks`). Correctifs :
- `outDir: node_modules/.tmp/tsnode` + `emitDeclarationOnly` dans `tsconfig.node.json`
  (les artefacts ne sont plus émis à côté de la source) ;
- suppression des fichiers périmés ;
- `vite.config.js` / `vite.config.d.ts` ajoutés au `.gitignore` (filet de sécurité).

### Images
- `loading="lazy"` partout sauf le hero (`eager`), `decoding="async"`,
  attributs `width`/`height` (réduction du CLS).
- Polices **auto-hébergées** (Fontsource), pas de CDN externe.
- Placeholders SVG légers ; remplacement par WebP documenté dans
  [`public/images/README.md`](../app/public/images/README.md).

---

## 6. Cloudflare Pages

- **Build** : `npm run build` · **Output** : `dist`.
- [`public/_redirects`](../app/public/_redirects) : fallback SPA (`/* /index.html 200`).
- Assets `public/` (robots, sitemap, og-image, images) copiés tels quels dans `dist`.

---

## 7. Checklist avant mise en ligne

- [ ] Remplacer **`SITE_URL`** (lib/seo.ts), robots.txt, sitemap.xml par le vrai domaine.
- [ ] Fournir une **image OG 1200×630 PNG/JPG** (remplacer `og-image.svg`).
- [ ] Renseigner **WhatsApp / email / téléphone / NIF / STAT** réels (siteConfig, trust).
- [ ] Compléter `sameAs` (réseaux sociaux, Google Business) dans StructuredData.
- [ ] Remplacer les **placeholders d'images** par les vraies photos (WebP).
- [ ] Brancher **analytics + suivi des clics WhatsApp** (centralisé dans `lib/whatsapp.ts`).
- [ ] Audit final **Lighthouse** (mobile) + lecteur d'écran.
