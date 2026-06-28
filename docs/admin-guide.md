# Guide d'administration — Mada Jack's Safari (CMS)

> Lot 9.3 · Dernière mise à jour : 2026-06-27
> Public : Jack & l'équipe. Permet de gérer le contenu **sans toucher au code**.

---

## 1. Accès

- URL : `https://<domaine>/admin`
- Connexion par **email + mot de passe** (compte créé dans Supabase Auth, cf.
  [database-schema.md](./database-schema.md) pour l'amorçage du premier admin).
- **Session persistante** : on reste connecté entre les visites. Bouton
  « Se déconnecter » dans la barre latérale.
- L'espace admin est **non indexé** par les moteurs de recherche.

> Si l'écran affiche « Backend non configuré », c'est que les variables
> `VITE_SUPABASE_*` ne sont pas renseignées dans l'environnement.

---

## 2. Navigation

Barre latérale :
- **Tableau de bord** — vue d'ensemble.
- **Destinations** · **Circuits** · **Avis** · **Médias** · **Paramètres**.
- « Voir le site » ouvre le site public.

---

## 3. Gérer le contenu

Chaque section (Destinations, Circuits, Avis) fonctionne pareil :

| Action | Comment |
|--------|---------|
| **Créer** | Bouton « Nouveau / Nouvelle » en haut à droite → formulaire. |
| **Modifier** | Icône crayon sur une ligne. |
| **Publier / Dépublier** | Icône œil. Seul le contenu **publié** est visible sur le site public. |
| **Supprimer** | Icône corbeille → **confirmation** obligatoire (action irréversible). |

- Les champs **bilingues** ont deux cases : **FR** et **EN** (les deux sont
  recommandés ; certains sont obligatoires).
- Le **slug** est l'identifiant dans l'URL : minuscules et tirets uniquement
  (ex. `avenue-baobabs`). Validé automatiquement.
- **Ordre d'affichage** (`sort_order`) : plus petit = affiché en premier.
- Un **toast** confirme chaque action ; en cas d'erreur, un toast rouge l'explique.

### Destinations
Nom*, région, résumé (bilingues), image (public_id Cloudinary), nb de photos,
« mise en avant » (mosaïque de la Home), ordre, publication.

### Circuits
Titre*, résumé, voyageurs (bilingues), **temps forts** (liste : Ajouter / retirer
des lignes FR/EN), durée (jours), prix indicatif (€), image, ordre, publication.

### Avis
Auteur*, lieu, citation* (bilingue), contexte (bilingue), **note** (1–5),
**circuit lié** (optionnel), ordre, publication.

---

## 4. Médias (Cloudinary)

- **Importer** : bouton « Importer » → sélection d'un ou plusieurs fichiers
  (**images** et **vidéos**). L'upload se fait directement vers Cloudinary
  (preset non signé) ; un état de chargement s'affiche.
- Chaque média importé apparaît dans la grille (vignette + `public_id`).
- **Supprimer** : icône corbeille → confirmation. ⚠️ Cela retire la **référence**
  de la bibliothèque ; le fichier reste stocké sur Cloudinary (sa suppression
  définitive nécessitera une opération serveur, prévue plus tard).
- Pour utiliser un média dans une destination/un circuit, copier son `public_id`
  dans le champ « Image » correspondant.

---

## 5. Paramètres

- **Contact** : numéro WhatsApp (format `wa.me`, sans + ni espaces), WhatsApp
  affiché, email, téléphone.
- **Réseaux sociaux** : Facebook, Instagram, Google Business.
- **Textes de la Home (Hero)** : sur-titre, titre, sous-titre (bilingues).
- Bouton **« Enregistrer »** en bas (état de chargement + toast de confirmation).

---

## 6. Sécurité & coulisses (rappel technique)

- Toutes les écritures sont protégées par **RLS admin-only** (Supabase).
- L'espace admin est un **chunk isolé** : Supabase n'est chargé que sur `/admin`,
  jamais sur le site public (performance préservée).
- Validations côté formulaire (champs requis, format de slug, note 1–5) +
  confirmations de suppression + toasts + états de chargement.

---

## 7. À venir

- Branchement du **site vitrine** sur le contenu publié (remplacement progressif
  de `/data`).
- **Suppression Cloudinary** réelle (Edge Function signée).
- Édition de l'`alt` des médias et tri par glisser-déposer.
