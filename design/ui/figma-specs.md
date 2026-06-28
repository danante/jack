# Spécifications maquettes Figma — Mada Jack's Safari (v1)

> Phase : J1 — Design & contenu · Dernière mise à jour : 2026-06-26
> Auteur : Senior Product / UX Designer
> **But :** guide opérationnel pour monter les maquettes Figma. S'appuie sur le
> [Design System](./design-system.md) et les [wireframes](../wireframes/wireframes-v1.md).
> Aucun code.

**Rappel d'intention :** premium & authentique, mobile-first, performance (connexions
lentes), conversion WhatsApp. Tout choix de maquette sert *inspirer → rassurer → convertir*.

---

## 1. Tailles des écrans (frames)

### 1.1 Desktop
| Frame | Largeur | Usage |
|-------|---------|-------|
| **Desktop (référence)** | **1440 px** | Frame principale de conception |
| Desktop large (vérif.) | 1920 px | Contrôle de l'étirement / max-width du contenu |
| Laptop (vérif.) | 1280 px | Contrôle de la compression |

- **Hauteur :** libre (auto-layout vertical, la page défile). Repère de pli (« above
  the fold ») à **~900 px** de haut sur la frame 1440.
- **Contenu centré** dans un conteneur max **1200 px** ; au-delà, marges automatiques
  (le fond peut être pleine largeur, le contenu non).

### 1.2 Mobile
| Frame | Largeur | Usage |
|-------|---------|-------|
| **Mobile (référence)** | **375 px** | Frame principale (iPhone standard) |
| Mobile large (vérif.) | 414 px | Contrôle sur grands téléphones |
| Petit mobile (vérif.) | 360 px | Contrôle Android compact |

- Repère de pli mobile : **~720 px** de haut (le CTA WhatsApp du Hero doit y tenir).

### 1.3 Tablette (optionnel mais recommandé)
| Frame | Largeur | Usage |
|-------|---------|-------|
| Tablette | 768 px | Vérifier le passage 1 → 2 colonnes |

> **Méthode :** concevoir **Desktop 1440** et **Mobile 375** en priorité (les 2
> références), puis vérifier sur les autres largeurs. La tablette dérive des règles
> de grille, pas besoin de la maquetter entièrement.

---

## 2. Système de grille (Figma Layout Grid)

### 2.1 Desktop — frame 1440
- **Type :** Columns.
- **Colonnes :** **12**.
- **Largeur de colonne :** Stretch (s'adapte).
- **Gouttière (gutter) :** **24 px**.
- **Marge latérale :** **120 px** de chaque côté → conteneur de contenu ≈ **1200 px**.
- Grille secondaire 8 px (Rows / Grid, espacement 8 px) en superposition pour caler
  le rythme vertical.

### 2.2 Mobile — frame 375
- **Type :** Columns.
- **Colonnes :** **4**.
- **Gouttière :** **16 px**.
- **Marge latérale :** **16 px** → zone de contenu ≈ 343 px.

### 2.3 Tablette — frame 768
- **Colonnes :** **8** · **Gouttière :** 24 px · **Marge :** 32 px.

### 2.4 Règle de conversion des grilles de cartes
| Composant | Desktop (12 col) | Tablette (8 col) | Mobile (4 col) |
|-----------|------------------|------------------|----------------|
| Cartes destination / piliers | 4 col chacune (3 par ligne) | 4 col (2 par ligne) | 4 col (1 par ligne) ou carrousel |
| Cartes circuit (larges) | 6 col chacune (2 par ligne) | pleine largeur | pleine largeur |
| Mur de témoignages | 4 col (3 par ligne) | 4 col (2 par ligne) | 1 par ligne / swipe |
| Bloc texte long (lisibilité) | 6–7 col (~720 px max) | pleine largeur | pleine largeur |

---

## 3. Espacements entre les sections

Basés sur l'échelle 4/8 px du [Design System](./design-system.md#3-espacements).

### 3.1 Rythme vertical inter-sections
| Contexte | Desktop | Mobile |
|----------|---------|--------|
| Entre deux sections majeures | **96 px** (`space-12`) | **64 px** (`space-10`) |
| Respiration Hero (haut/bas) | 128 px (`space-16`) | 80 px |
| Padding interne d'une section | 64–96 px (haut/bas) | 48–64 px |
| Entre titre de section et contenu | 32 px (`space-6`) | 24 px (`space-5`) |
| Entre éléments d'une grille (gap) | 24 px (`space-5`) | 16 px (`space-4`) |
| Padding interne de carte | 24–32 px | 16–20 px |

### 3.2 Bonnes pratiques Figma
- **Tout en Auto-Layout** : chaque section = un frame auto-layout vertical ; la page
  = pile de sections. Les espaces inter-sections sont gérés par le **gap** de
  l'auto-layout parent (pas d'espaces « à la main »).
