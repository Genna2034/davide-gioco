# Animazioni: provenienza e licenze

## Cattura del movimento
Tutte le 70 clip di `libreria.bin` (circa 240 secondi) vengono da registrazioni di attori veri:

- **Archivio**: Carnegie Mellon University Graphics Lab Motion Capture Database — http://mocap.cs.cmu.edu
- **Conversione BVH**: Bruce Hahne (cgspeed.com), edizione 2010, scaricata da https://github.com/una-dinosauria/cmu-mocap
- **Condizioni**: le FAQ dell'archivio permettono di copiare, modificare e ridistribuire i dati senza chiedere permesso; il file READMEFIRST della conversione dichiara l'uso libero per ricerca e per progetti commerciali in tutto il mondo. Prudenza consigliata: non vendere la raccolta di movimenti da sola, come prodotto a sé.
- **Ringraziamento richiesto**: «The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.»

Lavorazione fatta qui (`strumenti/`): taglio degli intervalli, chiusura dei cicli, riduzione a 30 fotogrammi al secondo, adattamento agli scheletri del gioco, raddrizzamento parziale della schiena per l'anziano. Nessun servizio a pagamento, nessun file Mixamo.

## Che cosa NON è cattura del movimento
- **Volo** del secondo livello: pose disegnate a mano, fuse da molle e inerzia. Non abbiamo trovato registrazioni libere di una persona che vola.
- **Respiro, cenni del capo, direzione dello sguardo, piedi appoggiati, mani sugli oggetti**: calcolati.
- **Viso** (`volto.js`): espressioni, palpebre, occhi e bocca calcolati nello shader. L'apertura della bocca segue il volume vero delle voci registrate; dove la voce non c'è segue le vocali del testo.
- **Lira, ginocchio, unzione e salto** di Davide; arrampicata, scivolata e sella di Giuseppe: pose del gioco già esistenti, in dissolvenza con la cattura.

