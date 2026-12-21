# Ambientazioni 0.8 — nuove risorse locali

Risorse fotografiche e modello cesto dalla libreria Poly Haven. Licenza **CC0 1.0**, verificata il 20 dicembre 2026: https://polyhaven.com/it/license ; https://creativecommons.org/publicdomain/zero/1.0/
CC0 permette riuso, adattamento, inclusione e distribuzione (anche commerciale); nessuna dipendenza dal servizio dopo il download. I contributi originali preesistenti di Meshy hanno licenze distinte.

| File / risorsa | Provenienza ufficiale | Adattamento |
|---|---|---|
| plaster_stone_wall_01 (colore e normale) | https://polyhaven.com/a/plaster_stone_wall_01 | 1K JPEG colore, normale 512 |
| white_sandstone_bricks | https://polyhaven.com/a/white_sandstone_bricks | idem |
| rock_wall_06 | https://polyhaven.com/a/rock_wall_06 | idem |
| dry_ground_rocks | https://polyhaven.com/a/dry_ground_rocks | idem |
| leafy_grass | https://polyhaven.com/a/leafy_grass | idem |
| grass_path_3 | https://polyhaven.com/a/grass_path_3 | idem; solo colore usato nel rendering |
| wood_planks | https://polyhaven.com/a/wood_planks | idem |
| Kloppenheim 03 (Pure Sky) | https://polyhaven.com/a/kloppenheim_03_puresky | HDR equirettangolare 1K |
| Kloppenheim 06 (Pure Sky) | https://polyhaven.com/a/kloppenheim_06_puresky | HDR equirettangolare 1K |
| wicker_basket_01 — Kuutti Siitonen | https://polyhaven.com/a/wicker_basket_01 | export GLB, riduzione poligoni al 26%, texture 512, origine ai piedi |

Le texture sono in public/textures/betlemme, i cieli in public/skies e il cesto in public/models/betlemme-v08/cesto.glb. Nei sorgenti sono presenti anche le mappe normali per adattamenti futuri. I file sono stati scaricati dal CDN ufficiale Poly Haven. Nessun API, collegamento CDN o account richiesto durante il gioco.

Nuovi modelli **originali del progetto**: house-a, house-b (2 LOD ciascuno), mercato. Script Blender incluso in tools/blender/betlemme_v08.py. Sono ricostruzioni artistiche di villaggio rurale ispirato all'età del ferro, non copie di un film, gioco o sito e non ricostruzioni archeologiche documentate.

## Adattamenti v0.9 (locali, nessun servizio esterno)
- `cesto-lod2.glb`: versione semplificata di wicker_basket_01 (Poly Haven, CC0), circa 1.900 triangoli invece di 5.800, texture 128 px. Generata con meshoptimizer da `scripts/make-lods-v09.mjs`.
- `house-a-lod3.glb`, `house-b-lod3.glb`: terzo livello di dettaglio dei modelli originali del progetto (circa 3.000–4.000 triangoli), stesso script.
- Fiori di campo (papaveri e anemoni, camomilla, crisantemi gialli, viole, lino): geometria e colori generati dal codice del gioco (`src/world/Wildflowers.tsx`), nessun file esterno.
