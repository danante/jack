# Flux de contact & WhatsApp (Lot 8)

> Dernière mise à jour : 2026-06-27
> Objectif : une prise de contact centralisée, traçable et cohérente, avec WhatsApp
> en canal prioritaire. Pas de backend (ni Supabase), pas de Google Analytics.

---

## 1. Vue d'ensemble

Tout passe par **trois modules `lib/` centralisés** :

| Module | Rôle |
|--------|------|
| [`lib/contact.ts`](../app/src/lib/contact.ts) | Coordonnées (`contact`), `buildWhatsAppUrl`, `mailtoUrl`, `telUrl` |
| [`lib/whatsappMessages.ts`](../app/src/lib/whatsappMessages.ts) | Les 4 modèles de messages pré-remplis (FR/EN) |
| [`lib/analytics.ts`](../app/src/lib/analytics.ts) | `trackWhatsAppClick`, `trackEvent` (sans GA) |

Les valeurs brutes (numéro, email, tél, lieu) restent dans
[`data/siteConfig.ts`](../app/src/data/siteConfig.ts) — **placeholders à remplacer**.
`lib/contact.ts` en est le point d'accès unique côté composants.

---

## 2. Coordonnées centralisées — `lib/contact.ts`

```
contact = { whatsappNumber, whatsappDisplay, phone, email, location, coords }
buildWhatsAppUrl(message?)   // https://wa.me/<num>?text=<message encodé>
mailtoUrl(subject?, body?)   // mailto:<email>?subject=...&body=...
telUrl()                      // tel:<+chiffres>
```

- Un seul endroit à modifier si les coordonnées changent.
- `mailtoUrl` / `telUrl` génèrent des liens propres (téléphone nettoyé).

---

## 3. Modèles de messages WhatsApp — `lib/whatsappMessages.ts`

Quatre modèles, **bilingues FR/EN**, sélectionnés selon le contexte :

| Modèle | Fonction | Utilisé par |
|--------|----------|-------------|
| **Demande générale** | `general(lang)` | Hero, header, footer, bouton flottant, MeetJack, CTA final, ContactActions |
| **Demande de circuit** | `tour(lang, titre)` | `TourCard`, `TourRow` (nom du circuit injecté) |
| **Demande de devis** | `quote(lang, details?)` | Formulaire de contact (version détaillée) |
| **Voyage sur mesure** | `custom(lang)` | Carte « Un voyage rien que pour vous » (page Tours) |

> Le formulaire de contact appelle `quote(lang, { name, email, travellers, dates, message })`
> qui compose un message multi-lignes prêt à envoyer.

---

## 4. Tracking des clics — `lib/analytics.ts`

Sans dépendance externe (pas de Google Analytics pour l'instant) :

- `trackEvent(name, params)` :
  - pousse dans **`window.dataLayer`** (prêt pour GA4 / GTM plus tard) ;
  - émet un **`CustomEvent(name)`** (n'importe quel script peut écouter) ;
  - `console.debug` en développement.
- `trackWhatsAppClick(source, template?)` → événement `whatsapp_click`.

### Sources instrumentées
`hero` · `header` · `header_mobile` · `footer` · `footer_cta` · `floating` ·
`meet_jack` · `home_final_cta` / `cta_banner` · `tour_card` · `tour_row` ·
`tours_custom` · `contact_quick` · `contact_direct` · `contact_form`.

Événements complémentaires : `email_click`, `phone_click` (avec `source`).

> Brancher GA4/GTM plus tard = écouter `dataLayer` ou les `CustomEvent` ; aucun
> composant à modifier.

---

## 5. Composant réutilisable — `ContactActions`

[`components/ContactActions.tsx`](../app/src/components/ContactActions.tsx) :
trio **WhatsApp (priorité) · Email · Téléphone**, avec tracking intégré.

```
<ContactActions source="contact_quick" />              // message général par défaut
<ContactActions source="..." message={...} layout="stack" />
```

- `source` (obligatoire) : libellé de tracking.
- `message` (optionnel) : message WhatsApp pré-rempli ; défaut = `general`.
- `layout` : `row` (défaut) ou `stack`.

Utilisé en tête de la page Contact ; réutilisable ailleurs (ex. futures pages détail).

---

## 6. Page Contact

- **Actions rapides** (`ContactActions`) en haut.
- **Lignes directes** : WhatsApp, email (`mailto:`), téléphone (`tel:`), localisation —
  tous cliquables et tracés.
- **Encart « Quand partir »**.
- **Formulaire** → compose un message `quote` et l'ouvre dans WhatsApp
  (`window.open`, nouvel onglet). **Aucun envoi serveur** (pas de backend).

---

## 7. Accessibilité (mobile inclus)

- Boutons/liens avec **texte visible** ; icônes en `aria-hidden`.
- Cibles tactiles ≥ 44px (boutons `h-11`/`h-9` + padding).
- Formulaire : `label` liés (`htmlFor`), `aria-required`, `autocomplete`
  (name/email), texte 16px (pas de zoom auto iOS).
- Liens externes WhatsApp : `target="_blank"` + `rel="noopener noreferrer"`.
- Bouton flottant WhatsApp : `aria-label` explicite.

---

## 8. À finaliser avant le lancement

- [ ] Renseigner le **vrai numéro WhatsApp**, **email**, **téléphone** dans `data/siteConfig.ts`.
- [ ] Brancher **GA4 / GTM** (écoute de `dataLayer` / `CustomEvent`) si souhaité.
- [ ] Vérifier le rendu des messages pré-remplis sur un vrai compte WhatsApp Business.