- **Spacing en multiples de 4** uniquement (idéalement 8). Bannir les valeurs type 15/22/37.
- Utiliser des **Spacing tokens / variables** (4, 8, 12, 16, 24, 32, 48, 64, 96, 128)
  comme variables Figma pour rester cohérent.

---

## 4. Hiérarchie des composants (architecture Figma)

Organiser la librairie en **3 niveaux** (atomic-like), du plus petit au plus grand.

### 4.1 Niveau 1 — Fondations (Variables & Styles)
- **Color variables** : reprendre tous les tokens (`brand-*`, `accent-*`, `sand-*`,
  `ink-*`, `whatsapp`, sémantiques). Créer une collection avec modes si besoin.
- **Text styles** : `display-xl`, `display-lg`, `h1`…`h3`, `body-lg`, `body`,
  `body-sm`, `overline`, `button` (cf. échelle typo du Design System).
- **Effect styles** : `shadow-sm`, `shadow-md`, `shadow-lg` (ombres chaudes, douces).
- **Spacing / radius variables** : 8/12/20/full + échelle d'espacement.
- **Grid styles** : enregistrer les grilles §2 comme styles réutilisables.

### 4.2 Niveau 2 — Composants de base
Avec **Variants** et **Component Properties** :

| Composant | Variants / propriétés |
|-----------|------------------------|
| **Button** | Type (WhatsApp / Marque / Outline / Lien / Icône) × État (repos/survol/actif/focus/désactivé/chargement) × Taille (sm/md/lg) ; propriété booléenne « icône » |
| **Input / Textarea** | État (repos/focus/rempli/erreur/désactivé/succès) ; label, hint, message |
| **Chip / Tag** | Filtre actif/inactif (zones, thèmes) |
| **Badge réassurance** | Icône + libellé |
| **Avatar** | Tailles (témoignage, Jack) |
| **Icon** | Set unifié (WhatsApp, durée ⏱, lieu 📍, langue, réseaux, flèches) |
| **Language switcher** | FR actif / EN actif |
| **Rating** | Étoiles (avis) |

### 4.3 Niveau 3 — Composants composés (assemblages)
| Composant | Construit à partir de |
|-----------|------------------------|
| **Card / Destination** | Image + titre + accroche + lien |
| **Card / Circuit** | Image + titre + méta (durée/zone) + temps forts + 2 boutons |
| **Card / Testimonial** | Citation + avatar + nom/pays + circuit + rating |
| **Card / Pilier** | Icône + titre + phrase |
| **Card / Stat** | Chiffre (accent) + libellé |
| **Header** | Logo + nav + language switcher + bouton Contact ; variant Desktop / Mobile (burger) |
| **Footer** | Colonnes contact / nav / langue / légal + ligne réassurance |
| **Floating WhatsApp** | Bouton full-radius + ombre lg |
| **Section CTA** | Titre + texte + bouton WhatsApp |
| **Form / Contact** | Champs + consentement + submit + états |

### 4.4 Niveau 4 — Templates de page (frames finales)
Une page Figma par écran, chacune en 2 frames (Desktop 1440 + Mobile 375) :
**Accueil · À propos · Destinations · Circuits · Avis clients · Contact**
(+ détails Circuit / Destination en itération).

### 4.5 Organisation du fichier Figma (pages)
```
00 · Cover & guide
01 · Foundations (couleurs, typo, espaces, grilles, icônes)
02 · Components (base + composés)
03 · Wireframes (réf. basse fidélité)
04 · Maquettes Desktop
05 · Maquettes Mobile
06 · Prototype (flux + liens WhatsApp simulés)
99 · Archive / explorations
```

### 4.6 Conventions
- **Nommage :** `Type/Variante/État` (ex. `Button/WhatsApp/Hover`,
  `Card/Circuit/Default`). Sections : `Section/Hero`, `Section/Testimonials`.
- **Auto-Layout partout** + contraintes (Constraints) pour le responsive.
- Bouton WhatsApp toujours posé **au-dessus** (frame overlay) sur les templates.

---

## 5. Recommandations pour les images & vidéos

### 5.1 Rôle stratégique
Les visuels **sont** la preuve d'authenticité (cf. personas : peur de l'arnaque).
Priorité absolue aux **photos réelles** de Jack, des voyageurs et des paysages —
**jamais** de banque d'images générique qui sonnerait faux.

