# Design System — Mada Jack's Safari (v1)

> Phase : J1 — Design & contenu · Dernière mise à jour : 2026-06-26
> Auteur : Senior Product / UX Designer
> **Périmètre :** spécifications de design (tokens, règles, composants). Aucun code.
> S'appuie sur les [wireframes](../wireframes/wireframes-v1.md), la
> [vision](../../docs/vision.md) et les [personas](../../docs/personas.md).

**Intention de marque :** *premium mais authentique, chaleureux, digne de
confiance, naturel.* On vend une aventure humaine à Madagascar, « l'Île Rouge » —
pas un luxe froid. Le design doit inspirer confiance et donner envie, sans surcharge
(connexions lentes, mobile-first).

---

## 1. Palette de couleurs

### 1.1 Concept
Une palette **terreuse et naturelle** inspirée de Madagascar :
- **Vert forêt profond** (primaire) → nature, parcs, sérénité, confiance.
- **Terracotta / latérite** (secondaire) → la terre rouge de l'Île Rouge, chaleur, authenticité.
- **Sable & crème** (neutres chauds) → fonds doux, premium, lisibilité.
- **Anthracite** (texte) → sérieux, contraste élevé.
- **Vert WhatsApp** réservé **exclusivement** aux actions de contact WhatsApp
  (cohérence de la marque WhatsApp, signal de conversion immédiatement reconnaissable).

> ⚠️ Règle d'or : le vert WhatsApp ne sert **jamais** de couleur décorative. Il
> identifie uniquement l'action « contacter Jack ».

### 1.2 Couleurs de marque (primaire — Vert forêt)

| Token | HEX | Usage |
|-------|-----|-------|
| `brand-50` | `#EEF3EF` | Fonds très clairs, survols légers |
| `brand-100` | `#D6E2D8` | Fonds de sections douces |
| `brand-300` | `#8DAE93` | Bordures, états désactivés |
| `brand-500` | `#3E6B4C` | **Couleur primaire** (éléments de marque) |
| `brand-700` | `#2C4E38` | Survols, en-têtes, texte sur fond clair |
| `brand-900` | `#1B3122` | Texte de marque très contrasté, footer |

### 1.3 Couleurs secondaires (Terracotta / latérite)

| Token | HEX | Usage |
|-------|-----|-------|
| `accent-50` | `#FBF0EA` | Fonds d'accent doux |
| `accent-300` | `#D89A7E` | Détails, illustrations |
| `accent-500` | `#C0653F` | **Accent principal** (highlights, puces, soulignés) |
| `accent-700` | `#9A4B2C` | Survols d'accent, contraste sur clair |

> L'accent terracotta attire l'œil ponctuellement (chiffres clés, soulignés,
> icônes), **pas** sur les boutons d'action principaux pour ne pas concurrencer
> le vert WhatsApp.

### 1.4 Neutres (chauds — sable & anthracite)

| Token | HEX | Usage |
|-------|-----|-------|
| `sand-50` | `#FAF6F0` | **Fond de page** (crème chaud) |
| `sand-100` | `#F2EBE0` | Fonds de cartes alternés, sections |
| `sand-200` | `#E5DAC9` | Bordures douces, séparateurs |
| `ink-400` | `#8A8275` | Texte tertiaire, légendes |
| `ink-600` | `#544E45` | Texte secondaire |
| `ink-900` | `#26231E` | **Texte principal** (anthracite chaud) |
| `white` | `#FFFFFF` | Cartes, surfaces surélevées |

### 1.5 Couleur fonctionnelle WhatsApp

| Token | HEX | Usage |
|-------|-----|-------|
| `whatsapp` | `#25D366` | Fond des boutons / bouton flottant WhatsApp |
| `whatsapp-dark` | `#1DA851` | Survol / état pressé |
| `on-whatsapp` | `#FFFFFF` | Texte/icône sur bouton WhatsApp |

### 1.6 Couleurs sémantiques (états)

| Token | HEX | Usage |
|-------|-----|-------|
| `success` | `#2E7D49` | Confirmation (ex. formulaire envoyé) |
| `error` | `#B3261E` | Erreur de validation |
| `warning` | `#B8761B` | Avertissement |
| `info` | `#2C6E8F` | Information neutre |
| `focus-ring` | `#2C6E8F` | Anneau de focus clavier (visible, contrasté) |

### 1.7 Rôles (tokens sémantiques → valeurs)

