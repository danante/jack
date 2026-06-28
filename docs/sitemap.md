# Sitemap — Mada Jack's Safari

> Document de cadrage produit · Phase : Product Discovery
> Dernière mise à jour : 2026-06-26

Arborescence du site v1. Chaque page sert la [vision](./vision.md) : inspirer,
rassurer, convertir vers WhatsApp. Le site est **bilingue FR / EN** (toutes les
pages existent dans les deux langues).

---

## 1. Vue d'ensemble

```
Accueil (/)
├── Destinations (/destinations)
│   └── Destination détail (/destinations/:slug)
├── Circuits / Voyages (/circuits)
│   └── Circuit détail (/circuits/:slug)
├── À propos / Jack (/a-propos)
├── Témoignages (/temoignages)        ← peut être une page ou une section transverse
├── Contact (/contact)
└── Mentions légales (/mentions-legales)

Éléments globaux (présents sur toutes les pages) :
- En-tête : logo, navigation, sélecteur de langue FR/EN
- Bouton WhatsApp flottant (CTA permanent)
- Pied de page : contact, réseaux sociaux, langues, liens utiles
```

> ℹ️ Le site peut être un **one-page enrichi** (sections ancrées) ou un
> **multi-pages** classique. La décision sera prise en phase de conception
> (voir [backlog](./backlog.md)). L'arborescence ci-dessous reste valable
> conceptuellement dans les deux cas.

---

## 2. Détail des pages

### 🏠 Accueil (`/`)
**Objectif :** capter, inspirer, instaurer la confiance, orienter vers le contact.

Sections clés :
1. **Hero** — visuel fort (photo/vidéo), accroche, proposition de valeur, CTA WhatsApp.
2. **Pourquoi Mada Jack's Safari** — expertise locale, sur-mesure, bilingue, accompagnement.
3. **Destinations phares** — aperçu visuel → renvoi vers Destinations.
4. **Circuits inspirants** — 2–3 exemples → renvoi vers Circuits.
5. **Témoignages** — preuves sociales sélectionnées.
6. **À propos de Jack** — encart court → renvoi vers la page À propos.
7. **Appel à l'action final** — « Planifions votre voyage » + WhatsApp.

---

### 🗺️ Destinations (`/destinations`)
**Objectif :** faire rêver et structurer la découverte géographique.

- Liste / grille des régions et lieux phares (Nord, Sud, baobabs, parcs, plages…).
- Chaque carte → page de détail.

#### Destination détail (`/destinations/:slug`)
- Visuels, description, temps forts, meilleure saison, activités possibles.
- CTA : « Inclure cette destination dans mon voyage » (WhatsApp pré-rempli).

---

### 🧭 Circuits / Voyages (`/circuits`)
**Objectif :** donner des exemples concrets et adaptables de voyages.

- Liste des itinéraires types (ex. « Nord nature & plages — 12 jours »).
- Filtres possibles (durée, thème) — *Could*, pas indispensable en v1.

#### Circuit détail (`/circuits/:slug`)
- Itinéraire jour par jour (ou par étapes), durée, temps forts, carte.
- Mention « 100 % personnalisable ».
- CTA fort : « Demander ce circuit » (WhatsApp pré-rempli avec le nom du circuit).

---

### 👤 À propos / Jack (`/a-propos`)
**Objectif :** humaniser et crédibiliser.

- Photo de Jack, son histoire, son expertise, ses langues, sa philosophie du voyage.
- Engagement (authenticité, tourisme local/responsable).
- CTA WhatsApp : « Discutons de votre projet ».

---

### 💬 Témoignages (`/temoignages`)
**Objectif :** rassurer par la preuve sociale.

- Avis de voyageurs (texte, nom, pays, photo, note si pertinent).
- Liens vers avis externes (TripAdvisor / Google) si disponibles.
- Peut aussi être une **section transverse** réutilisée sur l'accueil et les circuits.

---

### 📞 Contact (`/contact`)
**Objectif :** convertir, sans friction.

- **WhatsApp en priorité** (bouton + numéro + message pré-rempli).
- Alternatives : email, réseaux sociaux.
- **Formulaire de secours** (*Should*) pour ceux qui ne veulent pas WhatsApp.
- Rappel des langues parlées et des délais de réponse.

---

### ⚖️ Mentions légales (`/mentions-legales`)
**Objectif :** transparence et conformité (renforce la confiance).

- Informations légales, coordonnées, crédits photos, politique de confidentialité.

---

## 3. Navigation principale (header)

| Ordre | Libellé FR | Libellé EN |
|-------|------------|------------|
| 1 | Accueil | Home |
| 2 | Destinations | Destinations |
| 3 | Circuits | Tours |
| 4 | À propos | About |
| 5 | Témoignages | Reviews |
| 6 | Contact *(bouton mis en avant)* | Contact |
| — | 🌐 FR / EN | 🌐 FR / EN |

> Le **bouton WhatsApp flottant** est présent sur **toutes** les pages,
> indépendamment du menu.

---

## 4. Priorités de construction

| Niveau | Pages |
|--------|-------|
| 🔴 Indispensables v1 | Accueil, Destinations (+ détail), Circuits (+ détail), À propos, Contact |
| 🟠 Importantes | Témoignages (page ou section), Mentions légales, Formulaire de secours |
| 🟡 Optionnelles | Carte interactive, filtres de circuits, page Activités dédiée |
| ⚪ Plus tard | Blog / récits, espace client |

Détails de séquencement dans le [backlog](./backlog.md).
