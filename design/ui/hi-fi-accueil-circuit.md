# Maquettes haute fidélité — Accueil & Circuit détail (v1)

> Phase : J1 — Design & contenu · Dernière mise à jour : 2026-06-26
> Auteur : Senior Product Designer
> **Périmètre :** conception détaillée de 2 écrans. S'appuie sur les
> [wireframes](../wireframes/wireframes-v1.md), le [Design System](./design-system.md)
> et les [specs Figma](./figma-specs.md). Aucun code.

**Note sur le contenu :** les textes ci-dessous sont des **propositions rédactionnelles
prêtes à valider** (ton premium, chaleureux, FR). Les versions EN sont à produire en
miroir. Tout libellé peut être ajusté par Jack.

**Rappels de marque :** vert forêt `brand-500`, terracotta `accent-500`, sable
`sand-50`, anthracite `ink-900`, vert WhatsApp **réservé aux actions de contact**.

---

# ÉCRAN 1 — PAGE ACCUEIL

## A. Structure finale (ordre des sections)

1. Header (sticky)
2. **Hero** immersif
3. Bandeau de réassurance
4. Pourquoi Mada Jack's Safari (piliers)
5. Destinations phares
6. Circuits inspirants
7. Témoignages
8. À propos de Jack (encart)
9. CTA final
10. Footer
11. Bouton WhatsApp flottant (overlay permanent)

---

## B. Contenu détaillé par section

### 1. Header
- Logo « Mada Jack's Safari » (à gauche).
- Nav : Accueil · Destinations · Circuits · À propos · Avis.
- À droite : sélecteur **FR | EN** + bouton **Contact** (style WhatsApp).
- Comportement : transparent sur le Hero, devient opaque `sand-50` + `shadow-sm` au scroll.

### 2. Hero
- **Sur-titre (overline) :** `VOYAGES SUR MESURE À MADAGASCAR`
- **Titre (display-xl, serif) :**
  > « Madagascar, comme un local vous la ferait vivre. »
- **Sous-titre (body-lg) :**
  > « Jack organise votre voyage de A à Z — transport, hébergements, rencontres et
  > merveilles cachées. Vous n'avez qu'à profiter. »
- **CTA primaire (🟢 WhatsApp) :** « Planifier mon voyage »
- **CTA secondaire (outline clair) :** « Découvrir les circuits »
- **Micro-réassurance** sous les boutons (body-sm) : « Réponse rapide · FR & EN · Sans engagement »
- Indicateur de scroll discret (chevron ↓) en bas du Hero.

### 3. Bandeau de réassurance
4 items (icône + libellé court) sur une bande `sand-100` :
- 📍 **Local & basé à Madagascar**
- ✦ **100 % sur mesure**
- 💬 **Français & Anglais**
- ⚡ **Réponse rapide sur WhatsApp**

### 4. Pourquoi Mada Jack's Safari (3–4 piliers)
Titre de section : « Pourquoi voyager avec Jack »
- **Carte pilier 1 — Un expert local, pas une plateforme**
  « Jack connaît chaque piste, chaque saison, chaque bonne adresse. Vos itinéraires
  sortent des sentiers battus. »
- **Carte pilier 2 — Tout est organisé pour vous**
  « Vols intérieurs, 4x4, chauffeur, hébergements, guides, activités : une seule
  personne gère l'ensemble. »
- **Carte pilier 3 — Un voyage à votre image**
  « Rythme, budget, envies : on construit votre voyage autour de vous, pas l'inverse. »
- **Carte pilier 4 — Sur place, jamais seul**
  « Un accompagnement et un contact direct, du premier message au retour à l'aéroport. »

### 5. Destinations phares
Titre : « Où vous emmène Madagascar »
Grille de 3–4 cartes destination (image + nom + accroche) :
- **Andasibe** — « Au plus près des lémuriens, dans la forêt primaire. »
- **Allée des Baobabs (Morondava)** — « Le coucher de soleil le plus iconique de l'île. »
- **Tsingy de Bemaraha** — « Une cathédrale de pierre classée à l'UNESCO. »
- **Nosy Be & les îles** — « Lagons turquoise et farniente en fin de voyage. »
- **CTA section :** « Voir toutes les destinations »

### 6. Circuits inspirants
Titre : « Des idées de voyage, 100 % personnalisables »
2–3 cartes circuit larges (image + titre + ⏱ durée + 📍 étapes + temps forts) :
- **Le Grand Sud par la RN7 — 12 jours** · Antananarivo → Antsirabe → Ranomafana →
  Isalo → Ifaty · « Forêts, geysers, canyons et lagon. »