| Rôle | Valeur |
|------|--------|
| `bg/page` | `sand-50` |
| `bg/surface` | `white` |
| `bg/muted` | `sand-100` |
| `border/default` | `sand-200` |
| `text/primary` | `ink-900` |
| `text/secondary` | `ink-600` |
| `text/on-brand` | `white` |
| `action/primary` | `whatsapp` (conversion) |
| `action/secondary` | `brand-500` |
| `link` | `brand-700` |

---

## 2. Typographies

### 2.1 Familles
- **Titres (display)** : police **serif humaniste** → cachet premium et éditorial,
  évoque le récit de voyage.
  *Recommandations :* « Fraunces », « Playfair Display » ou « Lora ».
- **Texte courant (body) & UI** : police **sans-serif géométrique-humaniste**,
  très lisible sur mobile et en connexion lente.
  *Recommandations :* « Inter », « Source Sans 3 » ou « Work Sans ».

> Limiter à **2 familles** maximum (perf + cohérence). Charger uniquement les
> graisses utilisées. Prévoir des polices système en repli (fallback).

### 2.2 Échelle typographique (modulaire, base 16px / ratio ~1.2–1.25)

| Token | Taille (rem / px) | Graisse | Hauteur de ligne | Usage |
|-------|------------------|---------|------------------|-------|
| `display-xl` | 3.5 / 56 | 600 (serif) | 1.05 | Titre Hero (desktop) |
| `display-lg` | 2.75 / 44 | 600 (serif) | 1.1 | Titres de page |
| `h1` | 2.25 / 36 | 600 (serif) | 1.15 | Titres de section |
| `h2` | 1.75 / 28 | 600 (serif) | 1.2 | Sous-sections |
| `h3` | 1.375 / 22 | 600 (sans) | 1.25 | Titres de carte |
| `body-lg` | 1.125 / 18 | 400 (sans) | 1.6 | Intros, chapôs |
| `body` | 1.0 / 16 | 400 (sans) | 1.6 | **Texte courant** |
| `body-sm` | 0.875 / 14 | 400 (sans) | 1.5 | Légendes, méta (durée, pays) |
| `overline` | 0.75 / 12 | 600 (sans) | 1.4 | Sur-titres, labels (MAJ., interlettrage +0.08em) |
| `button` | 1.0 / 16 | 600 (sans) | 1 | Libellés de boutons |

### 2.3 Adaptation mobile
- `display-xl` → ~2.25–2.5rem (36–40px) sur mobile (fluide / clamp conceptuel).
- Titres réduits d'environ un cran ; **body reste à 16px minimum** (jamais en dessous,
  lisibilité + évite le zoom auto iOS).
- Longueur de ligne idéale : **60–75 caractères** (texte) ; pleine largeur lisible sur mobile.

### 2.4 Règles
- **Serif uniquement pour les titres**, jamais pour les paragraphes longs.
- Pas plus de **2 graisses par famille** affichées simultanément.
- Texte aligné à gauche (pas de justification — meilleure lisibilité, FR/EN).

---

## 3. Espacements

### 3.1 Échelle (base 4px, rythme 8px)

| Token | Valeur | Usage typique |
|-------|--------|---------------|
| `space-0` | 0 | — |
| `space-1` | 4px | Micro-espace (icône/texte) |
| `space-2` | 8px | Entre éléments serrés |
| `space-3` | 12px | Padding interne compact |
| `space-4` | 16px | **Unité de base** (padding carte, gaps) |
| `space-5` | 24px | Espace entre éléments d'une section |
| `space-6` | 32px | Padding de carte généreux |
| `space-8` | 48px | Espace inter-blocs |
| `space-10` | 64px | Rythme vertical de section (mobile) |
| `space-12` | 96px | **Espace entre sections (desktop)** |
| `space-16` | 128px | Respiration Hero / grandes séparations |

### 3.2 Rythme vertical des sections
- **Desktop :** padding vertical de section ≈ `space-12` (96px) à `space-16`.
- **Mobile :** ≈ `space-10` (64px). Garder de l'air = perception premium.

### 3.3 Grille & layout
- **Conteneur max** : ~1200px (contenu), ~720px pour les blocs de texte long (lisibilité).
- **Grille desktop** : 12 colonnes, gouttière `space-5` (24px).
- **Tablette** : 8 colonnes. **Mobile** : 4 colonnes, marge latérale `space-4` (16px).
- **Marges latérales (safe area)** : 16px mobile, 24–32px tablette, auto (centré) desktop.

### 3.4 Rayons & élévation (cohérence visuelle)

