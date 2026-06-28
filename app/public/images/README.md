# Médias — `/public/images`

Stratégie médias **temporaire** : des placeholders SVG bien nommés occupent les
emplacements définitifs. Aucun service externe (Cloudinary) n'est connecté.

## Convention de nommage

```
images/
├── hero/        hero-baobabs.svg          (paysage large, ~1600×1000)
├── team/        jack-portrait.svg         (portrait, ~800×1000)
├── fleet/       land-cruiser.svg          (4x4, ~1200×800)
├── destinations/<slug>.svg                (~1200×800) — slug = data/destinations.ts
├── tours/       <slug>.svg                (~1200×800) — slug = data/tours.ts
└── regions/     <slug>.svg                (~1200×800) — slug = data/regions.ts
```

## Remplacer un placeholder par une vraie photo

1. Exporter la photo optimisée en **WebP** (`avenue-baobabs.webp`), idéalement
   en `@1x` et `@2x`, au ratio indiqué.
2. La déposer dans le bon dossier avec le **même slug**.
3. Mettre à jour le chemin :
   - héros / portrait / 4x4 → `src/lib/media.ts`
   - destinations / tours / régions → champ `image` dans `src/data/*.ts`

## Recommandations (cf. design/ui/figma-specs.md)

- Format **WebP** (fallback JPEG), lazy-load déjà géré par les composants.
- Poids cibles : héros ≤ ~300 Ko, cartes ≤ ~120 Ko.
- Photos **réelles** uniquement (Jack, voyageurs, paysages) — pas de banque générique.