### 5.2 Ratios & cadres (à respecter dans les maquettes)
| Emplacement | Ratio | Note |
|-------------|-------|------|
| Hero (desktop) | 16:9 (ou plein écran ~16:7) | Sujet décentré pour laisser la place au texte |
| Hero (mobile) | 4:5 ou 3:4 (portrait) | Prévoir un **cadrage vertical** distinct du desktop |
| Carte destination | 4:3 | Ratio fixe (anti-CLS) |
| Carte circuit | 16:9 | Ratio fixe |
| Galerie | mix 4:3 / 1:1 | Grille régulière |
| Portrait de Jack (À propos) | 4:5 | Visage net, regard caméra |
| Avatar témoignage | 1:1 | Cercle, recadré centré |

> **Zone de sécurité texte** sur le Hero : prévoir un **dégradé/scrim** (overlay
> sombre semi-transparent) derrière le titre pour garantir le contraste AA, quelle
> que soit la photo. À maquetter comme un calque réutilisable.

### 5.3 Qualité, poids & export (perf — connexions lentes)
- **Format :** privilégier **WebP** (et/ou AVIF) à l'export ; fallback JPEG.
- **Poids cible :** Hero ≤ ~250–300 Ko ; images de carte ≤ ~80–120 Ko ; vignettes ≤ 40 Ko.
- **Résolution :** fournir **@1x et @2x** (écrans Retina). Largeurs d'export utiles :
  cartes ~400/800 px, Hero ~1440/2048 px, mobile ~375/750 px.
- Prévoir des **placeholders** dans les maquettes (couleur `sand-100` + ratio fixe)
  pour visualiser le chargement progressif (lazy-load).
- **Texte alternatif** : noter dans Figma (description du calque) l'alt prévu de
  chaque image de contenu — utile pour le dev et l'accessibilité.

### 5.4 Vidéo (Hero & immersion)
- **Usage :** boucle d'ambiance courte (paysages, faune) en option sur le Hero.
- **Règles :** **muette**, **autoplay + loop**, **sans son** ; durée ≤ 10–15 s ;
  poids maîtrisé (≤ ~2–3 Mo, compressée) ; **image de poster** (1re frame) affichée
  avant lecture et en fallback mobile / data économisée.
- **Mobile / connexion lente :** privilégier une **image statique** au lieu de la
  vidéo (la vidéo ne doit jamais bloquer l'affichage du contenu ni le CTA).
- **Accessibilité :** pas d'auto-play sonore ; respecter « réduire les animations » ;
  contrôle de lecture visible si la vidéo n'est pas purement décorative.
- Dans les maquettes : représenter la vidéo par sa **frame poster** + une icône ▶
  discrète, et annoter « vidéo boucle muette ».

### 5.5 Style visuel (direction des images)
- **Lumière naturelle**, tons chauds, authentique ; éviter les filtres artificiels saturés.
- Présence **humaine** régulière (Jack, voyageurs) → renforce la confiance.
- Cohérence colorimétrique avec la palette (terre, vert, sable, océan).
- Éviter les images surchargées : un sujet clair par visuel.

---

## 6. Checklist avant remise des maquettes

- [ ] Frames **Desktop 1440** + **Mobile 375** pour les 6 pages.
- [ ] Grilles appliquées (12 col desktop / 4 col mobile, gouttières & marges conformes).
- [ ] Tous les textes en **Text styles**, toutes les couleurs en **Variables** (zéro valeur libre).
- [ ] Espacements en multiples de 8, gérés par Auto-Layout.
- [ ] **Bouton WhatsApp flottant** présent sur chaque template.
- [ ] CTA primaire visible **above the fold** (Hero) sur desktop **et** mobile.
- [ ] Contrastes vérifiés (AA) — en particulier **texte sur Hero** et **texte sur vert WhatsApp**.
- [ ] Versions **FR et EN** d'au moins l'Accueil (vérifier l'expansion du texte EN/FR).
- [ ] Placeholders d'images au bon ratio + notes d'alt text.
- [ ] États interactifs des composants (survol/focus/erreur) présents dans la librairie.
- [ ] Prototype : liens de navigation + **CTA WhatsApp simulés** (lien sortant `wa.me`).

---

## 7. Récap express

| Sujet | Décision |
|-------|----------|
| **Desktop** | Conception 1440 px, contenu max 1200 px, pli ~900 px |
| **Mobile** | Conception 375 px, marges 16 px, pli ~720 px |
| **Grille** | 12 col / gouttière 24 / marge 120 (desktop) — 4 col / 16 / 16 (mobile) |
| **Sections** | 96 px desktop, 64 px mobile (Auto-Layout) |
| **Composants** | Fondations → base (variants) → composés → templates |
| **Images** | Photos réelles, ratios fixes, WebP, ≤300 Ko Hero, @1x/@2x |
| **Vidéo** | Hero boucle muette ≤3 Mo + poster, image statique en repli mobile |

> Prochaine étape suggérée : maquetter **Accueil** puis **Circuit détail** (page de
> conversion clé), valider les contrastes réels, puis figer la librairie avant le
> développement (J2).