| Token | Valeur | Usage |
|-------|--------|-------|
| `radius-sm` | 8px | Champs, petits boutons, puces |
| `radius-md` | 12px | Boutons, inputs |
| `radius-lg` | 20px | Cartes |
| `radius-full` | 9999px | Bouton flottant WhatsApp, chips, avatars |

| Élévation | Usage |
|-----------|-------|
| `shadow-sm` | Cartes au repos (ombre douce, diffuse) |
| `shadow-md` | Cartes au survol, menus déroulants |
| `shadow-lg` | Bouton flottant WhatsApp, modales |

> Ombres **chaudes et subtiles** (teinte ink, faible opacité). Éviter les ombres
> dures/noires qui cassent l'ambiance naturelle.

---

## 4. Boutons

### 4.1 Hiérarchie

| Type | Rôle | Apparence |
|------|------|-----------|
| **Primaire WhatsApp** | Conversion (action n°1 du site) | Fond `whatsapp`, texte blanc, icône WhatsApp à gauche |
| **Primaire de marque** | Action structurante non-WhatsApp (« Voir les circuits ») | Fond `brand-500`, texte blanc |
| **Secondaire (outline)** | Action alternative (« Découvrir ») | Bordure `brand-500`, texte `brand-700`, fond transparent |
| **Tertiaire / lien** | Navigation discrète (« Voir tout ») | Texte `brand-700` souligné au survol, sans fond |
| **Icône** | Burger, langue, réseaux | Zone cliquable carrée, sans fond ou fond léger |

> Un **seul bouton primaire visible par section** (cf. règle UX). Le WhatsApp prime
> toujours visuellement sur le primaire de marque.

### 4.2 Spécifications

| Propriété | Valeur |
|-----------|--------|
| Hauteur (md, desktop) | 48px |
| Hauteur (lg, CTA Hero) | 56px |
| Hauteur (sm) | 40px |
| Padding horizontal | `space-5` (24px) min |
| Rayon | `radius-md` (12px) |
| Libellé | `button` (16px / 600) |
| Icône + texte | gap `space-2` (8px) |
| Cible tactile mini | **44×44px** (zone cliquable) |

### 4.3 États (obligatoires pour tous les boutons)
`repos` · `survol` (assombrir ~8–10 %) · `actif/pressé` (assombrir + léger enfoncement) ·
`focus clavier` (**anneau `focus-ring` 2px + offset 2px**) · `désactivé` (opacité réduite,
non cliquable) · `chargement` (spinner + libellé, ex. envoi de formulaire).

### 4.4 Bouton flottant WhatsApp (spécifique)
- Forme : `radius-full`, icône WhatsApp seule (desktop : icône + libellé optionnel
  « Écrire à Jack »).
- Position : fixe, coin bas-droite, marge `space-4`/`space-5` des bords.
- Élévation `shadow-lg`. Taille mini 56px. Toujours au-dessus du contenu (sauf modales).
- Accessible : libellé/`aria-label` explicite, jamais une simple icône muette.

---

## 5. Cartes

Composant central (destinations, circuits, témoignages, piliers).

### 5.1 Anatomie générale
```
┌────────────────────────────┐
│ [IMG média 16:9 ou 4:3]    │  ← visuel (lazy-load, ratio fixe)
├────────────────────────────┤
│ Overline / méta (option)   │
│ Titre (h3)                 │
│ Description courte (body-sm)│
│ Méta : ⏱ durée · 📍 zone   │  (circuits)
│ (CTA primaire) (CTA second.)│
└────────────────────────────┘
```

### 5.2 Spécifications communes
- Fond `white`, rayon `radius-lg` (20px), `shadow-sm` au repos → `shadow-md` au survol.
- Padding interne `space-4` à `space-6`. Image à bords arrondis cohérents (haut de carte).
- Survol : légère élévation + léger zoom image (≤1.03). Toute la carte **cliquable**
  (lien principal), CTA explicite en complément.
- **Ratio d'image fixe** pour éviter les sauts de mise en page (CLS) et garder l'alignement.

### 5.3 Variantes

| Variante | Contenu spécifique |
|----------|--------------------|
| **Carte destination** | Image, nom, accroche, lien « Découvrir » |
| **Carte circuit** | Image, titre, durée (⏱), zones (📍), temps forts, double CTA (Voir / 🟢 Demander) |
| **Carte témoignage** | Citation (❝), photo + nom + pays, circuit concerné, note (option). Pas d'image média en haut, fond `sand-100` possible |
| **Carte pilier (« Pourquoi »)** | Icône, titre court, 1 phrase. Sans image |
| **Carte stat/expertise** | Grand chiffre (accent terracotta), libellé. Page À propos |

