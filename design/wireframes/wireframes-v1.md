# Wireframes basse fidélité — Mada Jack's Safari (v1)

> Phase : J1 — Design & contenu · Dernière mise à jour : 2026-06-26
> Auteur : Senior Product / UX Designer
> **Périmètre :** structure et expérience uniquement. Aucun code, aucune couleur,
> aucune typographie. Les blocs `[ ]` sont des zones de contenu, pas un design final.

Ces wireframes traduisent la [vision](../../docs/vision.md), les
[personas](../../docs/personas.md), les [fonctionnalités](../../docs/features.md)
et le [sitemap](../../docs/sitemap.md) en structures de pages.

**Fil rouge UX (rappel) :** chaque page doit *inspirer → rassurer → convertir vers
WhatsApp*. Le CTA WhatsApp n'est jamais à plus d'un geste.

---

## Légende des schémas

```
┌─────────┐   bloc / conteneur          [IMG]   emplacement image
│  texte  │   zone de contenu           [▶]     vidéo / lecture
└─────────┘                             (CTA)   bouton d'action
≈≈≈≈≈≈≈≈≈     séparation de section     [☰]     menu burger (mobile)
🟢 WA         action WhatsApp           ↓       indication de scroll
```

---

# 0. Éléments globaux (présents sur TOUTES les pages)

Définis une seule fois ici, réutilisés sur chaque page.

### 0.1 En-tête (Header)
- **Rôle :** orientation permanente + accès au contact + langue.
- **Desktop :** barre horizontale fixe (sticky).
  ```
  ┌───────────────────────────────────────────────────────────────┐
  │ [LOGO]   Accueil  Destinations  Circuits  À propos  Avis   │ FR│EN │  (Contact 🟢)│
  └───────────────────────────────────────────────────────────────┘
  ```
- **Mobile :** logo à gauche, **[☰]** à droite ; le menu s'ouvre en plein écran.
  Sélecteur FR/EN visible en haut du menu déroulé.
  ```
  ┌──────────────────────────────┐
  │ [LOGO]                 FR|EN [☰] │
  └──────────────────────────────┘
  ```
- **Composants :** Logo, NavLinks, LanguageSwitcher (FR/EN), bouton Contact mis en avant, MenuBurger (mobile).

### 0.2 Bouton WhatsApp flottant
- **Rôle :** CTA de conversion **toujours** accessible.
- **Desktop & Mobile :** pastille flottante fixe, coin bas-droite, au-dessus du contenu.
- Sur mobile, prioritaire sur tout autre élément flottant.

### 0.3 Pied de page (Footer)
- **Rôle :** réassurance finale, liens secondaires, contact alternatif.
- **Contenu :** mini-logo + baseline · liens de navigation · réseaux sociaux ·
  WhatsApp + email · sélecteur FR/EN · lien Mentions légales · ligne de crédibilité
  (« Tour-opérateur local · FR/EN · Réponse rapide »).
- **Desktop :** 3–4 colonnes. **Mobile :** colonnes empilées, accordéon optionnel.

### 0.4 Bandeau de réassurance (composant réutilisable)
- Bande de 3–4 pictos + libellés courts : *Local & basé à Madagascar · Sur-mesure ·
  FR/EN · Réponse rapide via WhatsApp*. Réutilisé sur Accueil, À propos, Contact.

---

# 1. ACCUEIL