- **Nature & Baobabs de l'Ouest — 9 jours** · Tsingy, Allée des Baobabs, Morondava.
- **Lémuriens & plages du Nord — 11 jours** · Ankarana, Nosy Be, Mer d'Émeraude.
- Chaque carte : **(Voir le circuit)** + **(🟢 Demander)**
- **CTA section :** « Voir tous les circuits »

### 7. Témoignages
Titre : « Ils ont voyagé avec Jack »
3 témoignages (citation + photo + nom + pays + circuit) — *exemples à remplacer par
de vrais avis* :
- ❝ « Le voyage de notre vie. Jack a tout anticipé, on s'est sentis en sécurité du
  début à la fin. » — **Sophie & Marc, France** · *Grand Sud RN7*
- ❝ « Authentic, flexible and so well organized. Jack feels like a friend who knows
  Madagascar by heart. » — **Lena, Germany** · *North & Islands*
- ❝ « Parfait avec nos deux enfants. Rythme adapté, hébergements top, zéro stress. »
  — **Famille Dubois, Belgique** · *Sur mesure*
- **CTA section :** « Lire tous les avis »

### 8. À propos de Jack (encart)
2 colonnes : portrait de Jack | texte court.
- Titre : « Bonjour, moi c'est Jack »
- Texte : « Né et basé à Madagascar, j'accompagne depuis [X] ans des voyageurs du
  monde entier. Mon métier : transformer votre rêve malgache en un voyage fluide,
  authentique et sans souci. »
- **CTA :** « Découvrir mon histoire »

### 9. CTA final (bandeau pleine largeur)
- Fond `brand-700` (vert forêt profond), texte clair.
- Titre : « Et si on commençait à préparer votre voyage ? »
- Texte : « Dites-moi simplement ce qui vous fait envie — je m'occupe du reste. »
- **CTA primaire (🟢 WhatsApp) :** « Démarrer la conversation »

### 10. Footer
- Mini-logo + baseline « Voyages sur mesure à Madagascar ».
- Colonnes : Navigation · Contact (WhatsApp + email + réseaux) · Langue + Mentions légales.
- Ligne de réassurance : « Tour-opérateur local · FR/EN · Réponse rapide ».

### 11. Bouton WhatsApp flottant
- Pastille `whatsapp`, icône + (desktop) libellé « Écrire à Jack ». Coin bas-droite.

---

## C. Recommandations d'images (Accueil)

| Section | Image | Reco |
|---------|-------|------|
| Hero | Paysage signature **avec présence humaine** (4x4 sur piste, baobabs, ou Jack guidant) | Desktop 16:9 sujet décalé à droite ; **scrim** dégradé sombre côté texte ; **version portrait 4:5 pour mobile** |
| Réassurance | Icônes (pas de photo) | Style linéaire cohérent, monochrome |
| Piliers | Icônes ou aucune image | Garder léger |
| Destinations | 1 photo forte par lieu, ratio **4:3 fixe** | Lumière naturelle, couleurs riches, pas de touriste de masse |
| Circuits | Photo « temps fort » du circuit, **16:9 fixe** | Doit évoquer l'itinéraire en un coup d'œil |
| Témoignages | Avatars **1:1** des voyageurs (avec accord) | Visages authentiques > photos stock |
| À propos | **Portrait de Jack 4:5**, regard caméra, lumière chaude | LA photo de confiance du site |
| CTA final | Fond couleur uni `brand-700` (ou photo très assombrie) | Le texte prime |

> Toutes images : WebP, ratios fixes (anti-CLS), @1x/@2x, lazy-load, placeholder `sand-100`.

---

## D. Animations (Accueil)

Sobres, au service du premium — jamais gadget. Respecter « réduire les animations ».
- **Hero :** léger **parallaxe** ou zoom très lent (Ken Burns ≤1.05) sur l'image/vidéo
  de fond ; apparition en fondu du titre puis des CTA (stagger 80–120 ms).
- **Header :** transition douce transparent → opaque au scroll (200–250 ms).
- **Apparition au scroll :** sections et cartes en **fade-up** léger (16–24 px,
  ~300 ms), déclenché à l'entrée dans le viewport, **une seule fois**.