### 5.4 Grilles de cartes
- Desktop : 3 colonnes (destinations/piliers), 2 colonnes (circuits larges).
- Tablette : 2 colonnes. Mobile : 1 colonne empilée **ou** carrousel à défilement
  horizontal (destinations, témoignages).

---

## 6. Formulaires

Concerne surtout le **formulaire de secours** de la page Contact (WhatsApp reste prioritaire).

### 6.1 Principes
- **Minimum de champs** : nom, email, dates/durée souhaitée, message. Moins de friction = plus d'envois.
- Un champ par ligne sur mobile ; labels **toujours visibles au-dessus** du champ
  (pas de placeholder en guise de label).
- Indiquer clairement les champs **obligatoires** et **optionnels**.

### 6.2 Spécifications des champs

| Propriété | Valeur |
|-----------|--------|
| Hauteur de champ | 48px (cible tactile confortable) |
| Padding interne | `space-3`/`space-4` |
| Rayon | `radius-md` (12px) |
| Bordure repos | `border/default` (`sand-200`) |
| Bordure focus | `brand-500` + anneau `focus-ring` |
| Label | `body-sm` (14px / 600), au-dessus |
| Texte saisi | `body` (16px — **évite le zoom auto iOS**) |
| Aide / hint | `body-sm`, `text/secondary`, sous le champ |
| Espace entre champs | `space-5` (24px) |

### 6.3 États & validation
- États : `repos` · `focus` · `rempli` · `erreur` · `désactivé` · `succès`.
- **Erreur** : bordure `error`, message texte explicite **sous** le champ
  (jamais uniquement la couleur — accessibilité), icône optionnelle.
- Validation **après interaction** (on blur), pas pendant la frappe ; résumé d'erreurs
  en haut si plusieurs.
- **Confirmation d'envoi** : message `success` clair + proposition de continuer sur
  WhatsApp (« Pour une réponse plus rapide, écrivez-nous sur WhatsApp »).
- Bouton d'envoi : primaire de marque, état `chargement` pendant la soumission.

### 6.4 Composants de formulaire
Input texte · Textarea (message) · Sélecteur de dates / durée · Select (durée, nb
voyageurs — option) · Checkbox (consentement RGPD) · Label · Message d'aide ·
Message d'erreur · Bouton submit.

> **Consentement / RGPD** : case à cocher explicite pour le traitement de la demande
> + lien vers Mentions légales. Pas de pré-cochage.

---

## 7. Navigation

### 7.1 En-tête (Header)
- **Desktop :** barre sticky. Logo à gauche · liens centraux (Accueil, Destinations,
  Circuits, À propos, Avis) · à droite : sélecteur **FR/EN** + **bouton Contact mis
  en avant** (style WhatsApp ou primaire de marque).
- **État au scroll** : header légèrement condensé + `shadow-sm` une fois la page
  défilée (repère de profondeur, sans distraction).
- **Lien actif** : indicateur clair (souligné accent terracotta ou poids renforcé).

### 7.2 En-tête mobile
- Logo à gauche · FR/EN + **[☰]** à droite.
- Menu **plein écran** à l'ouverture : liens empilés en `h3`, sélecteur FR/EN en haut,
  **CTA WhatsApp en bas** du menu (toujours atteignable au pouce).
- Fermeture : croix claire, fond opaque (lisibilité).

### 7.3 Sélecteur de langue (FR/EN)
- Toujours visible (header + footer). Forme : deux libellés `FR | EN` avec l'actif
  marqué, ou menu compact. Mémorise le choix. Jamais caché derrière plusieurs clics.

### 7.4 Pied de page (Footer)
- Fond sombre (`brand-900`) ou `sand-100`, texte contrasté.
- Colonnes : Marque + baseline · Navigation · Contact (WhatsApp + email + réseaux) ·
  Langue + Mentions légales.
- Ligne de réassurance : « Tour-opérateur local · FR/EN · Réponse rapide ».
- Mobile : colonnes empilées (accordéon optionnel).

### 7.5 Bouton WhatsApp flottant
- Présent sur **toutes** les pages (cf. §4.4). Élément de navigation/conversion permanent.

