# Voce narrante italiana — dalla v0.9.1

I 39 file MP3 in `narration/` sono sintesi locali dei testi del gioco (parafrasi bibliche per bambini e testi originali), lette dalla voce italiana maschile **«Nicola» (im_nicola)** del modello **Kokoro-82M**.

- Modello Kokoro-82M di hexgrad, **Apache License 2.0**: https://huggingface.co/hexgrad/Kokoro-82M — testo della licenza: https://www.apache.org/licenses/LICENSE-2.0
- File ONNX e voci usati (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) dal progetto kokoro-onnx (MIT): https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
- Generazione: `scripts/generate-narration-kokoro.py` (velocità 0,92; silenzi tagliati; volume normalizzato a −16 LUFS; MP3 mono 64 kbit/s). Fonemizzazione con espeak-ng, usato solo come strumento durante la generazione.
- Il gioco distribuisce soltanto i file audio generati: non include il modello, le voci o il motore. Nessun servizio TTS remoto e nessun servizio a pagamento.
- Tutte le battute sono lette da una sola voce narrante, non da doppiatori distinti.

Versioni fino alla v0.9: voce Paola di Piper TTS (modello e dataset CC0 di Paola Persico), sostituita su richiesta del committente.
