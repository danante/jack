# Schéma de base de données & Backend (Lot 9.1)

> Dernière mise à jour : 2026-06-27
> Périmètre : **fondations backend uniquement** (Supabase + Cloudinary).
> Pas de dashboard à ce stade — ce sera le Lot 9.2+.

---

## 1. Stack & rôle

| Brique | Rôle |
|--------|------|
| **Supabase** (Postgres + Auth + RLS) | Contenu structuré (destinations, circuits, avis…) + authentification admin |
| **Cloudinary** | Stockage & livraison optimisée des images/vidéos (delivery côté client, uploads signés côté serveur plus tard) |

Le **site vitrine reste statique** (Cloudflare Pages) et continue de fonctionner sur
les données locales `/data`. Le branchement progressif sur Supabase viendra dans les
lots suivants (dashboard, puis lecture du contenu publié).

---

## 2. Clients & configuration

| Élément | Fichier |
|---------|---------|
| Client Supabase typé (`supabase`, `isSupabaseConfigured`) | [`src/lib/supabase.ts`](../app/src/lib/supabase.ts) |
| Client Cloudinary (`cld`, `cloudinaryUrl`) | [`src/lib/cloudinary.ts`](../app/src/lib/cloudinary.ts) |
| Types générés | [`src/types/database.ts`](../app/src/types/database.ts) |
| Migration SQL | [`app/supabase/migrations/0001_init.sql`](../app/supabase/migrations/0001_init.sql) |

### Variables d'environnement ([`.env.example`](../app/.env.example))
- **Client (exposé, préfixe `VITE_`)** : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
  `VITE_CLOUDINARY_CLOUD_NAME`.
- **Serveur uniquement (jamais `VITE_`)** : `SUPABASE_SERVICE_ROLE_KEY`,
  `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — pour les uploads signés via une
  future Edge Function. **Ne jamais exposer au client.**

> Les clients sont **résilients** : si l'environnement n'est pas configuré,
> `supabase`/`cld` valent `null` (le site continue de fonctionner sur `/data`).

---

## 3. Tables

Conventions communes : `created_at` / `updated_at` (trigger automatique),
`published` (visibilité publique) et `sort_order` (ordre d'affichage) lorsque pertinent.
Les champs **traduits** sont stockés en **jsonb** `{ "fr": "...", "en": "..." }`.

### `users` — profils admin (liés à `auth.users`)
| Colonne | Type | Notes |
|---------|------|-------|
| id | uuid PK | → `auth.users(id)` on delete cascade |
| email | text unique | |
| full_name | text | |
| role | text | `admin` \| `editor` (défaut `admin`) |
| created_at / updated_at | timestamptz | |

### `destinations`
| Colonne | Type | Notes |
|---------|------|-------|
| id | uuid PK | |
| slug | text unique | |
| name / region / summary | jsonb | traduits {fr,en} |
| cover_image | text | Cloudinary `public_id` |
| photos | integer | nb de photos |
| featured | boolean | mise en avant (mosaïque) |
| sort_order | integer | |
| published | boolean | |
| created_at / updated_at | timestamptz | |

### `tours`
| Colonne | Type | Notes |
|---------|------|-------|
| id | uuid PK | |
| slug | text unique | |
| title / summary / travellers | jsonb | traduits |
| highlights | jsonb | tableau de {fr,en} |
| duration_days | integer | |
| price_from | numeric(10,2) | prix indicatif |
| cover_image | text | Cloudinary `public_id` |
| sort_order / published | | |
| created_at / updated_at | timestamptz | |

### `reviews`
| Colonne | Type | Notes |
|---------|------|-------|
| id | uuid PK | |
| author | text | |
| location | text | ville, pays |
| quote / meta | jsonb | traduits |
| rating | smallint | 1–5 (check) |
| tour_id | uuid | → `tours(id)` on delete set null |
| sort_order / published | | |
| created_at / updated_at | timestamptz | |

### `media` — références Cloudinary
| Colonne | Type | Notes |
|---------|------|-------|
| id | uuid PK | |
| public_id | text | Cloudinary |
| url | text | URL de secours optionnelle |
| type | text | `image` \| `video` |
| alt | jsonb | texte alternatif traduit |
| folder | text | dossier logique |
| width / height | integer | dimensions (anti-CLS) |
| sort_order | integer | |
| published | boolean | défaut `true` |
| created_at / updated_at | timestamptz | |

### `settings` — clé/valeur
| Colonne | Type | Notes |
|---------|------|-------|
| key | text PK | ex. `contact`, `social` |
| value | jsonb | |
| created_at / updated_at | timestamptz | |

---

## 4. Sécurité (RLS)

La **RLS est activée sur toutes les tables**. La fonction
`public.is_admin()` (SECURITY DEFINER) vérifie que `auth.uid()` correspond à un
`users.role = 'admin'`.

| Table | Admin | Public (anon) |
|-------|:-----:|:-------------:|
| users | tout (CRUD) | ❌ aucun accès |
| settings | tout (CRUD) | ❌ aucun accès |
| destinations | tout (CRUD) | ✅ `select` si `published = true` |
| tours | tout (CRUD) | ✅ `select` si `published = true` |
| reviews | tout (CRUD) | ✅ `select` si `published = true` |
| media | tout (CRUD) | ✅ `select` si `published = true` |

**Décision** : l'**écriture** est strictement réservée à l'admin (`is_admin()`).
Une **lecture publique limitée au contenu publié** est ajoutée sur les 4 tables de
contenu — c'est tout l'intérêt du flag `published` et cela permettra au site vitrine
de consommer Supabase plus tard. `users` et `settings` restent **admin-only**.

> Les policies permissives se cumulent en OR : un admin lit tout ; un visiteur ne
> voit que les lignes `published = true` des tables de contenu.

---

## 5. Bootstrapping & opérations

### Provisionner le projet
```bash
# à la racine de app/
supabase init                 # crée supabase/config.toml
supabase link --project-ref <ref>
supabase db push              # applique migrations/0001_init.sql   (npm run db:push)
```

### Créer le premier admin (manuel)
1. Créer l'utilisateur via **Supabase Auth** (dashboard ou invitation email).
2. Récupérer son UUID, puis :
```sql
insert into public.users (id, email, role)
values ('<auth-user-uuid>', 'jack@madajacks-safari.mg', 'admin');
```

### Régénérer les types TypeScript
```bash
npm run db:types     # supabase gen types typescript --linked > src/types/database.ts
```
> En attendant le provisioning, `src/types/database.ts` est maintenu **à la main**
> et reflète exactement la migration `0001_init.sql`.

---

## 6. À suivre (prochains lots)

- **9.2** : authentification admin + dashboard (CRUD destinations/tours/reviews/media/settings).
- **Uploads Cloudinary signés** via Edge Function (secret côté serveur).
- Branchement progressif du **site vitrine** sur le contenu publié (remplacement de `/data`).