### 1. Objectif de la page
Capter en quelques secondes, **inspirer** (donner envie de Madagascar), **rassurer**
(Jack est réel et expert) et **orienter vers WhatsApp**. C'est la vitrine et le
principal point d'entrée du tunnel de conversion.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **Hero immersif** | Choc visuel + accroche + proposition de valeur + 1er CTA WhatsApp. Donne le ton premium et authentique. |
| 2 | **Bandeau de réassurance** | Lever le doute immédiatement (local, sur-mesure, FR/EN, réponse rapide). |
| 3 | **Pourquoi Mada Jack's Safari** | Expliciter la valeur (expertise locale, accompagnement complet, sur-mesure). 3–4 piliers. |
| 4 | **Destinations phares** | Faire rêver + amorcer l'exploration → renvoi vers Destinations. |
| 5 | **Circuits inspirants** | Rendre le voyage concret (2–3 exemples) → renvoi vers Circuits. |
| 6 | **Témoignages** | Preuve sociale = confiance avant le contact. |
| 7 | **À propos de Jack (encart)** | Humaniser : visage + courte histoire → renvoi vers À propos. |
| 8 | **CTA final** | « Planifions votre voyage » + WhatsApp. Capter ceux qui ont scrollé jusqu'au bout. |

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER (sticky)                                        │
├───────────────────────────────────────────────────────┤
│ HERO  [IMG/▶ plein écran]                              │
│   Titre accroche · sous-titre (proposition de valeur)  │
│   (CTA 🟢 Planifier mon voyage)   (CTA Découvrir ↓)    │
├───────────────────────────────────────────────────────┤
│ RÉASSURANCE : [◇ local][◇ sur-mesure][◇ FR/EN][◇ WA]  │
├───────────────────────────────────────────────────────┤
│ POURQUOI :  [◇ pilier][◇ pilier][◇ pilier][◇ pilier]  │
├───────────────────────────────────────────────────────┤
│ DESTINATIONS PHARES (grille 3–4 cartes)                │
│   [IMG]   [IMG]   [IMG]   [IMG]                         │
│                       (CTA Voir toutes les destinations)│
├───────────────────────────────────────────────────────┤
│ CIRCUITS INSPIRANTS (2–3 cartes larges)                │
│   [IMG | titre · durée · temps forts · CTA]            │
│                          (CTA Voir tous les circuits)  │
├───────────────────────────────────────────────────────┤
│ TÉMOIGNAGES (carrousel ou 3 colonnes)                  │
│   [❝ avis · nom · pays]  [❝ … ]  [❝ … ]                │
├───────────────────────────────────────────────────────┤
│ À PROPOS (2 col : [IMG Jack] | texte court + CTA)      │
├───────────────────────────────────────────────────────┤
│ CTA FINAL (bandeau pleine largeur) (🟢 Démarrer sur WA)│
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- Tout empilé en **une colonne**, scroll vertical.
- Hero plein écran avec CTA WhatsApp visible **sans scroll** (above the fold).
- Grilles → **carrousels horizontaux** ou cartes empilées (1 par ligne).
- Témoignages en **swipe** horizontal (1 carte visible).
- CTA WhatsApp flottant permanent en bas.
```
[HEADER ☰]
[HERO IMG]
 Titre + sous-titre
 (🟢 Planifier)
≈≈≈
[Réassurance: chips défilantes →]
≈≈≈
[Pourquoi: piliers empilés]
≈≈≈
[Destinations: cartes empilées / swipe →]
 (Voir toutes)
≈≈≈
[Circuits: cartes empilées]
 (Voir tous)
≈≈≈
[Témoignages: swipe →]
≈≈≈
[À propos: IMG puis texte]
≈≈≈
[CTA final 🟢]
[FOOTER]
              [🟢 WA]
```

### 6. Composants nécessaires
Header · Hero (média + accroche) · Bandeau réassurance · Carte « pilier » ·
Carte destination · Carte circuit · Carrousel/Slider témoignage · Encart À propos ·
Bandeau CTA · Footer · Bouton WhatsApp flottant.

### 7. Appels à l'action (CTA)
- **Primaire :** 🟢 « Planifier mon voyage » (Hero) → WhatsApp.
- **Secondaire :** « Découvrir » (scroll vers sections).
- **Navigation :** « Voir toutes les destinations », « Voir tous les circuits ».
- **De clôture :** 🟢 « Démarrer la conversation » (CTA final).
- Persistant : 🟢 WhatsApp flottant.

