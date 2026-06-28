# Architecture front-end & Plan de développement — Mada Jack's Safari (v1)

> Phase : transition J1 → J2 · Dernière mise à jour : 2026-06-27
> Auteur : Senior Product Designer / Front-end
> **Source de vérité visuelle :** [`/design/lovable-v1`](../design/lovable-v1) (réf. officielle).
> S'appuie aussi sur [Design System](../design/ui/design-system.md), [specs Figma](../design/ui/figma-specs.md),
> [hi-fi](../design/ui/hi-fi-accueil-circuit.md) et les [docs produit](./vision.md).
> **Aucun code de composant React dans ce document** — uniquement architecture, arborescence, plan, tokens.

---

## 0. Analyse de la référence Lovable (synthèse)

### 0.1 Ton & direction artistique (à CONSERVER, cf. `notes.md`)
- **Éditorial, premium, humain, à la 1re personne.** Storytelling assumé.
- **Titres serif élégants** à fort contraste, avec **mots-accents en *italique terracotta***
  (« Madagascar's *finest corners* », « One country *he calls home* », « Every one *adjustable* »).
- **Hero plein écran** sombre (image + dégradé) sur chaque page.
- **Mots-surtitres (overlines)** en MAJUSCULES espacées, couleur ambre.
- **Bouton WhatsApp flottant** vert, persistant.

### 0.2 Système chromatique observé
| Rôle | Observation référence | Valeur retenue (approx.) |
|------|------------------------|--------------------------|
| Fond principal | Crème chaud | `#F6EFE3` |
| Surfaces sombres (hero/footer/Meet Jack) | Vert forêt quasi-noir | `#0E1A10` |
| **CTA de marque (inline)** | **Ambre/terracotta** (boutons, prix, liens) | `#C2641E` |
| Bandeau CTA final | Dégradé orange→ambre | `#B9530F → #E0902F` |
| Accent texte (italique, overlines, étoiles) | Terracotta | `#C2641E` |
| Texte sur crème | Anthracite chaud | `#23211C` |
| Bouton flottant | **Vert WhatsApp** | `#25D366` |

> **Décision clé** (corrige le Design System initial) : l'**ambre** est la couleur
> d'action principale **dans la page** ; le **vert WhatsApp** est réservé au **bouton
> flottant** (et éventuellement à l'icône WhatsApp). Cohérent avec la référence.

### 0.3 Composants identifiés (inventaire visuel)
Header transparent→opaque · Hero + StatBar · cartes « Why Jack » (grille 2×2 bordées) ·
**mosaïque destinations** (1 grande + 3 petites, badge « N photos ») · **cartes circuits
alternées** (image G/D, badges jours/voyageurs, checklist 2 col, prix « from €X / pp »,
bouton ambre) · **bande Meet Jack** (portrait + tag localisation, citation serif, méta
LANGUAGES/EXPERIENCE/VEHICLE/APPROACH) · **process « Four conversations »** (4 cartes
numérotées) · témoignages (quote mark, étoiles, nom·pays·circuit·mois) · **bandeau CTA
final** dégradé · **formulaire Contact** (nom/email/voyageurs/dates/message → « Send via
WhatsApp ») · footer 4 colonnes + pills langues · bouton WhatsApp flottant.

### 0.4 Responsive observé
- **Desktop** : largeurs pleines, contenu centré, grilles multi-colonnes, mosaïque asymétrique.
- **Mobile** : **une colonne**, tout empilé ; hero plein écran portrait ; stats empilées ;
  cartes circuits image au-dessus du texte ; Meet Jack portrait puis texte ; process empilé ;
  header → menu burger ; footer empilé.

### 0.5 À AMÉLIORER (cf. `notes.md`) — intégré au plan
1. **Section Meet Jack** enrichie.
2. **Signaux de confiance** : **NIF, STAT, Google Business** (registres légaux malgaches + avis Google).
3. **Carte de Madagascar** (situer destinations & spécialité Ouest/Sud-Ouest).
4. **Vrais avis clients** (remplacer les placeholders).

### 0.6 Multilingue
Référence affiche **EN · FR · MG** (English / Français / Malagasy) → **3 langues** à prévoir
dès l'architecture (i18n), FR/EN prioritaires, MG inclus.

---

## 1. Architecture des composants

Approche **atomique pragmatique** : `ui` (primitives) → `cards` → `sections` →
`layout` → `pages`. Contenu **piloté par données** (data + i18n), pas en dur dans le JSX.

### 1.1 Primitives — `components/ui/`
| Composant | Rôle | Variantes / props clés |
|-----------|------|------------------------|
| `Button` | Action | variant: `primary`(ambre) / `ghost` / `light` / `whatsapp`(vert) ; size sm·md·lg ; icon ; loading |
| `Container` | Largeur max + marges responsives | size: default(1200) / narrow(720) |
| `Section` | Bloc vertical rythmé | tone: `cream` / `dark` ; padding auto |
| `Overline` | Surtitre MAJ. ambre tracké | — |
| `SectionHeading` | Titre serif + mot-accent italique | accentWord |
| `Card` | Surface élevée | tone, padding, hoverable |
| `Badge` / `Chip` | Métadonnées (jours, voyageurs, photos) | icon + label |
| `Input` `Textarea` `Select` | Formulaire | états: default/focus/error/disabled |
| `FieldLabel` / `FieldError` | Libellés & erreurs accessibles | — |
| `Rating` | Étoiles | value, count |
| `Avatar` | Portraits témoignages / Jack | size, shape |
| `Icon` | Wrapper icônes (lucide-react) | name, size |
| `LanguageSwitcher` | FR / EN / MG | active, onChange |

### 1.2 Cartes — `components/cards/`
| Composant | Utilisé sur |
|-----------|-------------|
| `PillarCard` (icône + titre + texte) | Home « Why Jack », About process |
| `DestinationCard` (image, overline, titre, badge photos) | mosaïque destinations |
| `TourCard` (image alternée, badges, checklist, prix, CTA WhatsApp) | Home, Tours |
| `TestimonialCard` (quote, étoiles, nom·lieu·circuit·mois) | Home, Reviews |
| `ProcessStepCard` (numéro, titre, texte) | About « Four conversations » |
| `ContactLineItem` (icône + label + valeur) | Contact « Direct lines » |
| `TrustSignalCard` (NIF / STAT / Google Business) | **nouveau** — Home/About/Footer |

### 1.3 Sections — `components/sections/`
Blocs de page composés à partir des cartes/primitives :
`HeroFull` · `StatBar` · `WhyJack` · `FeaturedDestinations` (mosaïque) ·
`SignatureJourneys` (liste TourCard) · `MeetJack` · `ProcessSteps` · `Testimonials` ·
`FinalCTA` · `ContactSplit` (infos + formulaire) · `MadagascarMap` (**nouveau**) ·
`TrustSignals` (**nouveau** : NIF/STAT/Google).

### 1.4 Layout — `components/layout/`
`Header` (transparent→opaque au scroll) · `MobileMenu` (plein écran) · `Footer` ·
`FloatingWhatsApp` (vert, persistant) · `Layout` (Header + `<Outlet/>` + Footer + Floating) ·
`SkipLink` (accessibilité) · `ScrollToTop`.

### 1.5 Pages — `pages/`
`Home` · `About` · `Destinations` · `Tours` · `Reviews` · `Contact` · `NotFound`.
*(Détails `TourDetail` / `DestinationDetail` : prévus structurellement, livrés en itération — cf. hi-fi.)*

### 1.6 Logique transverse — `lib/` & `hooks/`
| Élément | Rôle |
|---------|------|
| `lib/whatsapp.ts` | Construit l'URL `wa.me` + **message pré-rempli** (générique ou nom du circuit) |
| `lib/seo.ts` | Titres/méta/OG par page |
| `hooks/useScrolled` | État scroll (header opaque) |
| `hooks/useReveal` | Apparition au scroll (ou via framer-motion) |
| `hooks/useLockBodyScroll` | Menu mobile ouvert |
| `i18n/` | react-i18next : **FR / EN** (v1) · `mg` réservé (post-v1) |
| `data/` | Contenu : `tours`, `destinations`, `testimonials`, `trustSignals`, `siteConfig` |
| `context/` | (léger) langue, état menu |

### 1.7 Principes d'architecture
- **Contenu séparé du composant** (`data/` + `i18n/`) → Jack/édition sans toucher au JSX.
- **Un seul point WhatsApp** (`lib/whatsapp.ts`) → cohérence + traçage analytics centralisé.
- **Tokens via CSS variables + Tailwind** → un seul endroit pour la charte.
- **Composants présentationnels** purs ; pas d'appel réseau (site statique v1).

---

## 2. Arborescence du projet

> Stack proposée (cf. §3.0) : **Vite + React + TypeScript + Tailwind CSS**, react-router,
> react-i18next, framer-motion, lucide-react.

```
Jack/
├── docs/                          # produit + cette architecture (existant)
├── design/                        # wireframes, UI, lovable-v1 (existant)
├── assets/                        # logos, photos, videos sources (existant)
│
└── app/                           # ← le site (vide aujourd'hui)
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── tailwind.config.ts
    ├── postcss.config.js
    ├── .eslintrc / .prettierrc
    ├── public/
    │   ├── images/                # exports optimisés (WebP @1x/@2x)
    │   ├── videos/                # boucle hero (poster + mp4/webm)
    │   ├── favicon / og-image
    │   └── robots.txt
    └── src/
        ├── main.tsx               # bootstrap
        ├── App.tsx                # routes
        ├── styles/
        │   ├── globals.css        # @tailwind + reset + variables de thème
        │   └── tokens.css         # CSS variables (couleurs, espaces, type)
        ├── components/
        │   ├── ui/                # primitives (§1.1)
        │   ├── cards/             # cartes (§1.2)
        │   ├── sections/          # sections (§1.3)
        │   └── layout/            # header, footer, floating, layout (§1.4)
        ├── pages/                 # Home, About, Destinations, Tours, Reviews, Contact, NotFound
        ├── data/
        │   ├── tours.ts
        │   ├── destinations.ts
        │   ├── testimonials.ts
        │   ├── trustSignals.ts    # NIF, STAT, Google Business
        │   └── siteConfig.ts      # WhatsApp, email, coords, réseaux
        ├── i18n/
        │   ├── index.ts
        │   └── locales/{fr,en,mg}.json
        ├── lib/                   # whatsapp.ts, seo.ts, utils.ts
        ├── hooks/                 # useScrolled, useReveal, ...
        ├── context/               # LanguageProvider, UIProvider
        └── types/                 # Tour, Destination, Testimonial, ...
```

---

## 3. Plan de développement détaillé

> Séquencé pour livrer **l'Accueil en premier** (vitrine), puis les pages, puis les
> améliorations `notes.md`. Chaque lot = livrable testable. Aligné sur le
> [backlog](./backlog.md) (epics C/I/W/L/P).

### 3.0 — Décisions techniques (✅ VALIDÉES le 2026-06-27)
- **Stack :** ✅ **Vite + React + TypeScript + Tailwind CSS** (cohérent avec l'export Lovable).
- **Routing :** multi-pages (react-router) — conforme au sitemap.
- **i18n :** react-i18next — ✅ **FR + EN en v1** (FR par défaut, détection navigateur).
  **MG (Malagasy) reporté** : architecture i18n prête, ajout ultérieur sans refonte.
- **Animations :** framer-motion (+ respect `prefers-reduced-motion`).
- **Icônes :** lucide-react. **Polices :** ✅ **Fraunces** (serif) + **Inter** (sans) — cf. §4.
- **Contenu :** fichiers `data/` + i18n (pas de CMS en v1 ; CMS = post-v1).
- **Hébergement :** statique (Vercel/Netlify) — à confirmer.

> **Note i18n FR/EN d'abord :** le `LanguageSwitcher` et les pills du footer n'affichent
> que **FR | EN** en v1 (la 3e pill MG de la référence Lovable est retirée jusqu'à
> traduction). Les clés de langue `mg` restent prévues dans `i18n/locales/` (vides).

### Lot 1 — Fondations & thème  _(socle)_
- [ ] Init projet `app/` (Vite + TS + Tailwind + ESLint/Prettier).
- [ ] Intégrer les **Design Tokens** (§4) en CSS variables + `tailwind.config`.
- [ ] Polices (Fraunces + Inter) auto-hébergées, fallbacks système.
- [ ] `Container`, `Section`, `globals.css`, reset, base typographique.
- [ ] Routing + `Layout` vide + pages stub + `NotFound`.
- **Sortie :** squelette navigable, charte appliquée. (Epics L, P)

### Lot 2 — Primitives & layout global
- [ ] `Button` (toutes variantes + états), `Overline`, `SectionHeading`, `Card`, `Badge/Chip`, `Icon`, `Rating`, `Avatar`.
- [ ] `Header` (transparent→opaque) + `MobileMenu` + `LanguageSwitcher`.
- [ ] `Footer` (4 colonnes + pills langues + coordonnées).
- [ ] `FloatingWhatsApp` (vert) + `lib/whatsapp.ts` (message pré-rempli) + `SkipLink`.
- **Sortie :** chrome complet du site, CTA WhatsApp fonctionnel partout. (Epics W, C, L)

### Lot 3 — Page ACCUEIL (prioritaire)
- [ ] `HeroFull` + `StatBar`.
- [ ] `WhyJack` (4 PillarCard).
- [ ] `FeaturedDestinations` (mosaïque + DestinationCard).
- [ ] `SignatureJourneys` (TourCard alternées + prix + CTA).
- [ ] `MeetJack` (bande sombre, portrait, citation, méta).
- [ ] `Testimonials` (TestimonialCard).
- [ ] `FinalCTA` (bandeau dégradé).
- [ ] Brancher `data/` + i18n FR/EN.
- **Sortie :** Accueil complet desktop + mobile. (Epics I, C, W)

### Lot 4 — Pages de contenu
- [ ] **About** : Hero + `MeetJack` enrichi + `ProcessSteps` (« Four conversations »).
- [ ] **Tours** : Hero + intro + liste `TourCard` + carte « A Trip Built for You ».
- [ ] **Destinations** : Hero + mosaïque/grille complète + intro.
- [ ] **Reviews** : Hero sombre + note moyenne + grille témoignages + `FinalCTA`.
- [ ] **Contact** : Hero + `ContactSplit` (Direct lines + « Best time » + **formulaire → Send via WhatsApp**).
- **Sortie :** les 6 pages du sitemap en ligne. (Epics I, C, W)

### Lot 5 — Améliorations `notes.md` (différenciation confiance)
- [ ] `TrustSignals` : **NIF, STAT, Google Business** (Home/About/Footer) + lien avis Google.
- [ ] `MadagascarMap` : carte situant destinations + spécialité Ouest/Sud-Ouest.
- [ ] **Meet Jack** enrichi (storytelling, méta, photos).
- [ ] Remplacer placeholders par **vrais avis clients**.
- **Sortie :** signaux de crédibilité renforcés. (Epic C)

### Lot 6 — i18n, animations, médias
- [ ] Relecture/finalisation **FR + EN** ; bascule + mémorisation + détection. *(MG reporté post-v1.)*
- [ ] Animations (hero ken-burns, reveal au scroll, hover cartes, header) + `prefers-reduced-motion`.
- [ ] Intégration **images optimisées** (WebP @1x/@2x, lazy-load, ratios fixes, placeholders) + **vidéo hero** (muette, poster, repli image mobile).
- **Sortie :** expérience finale fluide et légère. (Epics L, I, P)

### Lot 7 — SEO, accessibilité, perf, mesure
- [ ] `lib/seo.ts` (titres/méta/OG par page + par langue), sitemap.xml, robots.
- [ ] Audit **accessibilité WCAG AA** (focus, contrastes, alt, aria, clavier, skip link).
- [ ] Perf : budget images, Lighthouse mobile, lazy-loading, polices.
- [ ] **Analytics + tracking clics WhatsApp** (événements centralisés via `lib/whatsapp.ts`).
- **Sortie :** prêt pour le lancement (J3). (Epic P)

### Lot 8 — QA & lancement
- [ ] QA cross-navigateurs / appareils (mobile-first, connexions lentes).
- [ ] Recette de contenu avec Jack (textes FR/EN/MG, photos, avis, signaux légaux).
- [ ] Mise en ligne + nom de domaine + vérif WhatsApp Business réel.
- **Sortie :** site v1 publié.

### Dépendances bloquantes (à fournir par Jack — cf. backlog)
Vraies **photos** · **vrais avis** · **NIF/STAT** + lien **Google Business** ·
**numéro WhatsApp** réel · textes **FR/EN/MG** · infos légales.

---

## 4. Design Tokens

> Alignés sur la **référence Lovable**. Exposés en **CSS variables** (`tokens.css`) et
> mappés dans `tailwind.config`. Noms sémantiques d'abord, primitives ensuite.

### 4.1 Couleurs — primitives
| Token | HEX | Note |
|-------|-----|------|
| `cream-50` | `#FBF7F0` | Surfaces claires (cartes) |
| `cream-100` | `#F6EFE3` | **Fond de page** |
| `cream-200` | `#ECE2D0` | Sections alternées |
| `sand-300` | `#E2D6C2` | Bordures douces |
| `forest-900` | `#0E1A10` | **Fond sombre** (hero/footer/Meet Jack) |
| `forest-800` | `#16271A` | Cartes sur fond sombre |
| `amber-500` | `#C2641E` | **Action de marque / accent** |
| `amber-600` | `#A8531B` | Survol ambre |
| `amber-700` | `#8C4214` | Actif |
| `amber-grad-from` | `#B9530F` | Dégradé CTA final (début) |
| `amber-grad-to` | `#E0902F` | Dégradé CTA final (fin) |
| `ink-900` | `#23211C` | **Texte principal** (sur crème) |
| `ink-600` | `#5C564C` | Texte secondaire |
| `ink-400` | `#8A8275` | Texte tertiaire / méta |
| `paper` | `#FBF9F4` | Texte/élément sur fond sombre |
| `whatsapp` | `#25D366` | **Bouton flottant** |
| `whatsapp-dark` | `#1DA851` | Survol flottant |

### 4.2 Couleurs — rôles sémantiques
| Rôle | Valeur |
|------|--------|
| `bg/page` | `cream-100` |
| `bg/surface` | `cream-50` |
| `bg/dark` | `forest-900` |
| `bg/dark-surface` | `forest-800` |
| `text/primary` | `ink-900` |
| `text/secondary` | `ink-600` |
| `text/on-dark` | `paper` |
| `text/accent` | `amber-500` |
| `border/subtle` | `sand-300` |
| `action/primary` | `amber-500` (texte blanc) |
| `action/primary-hover` | `amber-600` |
| `action/floating` | `whatsapp` |
| `focus/ring` | `#2C6E8F` (bleu accessible, contrasté sur les 2 fonds) |
| `star` | `amber-500` |

### 4.3 États sémantiques
`success #2E7D49` · `error #B3261E` · `warning #B8761B` · `info #2C6E8F`.

### 4.4 Typographie
| Famille | Usage | Reco |
|---------|-------|------|
| **Serif (display)** | Titres, citations, chiffres-stats, mots-accents *italiques* | **Fraunces** (variable, optical + italique) — fallback Playfair Display, puis serif système |
| **Sans (texte/UI)** | Corps, overlines, boutons, méta | **Inter** — fallback system-ui |

Échelle (base 16px, ratio ~1.2–1.25) :
| Token | px (desktop → mobile) | Famille / graisse | Interligne |
|-------|----------------------|-------------------|-----------|
| `display-xl` | 64 → 40 | Serif 500 | 1.05 |
| `display-lg` | 48 → 34 | Serif 500 | 1.1 |
| `h1` | 36 → 28 | Serif 500 | 1.15 |
| `h2` | 28 → 24 | Serif 500 | 1.2 |
| `h3` | 22 → 20 | Serif 600 / Sans 600 | 1.25 |
| `body-lg` | 18 | Sans 400 | 1.6 |
| `body` | 16 | Sans 400 | 1.6 |
| `body-sm` | 14 | Sans 400 | 1.5 |
| `overline` | 12 | Sans 600, MAJ., tracking +0.12em, ambre | 1.4 |
| `button` | 15–16 | Sans 600 | 1 |

> Mots-accents : **serif italique** en `text/accent`. Body jamais en serif. Body ≥ 16px.

### 4.5 Espacements (base 4 / rythme 8)
`0 · 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`
| Token | px | Usage |
|-------|----|-------|
| `space-4` | 16 | Unité de base (gaps, padding carte) |
| `space-6` | 32 | Titre → contenu |
| `space-8` | 48 | Inter-blocs |
| `space-10` | 64 | **Section mobile** |
| `space-12` | 96 | **Section desktop** |
| `space-16` | 128 | Respiration hero |

### 4.6 Layout & grille
| Token | Valeur |
|-------|--------|
| `container-max` | 1200px (texte long : 720px) |
| Grille desktop | 12 col · gouttière 24 · marge ~120 |
| Grille mobile | 4 col · gouttière 16 · marge 16 |
| Breakpoints | `sm 640 · md 768 · lg 1024 · xl 1280` |

### 4.7 Rayons, ombres, divers
| Token | Valeur | Usage |
|-------|--------|-------|
| `radius-sm` | 8px | champs, chips |
| `radius-md` | 12px | boutons, inputs |
| `radius-lg` | 20px | cartes |
| `radius-xl` | 28px | bandeau CTA, hero cards |
| `radius-full` | 9999px | pills, bouton flottant, avatars |
| `shadow-sm` | ombre chaude diffuse | cartes au repos |
| `shadow-md` | + élévation | survol |
| `shadow-lg` | forte | bouton flottant, modale |
| `transition-base` | 200ms ease | survols/états |
| `transition-slow` | 400–600ms | reveals, hero |
| `z-floating` | élevé | bouton WhatsApp |

---

## 5. Synthèse & prochaine étape

- **Architecture** : `ui → cards → sections → layout → pages`, contenu piloté par
  `data/` + i18n, WhatsApp centralisé.
- **Arborescence** : site dans `app/` (Vite/React/TS/Tailwind), contenu et tokens isolés.
- **Plan** : 8 lots, **Accueil livré en premier**, améliorations `notes.md` en lot 5,
  i18n MG / animations / médias en lot 6, SEO/A11y/perf en lot 7.
- **Tokens** : alignés sur la réf. Lovable — **ambre = action inline**, **vert = flottant**,
  crème + vert forêt, serif Fraunces + sans Inter.

> **À valider avant le lot 1 :** (1) la stack §3.0, (2) le choix des polices §4.4,
> (3) la liste des 3 langues (MG inclus ?), (4) les contenus bloquants à fournir.
> Une fois ces points tranchés, on attaque le **Lot 1 — Fondations & thème**.
