# Doppiaggio italiano v0.9.1

Le battute sono sintesi vocali generate durante la preparazione del gioco. Il gioco riproduce gli MP3 locali. La distribuzione della PWA non include i pesi, il motore o una chiamata a servizi di sintesi online.

- Modello di sintesi Kokoro-82M v1.0, hexgrad. La scheda identifica i pesi con licenza Apache 2.0. https://huggingface.co/hexgrad/Kokoro-82M
- Voci di partenza e lingue documentate in https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
- Esportazione ONNX e banca voci v1.0 di thewh1teagle, https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
- Generazione locale con kokoro-onnx 0.4.9, fonetica italiana eSpeak NG e master MP3 con FFmpeg.
- kokoro-v1.0.onnx SHA256 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5
- voices-v1.0.bin SHA256 bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d

Le nove voci sono combinazioni di profili sintetici, anche multilingue. Timbri, velocità e pesi sono specificati per ciascun ruolo in scripts/generate-narration.py. Nessun campione vocale di un attore è stato caricato per imitare una persona. La licenza indicata per il modello riguarda i pesi e non attribuisce una licenza all'intero gioco.
