# CocajolaOffical/town-story-engine

- Repo: https://github.com/CocajolaOffical/town-story-engine
- Licence: MIT code/docs. Bundled Roblox avatar items/models keep
  Roblox/creator terms — **do not copy assets into this repo.**
- Engine: Blender 5.3 (5.x required; 4.5 fails), 33 bundled characters,
  spring-physics animation, `plan.json` staging per sentence/word.
- Flow: idea/script -> plan.json -> edge-tts voice + word alignment ->
  staging check -> Blender render -> `bounce/clips/<name>/out.mp4` (1080×1920).
- Voice: edge-tts free (Hindi is a settings change), Kokoro offline,
  optional ElevenLabs.
- Cost: free except Claude Pro in the README flow; writing `plan.json`
  manually bypasses Claude.
- Tested by us 2026-12-19: audit clean (no cookie/password/telemetry code),
  voice prep and staging check passed, but CPU/software-GL render measured
  **~78 seconds/frame at 540×960**. A 100s video would take ~52 hours
  single-job, ~2.6 hours even with 20 ideal shards.
- Verdict: best look, **GPU PC only**. No-go for free GitHub Actions.
  Its look/staging rules were borrowed as original code into our generator.
