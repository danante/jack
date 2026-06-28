# Source de contenu du site public (Lot 10)

> Dernière mise à jour : 2026-06-27
> Le site vitrine lit le **contenu publié** depuis Supabase quand le backend est
> configuré, sinon il retombe sur les fichiers locaux `/data`.

---

## 1. Principe

```
Rendu initial  →  /data (local)            ← toujours, aucun flash
        │
        ├─ Supabase NON configuré  →  on reste sur /data
        │
        └─ Supabase configuré      →  import dynamique de la couche content
                                       → contenu publié (published = true)
                                       → remplace /data
                                       (erreur ⇒ on garde /data)
```

- **Fallback-first** : la première peinture utilise `/data`, donc **pas d'écran de
  chargement** ni de flash. Si le CMS répond, le contenu est remplacé en douceur.
- **Résilient** : toute erreur (réseau, RLS, config) laisse le site sur `/data`.

---

## 2. Pièces

| Élément | Fichier | Rôle |
|---------|---------|------|
| Couche content publique | [`src/lib/content.ts`](../app/src/lib/content.ts) | Lit Supabase, mappe vers les types du site |
| Provider + hook | [`src/context/ContentContext.tsx`](../app/src/context/ContentContext.tsx) | État global du contenu (`useContent`) |
| Branchement | [`Layout.tsx`](../app/src/components/layout/Layout.tsx) | `ContentProvider` enveloppe **uniquement** le site public |

### Données récupérées (publiées, triées par `sort_order`)
- **destinations** → `FeaturedDestinations` (Home)
- **tours** → `SignatureJourneys` (Home, 3) + page **Tours** (toutes)
- **reviews** → `Testimonials` (Home, 3) + page **Avis** (toutes)
- **settings** → récupérés et exposés via `useContent().settings` (clé→valeur)
- **media** → non consommé directement (les images des destinations/circuits passent
  par leur `cover_image` / Cloudinary)

> Les **régions** (page Destinations) et la **copie des sections** (overlines, titres,
> textes de la Home) restent dans `/data` : ce ne sont pas des entités du CMS.

### Mapping
- Champs jsonb `{fr,en}` → `Localized`.
- `cover_image` (public_id Cloudinary) → URL via `cloudinaryUrl()` ; si Cloudinary
  n'est pas configuré, l'image vaut `undefined` → **bloc visuel de repli** local.
- `price_from` → `priceFrom`, `duration_days` → `durationDays`, etc.

---

## 3. Garanties de performance & cloisonnement

- **Aucun code admin** n'est importé côté public (l'admin reste dans son chunk lazy
  `AdminArea`, chargé seulement sur `/admin`).
- **Supabase hors du bundle public initial** : la détection se fait sur
  `import.meta.env.VITE_SUPABASE_*` **sans importer le client**. La couche content
  (et donc `@supabase/supabase-js`) n'est chargée que par **import dynamique**,
  uniquement si le backend est configuré.
- Résultat des chunks :
  - `index` (public) : ~18 Ko gzip — contient le fallback `/data`.
  - `supabase` (~55 Ko gzip) : chargé **à la demande** (content configuré ou `/admin`).
  - `content` (~1 Ko) : import dynamique.

> Si Supabase n'est pas configuré, **ni `content` ni `supabase`** ne sont téléchargés
> par le visiteur.

---

## 4. Pré-requis pour activer le CMS sur le site public

1. Renseigner `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (et Cloudinary pour les
   images) dans l'environnement.
2. Appliquer la migration `0001_init.sql` (RLS incluse : lecture publique du contenu
   `published = true`).
3. Créer du contenu **publié** dans l'admin (`/admin`).
4. Déployer. Le site bascule automatiquement sur le contenu CMS publié.

---

## 5. Limites connues / suite

- Les **settings** sont récupérés mais pas encore appliqués partout (les CTA WhatsApp
  et la copie Hero utilisent encore `/data` / `siteConfig` ; le shape des réglages
  diffère de la structure `AccentTitle`). Branchement fin à prévoir si besoin.
- Pas de cache persistant : le contenu est rechargé à chaque visite (léger, requête
  unique groupée). Un cache (SWR / revalidation) pourra être ajouté plus tard.
