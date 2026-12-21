# Voce narrante italiana — v0.4

I 39 file MP3 sono nuove sintesi dei testi originali/parafrasi del gioco, realizzate localmente con Piper TTS e il modello italiano Paola (medium) pubblicato da Paola Persico.
- Modello (licenza dichiarata CC0 1.0): https://huggingface.co/paolapersico1/Piper-TTS-Italian
- Dataset vocale (licenza CC0 1.0): https://huggingface.co/datasets/paolapersico1/Voice-Dataset-Italian
- Licenza CC0: https://creativecommons.org/publicdomain/zero/1.0/
- Scheda modello: https://huggingface.co/paolapersico1/Piper-TTS-Italian/blob/main/paola/medium/MODEL_CARD
- Modello ONNX impiegato (SHA256): 6fc918b5a0ea6137382833dddfa567bffbe6a5060c02043c87192ee59c04210c
- Motore usato solo per la generazione: https://github.com/OHF-Voice/piper1-gpl (Piper TTS 1.9.2).
- Il gioco non distribuisce né il motore Piper, né il modello, né il dataset. Distribuisce soltanto i file audio generati. Nessun servizio TTS remoto, nessuna dipendenza di esecuzione da Piper o Meshy.
- Tutte le battute vengono lette da una sola voce narrante, non da doppiatori distinti.
- Rigenerazione possibile con scripts/generate-narration.py e il modello locale.