- **Cartes (survol desktop) :** élévation `shadow-sm → md` + zoom image ≤1.03 (200 ms).
- **Boutons :** transition de couleur au survol (150 ms), micro-enfoncement à l'appui.
- **Témoignages :** carrousel auto-pausé au survol/focus ; transition glissée douce.
- **Compteurs (si stats) :** comptage progressif à l'apparition (optionnel).
- **Performance :** animations CSS/transform uniquement (légèreté), pas de JS lourd.

---

## E. Appels à l'action (Accueil)

| Emplacement | CTA | Type | Destination |
|-------------|-----|------|-------------|
| Hero | « Planifier mon voyage » | 🟢 Primaire WhatsApp | wa.me (message pré-rempli générique) |
| Hero | « Découvrir les circuits » | Secondaire outline | Section/Pages Circuits |
| Destinations | « Voir toutes les destinations » | Tertiaire/lien | Page Destinations |
| Circuits (carte) | « Voir le circuit » + « 🟢 Demander » | Marque + WhatsApp | Détail / wa.me (nom du circuit) |
| Circuits | « Voir tous les circuits » | Tertiaire/lien | Page Circuits |
| Témoignages | « Lire tous les avis » | Tertiaire/lien | Page Avis |
| À propos | « Découvrir mon histoire » | Secondaire | Page À propos |
| CTA final | « Démarrer la conversation » | 🟢 Primaire WhatsApp | wa.me |
| Flottant | icône / « Écrire à Jack » | 🟢 Permanent | wa.me |

---

## F. Composants Figma nécessaires (Accueil)

**Base :** Button (variants WhatsApp/Marque/Outline/Lien × états) · LanguageSwitcher ·
Icon set (WhatsApp, ⏱, 📍, langue, réseaux, chevron) · Badge réassurance · Avatar · Rating.
**Composés :** Header (Desktop/Mobile) · Footer · FloatingWhatsApp · Card/Destination ·
Card/Circuit · Card/Testimonial · Card/Pilier · Encart À propos · Section/Hero ·
Section/CTA · Bandeau réassurance · Carousel (témoignages).
**Templates :** `Accueil/Desktop 1440` · `Accueil/Mobile 375`.

---
---

# ÉCRAN 2 — PAGE DÉTAIL D'UN CIRCUIT

> **Page de conversion la plus importante du site.** Objectif : faire se projeter le
> voyageur dans un voyage concret puis déclencher une demande WhatsApp pré-remplie
> avec le nom du circuit.

**Circuit exemple utilisé :** *« Le Grand Sud par la RN7 — 12 jours »* (Antananarivo →
Antsirabe → Ranomafana → Isalo → Ifaty). Sert de gabarit pour tous les circuits.

## A. Structure finale (ordre des sections)