## Elenco completo
| clip nel gioco | tipo | registrazione CMU | descrizione originale | intervallo usato | durata |
|---|---|---|---|---|---|
| attesa_ragazzo1 | ciclo | 137_19 | Gangly Teen Wait | 17–34 s | 8.3 s |
| attesa_ragazzo2 | ciclo | 137_19 | Gangly Teen Wait | 28–44.5 s | 9.6 s |
| attesa_ragazzo3 | ciclo | 113_21 | Standing Still | .8–fine s | 9.9 s |
| attesa_adulto1 | ciclo | 111_28 | Standing still | 6–13.4 s | 4.0 s |
| attesa_adulto2 | ciclo | 40_10 | wait for bus | 1–12.5 s | 7.7 s |
| attesa_adulto3 | ciclo | 40_11 | wait for bus | 1–15 s | 10.1 s |
| attesa_adulto4 | ciclo | 77_02 | standing | .5–fine s | 4.1 s |
| attesa_fianchi | ciclo | 40_11 | wait for bus | 15–38 s | 14.7 s |
| attesa_fianchi2 | ciclo | 40_10 | wait for bus | 40–52 s | 6.0 s |
| attesa_forte1 | ciclo | 137_41 | Strong Man Wait | 16–29 s | 6.9 s |
| attesa_forte2 | ciclo | 137_41 | Strong Man Wait | 30–43.3 s | 6.2 s |
| attesa_anziano1 | ciclo | 137_32 | Old Man Wait | 19–33 s | 7.1 s |
| attesa_anziano2 | ciclo | 137_32 | Old Man Wait | 33–41.9 s | 5.0 s |
| ascolta | ciclo | 18_08 | conversation - explain with hand gestures (2 subjects - subject A) | 2–9.8 s | 4.1 s |
| ascolta2 | ciclo | 18_08 | conversation - explain with hand gestures (2 subjects - subject A) | 13.9–16.4 s | 2.0 s |
| passo_ragazzo | passo | 142_13 | Relaxed | 3–38 s | 1.5 s |
| passo_adulto | passo | 02_01 | walk | .2–fine s | 1.1 s |
| passo_calmo | passo | 08_02 | walk | .2–fine s | 1.0 s |
| passo_lento | passo | 91_10 | SlowWalk | 2–fine s | 1.8 s |
| passo_svelto | passo | 91_17 | QuickWalk | 2–fine s | 0.7 s |
| passo_forte | passo | 137_42 | Strong Man Walk | 3–fine s | 1.2 s |
| passo_anziano | passo | 142_07 | Elderlyman | 5–60 s | 1.0 s |
| passo_triste | passo | 91_13 | SadWalk | 2–fine s | 1.9 s |
| passo_felice | passo | 142_08 | Happy | 2–24 s | 1.1 s |
| passo_timoroso | passo | 142_16 | Scared | 3–fine s | 0.7 s |
| corsa | passo | 09_01 | run | .18–fine s | 0.7 s |
| corsa_leggera | passo | 35_01 | walk | .2–fine s | 1.1 s |
| spiega_calmo | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | .45–2.45 s | 2.0 s |
| spiega_offre | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 2.95–5.0 s | 2.1 s |
| spiega_elenca | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 10.15–11.6 s | 1.5 s |
| spiega_piccolo | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 15.4–17.3 s | 1.9 s |
| spiega_conclude | gesto | 18_08 | conversation - explain with hand gestures (2 subjects - subject A) | 16.2–17.4 s | 1.2 s |
| entusiasta_apre | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 11.7–13.6 s | 1.9 s |
| entusiasta_grande | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 5.0–7.4 s | 2.4 s |
| entusiasta_alto | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 7.5–10.2 s | 2.7 s |
| indica_lontano | gesto | 19_08 | conversation - explain with hand gestures (2 subjects - subject B) | 14.0–15.7 s | 1.7 s |
| domanda_mani | gesto | 18_08 | conversation - explain with hand gestures (2 subjects - subject A) | 11.9–13.9 s | 2.0 s |
| accoglie | gesto | 18_08 | conversation - explain with hand gestures (2 subjects - subject A) | 10.0–11.7 s | 1.7 s |
| spalle | gesto | 141_21 | Shrug | .4–1.9 s | 1.5 s |
| saluta | gesto | 141_16 | Wave Hello | .12–2.1 s | 2.0 s |
| saluta_ampio | gesto | 143_25 | Waving | 2.6–5.0 s | 2.4 s |
| gioia | gesto | 79_69 | very happy | .4–2.4 s | 2.0 s |
| gioia2 | gesto | 79_69 | very happy | 2.7–6.3 s | 3.6 s |
| felice_mani | gesto | 80_43 | happy | 1.2–6.8 s | 5.6 s |
| triste | gesto | 79_71 | sad | .6–4.0 s | 3.4 s |
| sconforto | gesto | 79_71 | sad | 4.0–6.6 s | 2.6 s |
| paura | gesto | 79_73 | scared | .4–6.0 s | 5.6 s |
| culla | gesto | 79_89 | holding a baby | .4–6.6 s | 6.2 s |
| consola | gesto | 23_04 | B comforts A, puts one hand on A's shoulder (2 subjects - subject B) | .3–4.4 s | 4.1 s |
| consola_due | gesto | 23_06 | B comforts A, puts both hands on A's shoulders (2 subjects - subject B) | .2–4.2 s | 4.0 s |
| si_avvicina | gesto | 79_06 | hand shake | 1.1–4.1 s | 3.0 s |
| racconta1 | gesto | 138_11 | Story | .2–1.6 s | 1.4 s |
| racconta2 | gesto | 138_18 | Story | 2.0–3.3 s | 1.2 s |
| racconta3 | gesto | 138_22 | Story | 1.4–3.1 s | 1.7 s |
| racconta4 | gesto | 138_40 | Story | .9–3.2 s | 2.3 s |
| racconta5 | gesto | 138_30 | Story | 1.4–5.4 s | 4.0 s |
| guarda_intorno | gesto | 77_01 | looking around | .5–6 s | 5.5 s |
| raccoglie | gesto | 80_08 | picking up something | 1.4–6.6 s | 5.2 s |
| seduto1 | ciclo | 86_15 | walking, sitting, hand motions | 18–25.5 s | 3.1 s |
| seduto2 | ciclo | 86_15 | walking, sitting, hand motions | 26.2–31.2 s | 2.9 s |
| seduto3 | ciclo | 14_30 | sit on stepstool, ankle on other knee, hand on chin | 3–5.4 s | 2.1 s |
| seduto_mani | ciclo | 13_04 | sit on stepstool, chin in hand | 33.5–38.6 s | 2.5 s |
| impasta | ciclo | 80_17 | hand mixing dough | 2–11 s | 3.1 s |
| spazza | ciclo | 80_61 | sweeping | 1.5–fine s | 3.1 s |
| porta | passo | 113_26 | Walk and carry | 1–fine s | 1.3 s |
| porta_fianco | passo | 111_36 | Walk and carry | 1–fine s | 1.1 s |
| salto | gesto | 91_41 | JumpForward | 1.5–4.15 s | 2.6 s |
| sorpresa | gesto | 120_15 | Mickey Surprised | .3–3.5 s | 3.2 s |
| sorpresa2 | gesto | 120_16 | Mickey Surprised | .3–3.5 s | 3.2 s |
| beve | gesto | 79_38 | drinking water | .5–5 s | 4.0 s |