---

# 2. À PROPOS

### 1. Objectif de la page
**Humaniser et crédibiliser.** Transformer « une agence inconnue » en « Jack, une
personne de confiance ». C'est la page qui répond directement à la peur de l'arnaque.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **En-tête de page** | Titre clair (« Rencontrez Jack ») + portrait. Donne un visage. |
| 2 | **Histoire de Jack** | Récit personnel : parcours, lien à Madagascar, pourquoi ce métier. Crée l'attachement. |
| 3 | **Expertise & langues** | Preuves de compétence : années d'expérience, régions connues, FR/EN, accompagnement complet. |
| 4 | **Philosophie / engagement** | Tourisme authentique & responsable, valeurs. Aligne avec les personas sensibles à l'authenticité. |
| 5 | **Galerie « Jack sur le terrain »** | Photos réelles = preuve tangible d'activité. |
| 6 | **Mini-témoignages** | Renfort de confiance par la preuve sociale. |
| 7 | **CTA contact** | « Discutons de votre projet » → WhatsApp. |

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER                                                 │
├───────────────────────────────────────────────────────┤
│ EN-TÊTE : [IMG portrait Jack] | Titre + phrase d'accroche│
├───────────────────────────────────────────────────────┤
│ HISTOIRE (texte sur largeur lisible, ~2 colonnes max)  │
├───────────────────────────────────────────────────────┤
│ EXPERTISE : [◇ X ans][◇ régions][◇ FR/EN][◇ tout géré]│
├───────────────────────────────────────────────────────┤
│ PHILOSOPHIE (texte + [IMG d'appui])                    │
├───────────────────────────────────────────────────────┤
│ GALERIE (grille 3–4 photos terrain)                    │
├───────────────────────────────────────────────────────┤
│ MINI-TÉMOIGNAGES (2–3)        (CTA Lire tous les avis) │
├───────────────────────────────────────────────────────┤
│ CTA (🟢 Discutons de votre projet)                     │
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- Portrait de Jack **en premier**, grand, suivi du titre → on voit le visage tout de suite.
- Histoire en paragraphe pleine largeur, lecture confortable.
- Expertise en **liste verticale** d'éléments (pictos + libellés).
- Galerie en swipe horizontal.
- CTA WhatsApp répété en fin de page + flottant.

### 6. Composants nécessaires
Header · En-tête de page avec portrait · Bloc récit · Cartes « stat/expertise » ·
Bloc philosophie média+texte · Galerie photos · Carte témoignage (réutilisée) ·
Bandeau CTA · Footer · WhatsApp flottant.

### 7. Appels à l'action (CTA)
- **Primaire :** 🟢 « Discutons de votre projet » → WhatsApp.
- **Secondaire :** « Lire tous les avis » → page Avis ; « Voir les circuits ».
- Persistant : 🟢 WhatsApp flottant.

---

# 3. DESTINATIONS

### 1. Objectif de la page
**Faire rêver et structurer la découverte géographique.** Aider le voyageur à se
projeter sur « où aller » à Madagascar, et l'amener à vouloir intégrer un lieu à
son voyage.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **En-tête de page** | Titre + intro courte : « Madagascar région par région ». Cadre l'exploration. |
| 2 | **(Optionnel) Repères / carte** | Carte simple ou regroupement par zone (Nord, Sud, Côtes…). *Could v1.* |
| 3 | **Grille des destinations** | Cœur de page : cartes visuelles cliquables. Inspiration + navigation. |
| 4 | **Bloc « sur-mesure »** | Rappeler que chaque destination s'intègre dans un voyage personnalisé. |
| 5 | **CTA contact** | « Composons votre itinéraire » → WhatsApp. |

> La **page de détail destination** (`/destinations/:slug`) est décrite en annexe A.

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER                                                 │
├───────────────────────────────────────────────────────┤
│ EN-TÊTE : Titre + intro                                │
│ [ filtres légers par zone : Nord | Sud | Côtes | Tous ]│  (option)
├───────────────────────────────────────────────────────┤
│ GRILLE (3 colonnes)                                    │
│ [IMG titre]  [IMG titre]  [IMG titre]                  │
│ [IMG titre]  [IMG titre]  [IMG titre]                  │
│  chaque carte : nom · accroche · (Découvrir →)         │
├───────────────────────────────────────────────────────┤
│ BLOC SUR-MESURE (texte + 🟢 CTA)                       │
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- En-tête compact.
- Filtres par zone = **chips horizontales** scrollables (si présents).
- Grille → **1 carte par ligne** (image large + nom + accroche), scroll vertical.
- Bloc sur-mesure + CTA WhatsApp en fin de page.

### 6. Composants nécessaires
Header · En-tête de page · (Filtres par zone — chips) · Carte destination ·
Grille responsive · Bloc CTA sur-mesure · Footer · WhatsApp flottant ·
(Carte géographique — optionnelle).

### 7. Appels à l'action (CTA)
- **Sur chaque carte :** « Découvrir » → page détail destination.
- **Primaire de page :** 🟢 « Composons votre itinéraire » → WhatsApp.
- Persistant : 🟢 WhatsApp flottant.

---

# 4. CIRCUITS

### 1. Objectif de la page
**Rendre le voyage concret et adaptable.** Donner des itinéraires types qui aident
le voyageur à se projeter, puis déclencher une demande personnalisée via WhatsApp.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **En-tête de page** | Titre + intro : « Des itinéraires inspirants, 100 % personnalisables ». |
| 2 | **(Optionnel) Filtres** | Par durée / thème (nature, plages, famille, aventure). *Could v1.* |
| 3 | **Liste des circuits** | Cartes : visuel, titre, durée, temps forts, aperçu d'étapes. |
| 4 | **Rappel « personnalisable »** | Lever l'objection « aucun ne me correspond exactement ». |
| 5 | **Section confiance courte** | 1–2 témoignages liés à des circuits réalisés. |
| 6 | **CTA contact** | « Demander un circuit sur mesure » → WhatsApp. |

> La **page de détail circuit** (`/circuits/:slug`) est décrite en annexe B —
> c'est la page de conversion la plus importante du site.

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER                                                 │
├───────────────────────────────────────────────────────┤
│ EN-TÊTE : Titre + intro                                │
│ [ filtres : Durée ▾ | Thème ▾ ]                        │  (option)
├───────────────────────────────────────────────────────┤
│ LISTE (cartes larges, 1–2 par ligne)                   │
│ [IMG | Titre · ⏱ durée · 📍 étapes-clés · temps forts │
│        (Voir le circuit →) (🟢 Demander) ]             │
│ [IMG | ... ]                                           │
├───────────────────────────────────────────────────────┤
│ RAPPEL SUR-MESURE (« on adapte tout à vous »)          │
├───────────────────────────────────────────────────────┤
│ TÉMOIGNAGES liés circuits                              │
├───────────────────────────────────────────────────────┤
│ CTA (🟢 Demander un circuit sur mesure)                │
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- Filtres → chips / menu déroulant compact.
- Cartes circuit empilées : image en haut, puis titre, durée, temps forts, 2 CTA
  (Voir / 🟢 Demander).
- Témoignages en swipe.
- CTA WhatsApp en fin de page + flottant.

### 6. Composants nécessaires
Header · En-tête de page · (Filtres durée/thème) · Carte circuit (image + meta
durée/étapes + double CTA) · Carte témoignage · Bloc CTA · Footer · WhatsApp flottant.

### 7. Appels à l'action (CTA)
- **Sur chaque carte :** « Voir le circuit » (détail) **+** 🟢 « Demander » (WhatsApp pré-rempli avec le nom du circuit).
- **Primaire de page :** 🟢 « Demander un circuit sur mesure ».
- Persistant : 🟢 WhatsApp flottant.

---

# 5. AVIS CLIENTS

### 1. Objectif de la page
**Rassurer par la preuve sociale.** Concentrer les témoignages authentiques pour
lever la peur de l'arnaque et donner le dernier coup de pouce vers le contact.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **En-tête de page** | Titre + résumé de réassurance (« Ils ont voyagé avec Jack »). |
| 2 | **(Optionnel) Synthèse de confiance** | Note moyenne / nb d'avis / liens vers avis externes (Google, TripAdvisor). |
| 3 | **Liste des témoignages** | Cœur : avis détaillés (texte, nom, pays, photo, circuit concerné). |
| 4 | **Avis externes vérifiables** | Liens sortants = preuve indépendante. |
| 5 | **CTA contact** | « Vous aussi, vivez l'expérience » → WhatsApp. |

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER                                                 │
├───────────────────────────────────────────────────────┤
│ EN-TÊTE : Titre + accroche confiance                   │
├───────────────────────────────────────────────────────┤
│ SYNTHÈSE : [★ note] [N avis] [logos avis externes]     │  (option)
├───────────────────────────────────────────────────────┤
│ TÉMOIGNAGES (grille 2–3 colonnes, type « mur »)        │
│ [❝ avis · photo · nom · pays · circuit]                │
│ [❝ … ]  [❝ … ]  [❝ … ]                                 │
│                    (Charger plus)                      │
├───────────────────────────────────────────────────────┤
│ AVIS EXTERNES (CTA Voir sur Google / TripAdvisor ↗)    │
├───────────────────────────────────────────────────────┤
│ CTA (🟢 Vous aussi, parlez à Jack)                     │
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- En-tête + synthèse compacte (note + nb d'avis).
- Témoignages **empilés** (1 par ligne), bouton « Charger plus » ou scroll infini léger.
- Liens avis externes en boutons pleine largeur.
- CTA WhatsApp en fin + flottant.

### 6. Composants nécessaires
Header · En-tête de page · Bloc synthèse de confiance (note/compteur/logos) ·
Carte témoignage détaillée · Grille/mur responsive · Bouton « Charger plus » ·
Liens avis externes · Bloc CTA · Footer · WhatsApp flottant.

### 7. Appels à l'action (CTA)
- **Primaire :** 🟢 « Vous aussi, parlez à Jack » → WhatsApp.
- **Secondaire :** « Voir nos avis sur Google / TripAdvisor » ↗ (liens externes).
- **Croisé :** « Découvrir les circuits ».
- Persistant : 🟢 WhatsApp flottant.

---

# 6. CONTACT

### 1. Objectif de la page
**Convertir, sans friction.** Offrir le chemin le plus court vers la conversation
WhatsApp, tout en proposant des alternatives (formulaire de secours, email) pour ne
perdre personne.

### 2 & 3. Sections (ordre + rôle)

| # | Section | Rôle UX |
|---|---------|---------|
| 1 | **En-tête de page** | Titre rassurant + délai de réponse + langues (« Réponse rapide · FR/EN »). |
| 2 | **WhatsApp en priorité** | Bloc dominant : gros bouton WhatsApp + message pré-rempli. C'est le chemin n°1. |
| 3 | **Formulaire de secours** | Pour ceux sans WhatsApp : champs essentiels → envoie une demande. *Should v1.* |
| 4 | **Coordonnées alternatives** | Email, réseaux sociaux. |
| 5 | **Bandeau de réassurance** | Rappel local / sur-mesure / FR-EN. |
| 6 | **(Optionnel) FAQ courte** | Lever les dernières objections (délais, devis, paiement sur place). |

### 4. Organisation desktop
```
┌───────────────────────────────────────────────────────┐
│ HEADER                                                 │
├───────────────────────────────────────────────────────┤
│ EN-TÊTE : « Parlons de votre voyage » · FR/EN · délai  │
├───────────────────────────────────────────────────────┤
│ 2 COLONNES :                                           │
│  ┌── WHATSAPP (priorité) ──┐  ┌── FORMULAIRE secours ─┐│
│  │ Pourquoi WA · avantages │  │ Nom                   ││
│  │ (🟢 Démarrer sur WA)    │  │ Email                 ││
│  │ Message pré-rempli      │  │ Dates / durée         ││
│  │                         │  │ Message               ││
│  │                         │  │ (Envoyer la demande)  ││
│  └─────────────────────────┘  └───────────────────────┘│
├───────────────────────────────────────────────────────┤
│ ALTERNATIVES : [email] [réseaux sociaux]               │
├───────────────────────────────────────────────────────┤
│ RÉASSURANCE : [◇ local][◇ sur-mesure][◇ FR/EN]        │
├───────────────────────────────────────────────────────┤
│ FAQ courte (accordéon)                                 │  (option)
├───────────────────────────────────────────────────────┤
│ FOOTER                                                 │
└───────────────────────────────────────────────────────┘
                                          [🟢 WA flottant]
```

### 5. Organisation mobile
- **WhatsApp en premier**, gros bouton plein largeur, visible sans scroll.
- Formulaire de secours **en dessous** (priorité claire à WhatsApp), champs empilés.
- Alternatives (email, réseaux) en boutons.
- FAQ en accordéon.
- WhatsApp flottant toujours présent (redondance assumée = conversion maximale).

### 6. Composants nécessaires
Header · En-tête de page (avec délai + langues) · Bloc WhatsApp prioritaire
(bouton + message pré-rempli) · Formulaire (champs : nom, email, dates/durée,
message + validation) · Liste coordonnées alternatives · Bandeau réassurance ·
Accordéon FAQ (option) · Footer · WhatsApp flottant.

### 7. Appels à l'action (CTA)
- **Primaire :** 🟢 « Démarrer la conversation sur WhatsApp » (message pré-rempli).
- **Secondaire :** « Envoyer la demande » (formulaire de secours).
- **Tertiaire :** email, réseaux sociaux.
- Persistant : 🟢 WhatsApp flottant.

---

# Annexes — Pages de détail (rappel, hors des 6 pages demandées)

> Mentionnées pour cohérence du parcours ; à wireframer en détail lors d'une itération.

### Annexe A — Destination détail (`/destinations/:slug`)
- En-tête média (nom + zone) → Galerie → Description → Temps forts → Meilleure
  saison → Activités possibles → Circuits liés → **CTA 🟢 « Inclure cette
  destination dans mon voyage »** (WhatsApp pré-rempli).

### Annexe B — Circuit détail (`/circuits/:slug`) — page de conversion clé
- En-tête (titre · durée · carte/zones) → Galerie → **Itinéraire jour par jour /
  étapes** → Temps forts → Ce qui est inclus → Mention « 100 % personnalisable » →
  Témoignages liés → **CTA 🟢 « Demander ce circuit »** (WhatsApp pré-rempli avec le
  nom du circuit). CTA répété en haut et en bas.

---

# Principes UX transverses (récap pour le design J1→J2)

1. **WhatsApp à un geste, partout** : flottant + CTA en fin de chaque page + CTA contextuels.
2. **Mobile-first** : grilles desktop → cartes empilées / swipe sur mobile ; CTA
   primaire visible above the fold.
3. **Confiance d'abord** : réassurance + témoignages présents sur les pages clés,
   visage de Jack mis en avant.
4. **Hiérarchie claire** : un seul CTA primaire par section, le reste secondaire.
5. **Sobriété de contenu** : connexions lentes → peu d'éléments lourds, images
   optimisées, pas de surcharge.
6. **Bilingue natif** : tout libellé de CTA et de navigation pensé FR **et** EN.
7. **Cohérence des composants** : Header, Footer, Carte témoignage, Bandeau
   réassurance et Bouton WhatsApp sont mutualisés sur toutes les pages.
```