1. Header (sticky)
2. (Fil d'Ariane : Accueil / Circuits / Le Grand Sud par la RN7)
3. **Hero circuit** (titre + méta clés + CTA)
4. Barre de résumé « sticky » (durée · étapes · CTA Demander)
5. Galerie / aperçu visuel
6. Introduction (le voyage en quelques mots)
7. **Itinéraire jour par jour**
8. Carte de l'itinéraire
9. Temps forts du circuit
10. Ce qui est inclus / non inclus
11. Encart « 100 % personnalisable »
12. Témoignages liés à ce circuit
13. CTA de conversion (bandeau)
14. Circuits similaires
15. Footer
16. Bouton WhatsApp flottant

---

## B. Contenu détaillé par section

### 3. Hero circuit
- **Sur-titre :** `CIRCUIT · GRAND SUD`
- **Titre (display-lg, serif) :** « Le Grand Sud par la RN7 »
- **Accroche (body-lg) :** « 12 jours entre forêts pluviales, hautes terres, canyons
  de l'Isalo et lagon d'Ifaty. L'itinéraire mythique de Madagascar, à votre rythme. »
- **Méta clés (chips) :** ⏱ **12 jours** · 👥 **À partir de 2 voyageurs** ·
  🥾 **Niveau modéré** · 📅 **Avril → novembre** · ✦ **Personnalisable**
- **CTA primaire (🟢 WhatsApp) :** « Demander ce circuit »
- **CTA secondaire :** « Voir l'itinéraire » (scroll ancre)
- Image Hero pleine largeur (scrim pour lisibilité du titre).

### 4. Barre de résumé sticky (desktop)
Apparaît au scroll, collée sous le header :
`Le Grand Sud par la RN7 · 12 jours` …… **(🟢 Demander ce circuit)**
> Garantit que le CTA de conversion reste **toujours** visible pendant la lecture.

### 5. Galerie
- 4–6 visuels forts du circuit (paysages des étapes + faune + hébergement).
- Vignette principale + miniatures ; ouverture en lightbox au clic.

### 6. Introduction
Titre : « Le voyage en quelques mots »
> « On part de la capitale pour descendre plein sud le long de la légendaire Route
> Nationale 7. En chemin : les lémuriens de Ranomafana, les geysers d'Antsirabe, les
> paysages lunaires de l'Isalo, et la douceur du lagon d'Ifaty pour finir les pieds
> dans l'eau. Un concentré de Madagascar, organisé de bout en bout. »

### 7. Itinéraire jour par jour (cœur de page)
Liste verticale type **timeline**, chaque jour = bloc repliable (accordéon) :

- **Jour 1 — Arrivée à Antananarivo** · Accueil à l'aéroport, transfert, première nuit
  dans la capitale. *Nuit : Antananarivo.*
- **Jour 2 — Antananarivo → Antsirabe** · Route des hautes terres, rizières et
  villages. *Nuit : Antsirabe.*
- **Jour 3 — Antsirabe & artisanat** · Lac Tritriva, ateliers locaux. *Nuit : Antsirabe.*
- **Jour 4 — Antsirabe → Ranomafana** · Entrée en zone de forêt pluviale. *Nuit : Ranomafana.*
- **Jour 5 — Parc de Ranomafana** · Randonnée, lémuriens et caméléons. *Nuit : Ranomafana.*
- **Jour 6 — Ranomafana → Ambalavao → Isalo** · Vignobles, réserve d'Anja. *Nuit : Isalo.*
- **Jour 7 — Parc national de l'Isalo** · Canyons, piscines naturelles. *Nuit : Isalo.*
- **Jour 8 — Isalo → Ifaty** · Descente vers la côte, forêt de baobabs. *Nuit : Ifaty.*
- **Jours 9–10 — Ifaty, lagon & farniente** · Snorkeling, repos, pêcheurs Vezo. *Nuit : Ifaty.*
- **Jour 11 — Ifaty → Tuléar → vol retour** · Transfert et envol vers Tana.
- **Jour 12 — Départ** · Transfert aéroport international.

> Chaque jour : titre + 1–2 phrases + mention transport/nuit + (option) picto activité.
> Replié par défaut sur mobile pour ne pas noyer la page ; déplié au clic.

### 8. Carte de l'itinéraire
- Carte simplifiée de Madagascar avec le tracé RN7 et les étapes numérotées.
- *Could v1* : statique (image) suffit ; interactive en itération.

### 9. Temps forts
Titre : « Les moments que vous n'oublierez pas » — liste de 4–6 items à puces accent :
- Observer les lémuriens dans la forêt primaire de Ranomafana.
- Randonner dans les canyons spectaculaires de l'Isalo.
- Le coucher de soleil sur le lagon d'Ifaty.
- La traversée des hautes terres et de ses rizières en terrasses.

### 10. Ce qui est inclus / non inclus
Deux colonnes claires :
- **Inclus :** transport privé 4x4 + chauffeur, hébergements sélectionnés, transferts
  aéroport, organisation complète, assistance de Jack, droits d'entrée des parcs (à préciser).
- **Non inclus :** vols internationaux, assurance voyage, repas non mentionnés,
  pourboires, dépenses personnelles.
> Mention : « Détail complet ajustable selon votre formule — parlons-en. »

### 11. Encart « 100 % personnalisable »
- Fond `sand-100`, icône ✦.
- « Cet itinéraire est une base. On l'adapte à vos dates, votre budget, votre rythme
  et vos envies — plus court, plus long, plus nature ou plus farniente. »
- **CTA (🟢) :** « Personnaliser ce circuit »

### 12. Témoignages liés
1–2 avis de voyageurs ayant fait ce circuit (citation + nom + pays).

### 13. CTA de conversion (bandeau pleine largeur)
- Fond `brand-700`.
- Titre : « Ce circuit vous fait envie ? »
- Texte : « Écrivez à Jack — réponse rapide, sans engagement, en français ou en anglais. »
- **CTA primaire (🟢 WhatsApp) :** « Demander ce circuit »
  *(message pré-rempli : « Bonjour Jack, je suis intéressé(e) par le circuit “Le
  Grand Sud par la RN7 — 12 jours”. »)*

### 14. Circuits similaires
3 cartes circuit (réutilise Card/Circuit) → maintenir l'exploration.

---

## C. Recommandations d'images (Circuit détail)

| Section | Image | Reco |
|---------|-------|------|
| Hero | Paysage signature du circuit (Isalo ou RN7) | 16:9 desktop / portrait mobile, scrim titre |
| Galerie | 4–6 photos couvrant **les étapes variées** (forêt, canyon, lagon, faune) | Ratios homogènes, lumière naturelle |
| Itinéraire | (option) petite vignette par jour | 1:1 ou 4:3, facultatif, ne pas alourdir |
| Carte | Tracé RN7 sur fond carte sobre | Illustration claire, lisible mobile |
| Temps forts | Icônes ou 1 photo d'appui | Léger |
| Témoignages | Avatars 1:1 | Voyageurs réels |
| CTA final | Fond uni `brand-700` ou photo très assombrie | Texte prioritaire |

> Cohérence : la galerie doit raconter la **progression** du voyage (montagnes → côte).

---

## D. Animations (Circuit détail)

- **Hero :** fondu/zoom lent ; chips de méta en stagger léger.
- **Barre sticky :** glisse en place au franchissement du Hero (200 ms) ; reste accessible.
- **Timeline itinéraire :** chaque bloc-jour en **fade-up** à l'apparition ; accordéon
  ouverture/fermeture douce (hauteur animée, 200–250 ms) avec rotation du chevron.
- **Galerie :** ouverture lightbox en fondu + échelle ; navigation glissée.
- **Temps forts / cartes similaires :** fade-up au scroll.
- **CTA bandeau :** léger effet d'attention possible (apparition) — sans clignotement.
- Respecter « réduire les animations » ; tout en transform/opacity pour la perf.

---

## E. Appels à l'action (Circuit détail)

| Emplacement | CTA | Type | Comportement |
|-------------|-----|------|--------------|
| Hero | « Demander ce circuit » | 🟢 Primaire WhatsApp | wa.me **pré-rempli avec le nom du circuit** |
| Hero | « Voir l'itinéraire » | Secondaire | Scroll vers section itinéraire |
| Barre sticky | « Demander ce circuit » | 🟢 WhatsApp | wa.me pré-rempli (CTA persistant) |
| Encart perso | « Personnaliser ce circuit » | 🟢 WhatsApp | wa.me pré-rempli (variante « personnaliser ») |
| Bandeau final | « Demander ce circuit » | 🟢 WhatsApp | wa.me pré-rempli |
| Circuits similaires | « Voir le circuit » | Marque/lien | Autres détails |
| Flottant | icône / « Écrire à Jack » | 🟢 Permanent | wa.me |

> **Règle clé :** tous les CTA WhatsApp de cette page pré-remplissent le message avec
> le **nom exact du circuit** → Jack identifie immédiatement la demande.

---

## F. Composants Figma nécessaires (Circuit détail)

**Réutilisés :** Header · Footer · FloatingWhatsApp · Button (variants) ·
Card/Circuit · Card/Testimonial · Badge/Chip · Icon set · Section/Hero · Section/CTA.
**Nouveaux / spécifiques :**
- **Breadcrumb** (fil d'Ariane).
- **StickySummaryBar** (barre de résumé + CTA).
- **MetaChip** (durée, niveau, saison, voyageurs).
- **Gallery + Lightbox**.
- **ItineraryDay** (bloc accordéon : jour, titre, texte, transport/nuit, chevron) +
  **Timeline** (conteneur).
- **ItineraryMap** (carte + tracé).
- **HighlightsList** (puces accent).
- **InclusionList** (Inclus / Non inclus, 2 colonnes, icônes ✓ / —).
- **CustomizeCallout** (encart personnalisable).
**Templates :** `Circuit-Détail/Desktop 1440` · `Circuit-Détail/Mobile 375`.

---

## Synthèse & prochaine étape

- L'**Accueil** vend la confiance et oriente vers les circuits / WhatsApp.
- Le **Circuit détail** est le **moteur de conversion** : itinéraire concret + CTA
  WhatsApp pré-rempli omniprésent (Hero, barre sticky, encart, bandeau).
- **À valider avant Figma :** la sélection des vraies photos, les vrais témoignages,
  le nom/contenu du circuit phare, et l'ancienneté/expérience de Jack ([X] ans).

> Étape suivante suggérée : monter ces 2 templates en Figma (Desktop + Mobile),
> vérifier les contrastes réels (texte sur Hero, texte sur vert WhatsApp), puis
> décliner les 4 autres pages.