### 7.6 Fil d'Ariane (option)
- Sur pages de détail (Circuit / Destination) : `Accueil / Circuits / [Nom]` pour
  l'orientation. Discret, `body-sm`.

---

## 8. Recommandations d'accessibilité

Cible : **WCAG 2.1 niveau AA**. L'accessibilité renforce aussi la confiance et le SEO.

### 8.1 Contrastes
- Texte courant : ratio **≥ 4.5:1** ; grands titres (≥24px ou 19px gras) : **≥ 3:1**.
- Vérifier `ink-900` sur `sand-50` (élevé ✓) et **texte blanc sur `whatsapp`** (à
  valider — viser ≥4.5:1 ; sinon assombrir le vert ou renforcer la graisse).
- Ne **jamais** transmettre une information par la couleur seule (erreurs de
  formulaire, liens, états actifs → ajouter texte/icône/soulignement).

### 8.2 Navigation clavier & focus
- Tous les éléments interactifs **atteignables et activables au clavier**, ordre logique.
- **Anneau de focus visible** (`focus-ring`, 2px + offset) sur boutons, liens, champs,
  cartes cliquables. Ne jamais supprimer l'outline sans alternative.
- Lien **« Aller au contenu »** (skip link) en haut de page.
- Menu mobile : piégeage du focus quand ouvert, fermeture à `Échap`.

### 8.3 Cibles tactiles & ergonomie mobile
- Zones cliquables **≥ 44×44px**, espacées d'au moins `space-2` (8px).
- CTA primaires atteignables au pouce (bas d'écran sur mobile).

### 8.4 Sémantique & lecteurs d'écran
- Structure de titres **hiérarchique** (un seul `h1` par page, pas de saut de niveau).
- **Texte alternatif** descriptif sur toutes les images de contenu ; images purement
  décoratives marquées comme telles (alt vide).
- Boutons icône (burger, WhatsApp, langue, réseaux) avec **libellé accessible**
  (`aria-label`).
- Langue de page déclarée (`lang`) et **mise à jour à la bascule FR/EN**.
- Régions repères (header, nav, main, footer) correctement identifiées.

### 8.5 Médias
- Pas d'**auto-play sonore** (vidéo Hero : muette, lecture optionnelle, contrôle visible).
- Respecter la préférence **« réduire les animations »** (atténuer zooms/transitions).
- Sous-titres si vidéo parlée.

### 8.6 Lisibilité & robustesse
- Texte corps **16px minimum** ; supporter le **zoom à 200 %** sans casse.
- Contenu lisible sans dépendre uniquement de la couleur ou du survol.
- Formulaires : labels liés aux champs, messages d'erreur annoncés (live region).

---

## 9. Récapitulatif des tokens (référence rapide)

| Catégorie | Tokens clés |
|-----------|-------------|
| **Couleur** | `brand-500 #3E6B4C`, `accent-500 #C0653F`, `sand-50 #FAF6F0`, `ink-900 #26231E`, `whatsapp #25D366` |
| **Type** | Serif (titres) + Sans (texte) · échelle `display-xl`…`overline` · body 16px |
| **Espace** | base 4px, rythme 8px · sections 96px desktop / 64px mobile |
| **Rayon** | sm 8 · md 12 · lg 20 · full |
| **Boutons** | primaire WhatsApp · primaire marque · outline · lien · icône (h 48px, cible 44px) |
| **Cartes** | radius-lg, shadow-sm→md, image ratio fixe, variantes destination/circuit/témoignage |
| **Accessibilité** | WCAG AA · contraste 4.5:1 · focus visible · cibles 44px · alt + aria-label |

---

## 10. Principes directeurs (à garder en tête)

1. **WhatsApp = vert dédié**, jamais décoratif → le geste de conversion est toujours reconnaissable.
2. **Naturel & premium** : neutres chauds (sable), vert forêt, touches terracotta. Pas de noir pur, pas de saturé criard.
3. **Mobile-first & léger** : images optimisées, ratios fixes (anti-CLS), peu de composants lourds.
4. **Confiance par la clarté** : hiérarchie nette, un CTA primaire par section, beaucoup d'air.
5. **Bilingue & accessible par défaut** : chaque libellé pensé FR/EN, AA respecté dès la conception.
6. **Cohérence par les tokens** : tout composant réutilise les mêmes couleurs, espaces et rayons.

> Prochaine étape suggérée (J1) : décliner ces tokens en **maquettes haute fidélité**
> de l'Accueil et du Circuit détail (page de conversion clé), puis valider les
> contrastes réels avant le développement (J2).
