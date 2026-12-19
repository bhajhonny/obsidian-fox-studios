# In This Town Engines — Registry

Free engines that can generate "In this town..." Roblox-style vertical story
videos, checked on 2026-12-19. This folder is a **registry, not a copy**:
third-party code and assets stay in their upstream repos (licence, size and
updates). Town Story Engine alone is ~286 MB and its bundled Roblox assets
keep Roblox/creator terms, so vendoring it here would be wrong.

How every engine produces output:

```
Idea -> script / plan -> voice -> character staging
     -> frame-by-frame render -> captions + music + SFX -> MP4
```

These are code-render engines, not AI video models.

| Engine | Render | Voice / Hindi | Output | Cost | Status |
|---|---|---|---|---|---|
| [Own generator](own-generator.md) | Remotion + three.js, GitHub Actions 20 shards | edge-tts Hindi ready | ~97s MP4 to Telegram, 9m15s measured | Free | **Live** |
| [hackerlolord skill suite](hackerlolord-roblox-shorts.md) | three.js agent skill | Kokoro English, Hindi swap needed | `out/video.mp4`, 25–120s | Free, no keys claimed | Audit/test pending |
| [playlikemen roblox-reels](playlikemen-roblox-reels.md) | three.js in Remotion, no GPU | Kokoro English | 30–60s reel + QA | Free engine, Claude Code flow | Reviewed |
| [town-story-engine](town-story-engine.md) | Blender 5.3 | edge-tts, Hindi = setting | 1080×1920 MP4, best look | Free except Claude Pro flow | Tested: CPU ~78s/frame, GPU PC only |
| [In This Town AI Studio](in-this-town-ai-studio.md) | Qwen3-1.7B + Blender on HF Space | Edge TTS free | 45–60s MP4 | Free | Reviewed, CPU timeout risk |

Machine-readable list: [`engines.json`](engines.json).

## Recommendation

1. Keep the own generator as the daily automatic pipeline (Hindi + Telegram).
2. Audit/test hackerlolord next — only candidate that is free, fast and
   three.js based.
3. Borrow look/staging rules from the others as original code; do not copy
   assets.
4. Use town-story-engine only on a local GPU PC for occasional high-quality
   episodes.

## Safety rules

- Audit any skill/ZIP before running it; skills execute code locally.
- Never give any tool a Roblox password or `.ROBLOSECURITY` cookie.
- No API keys, tokens or passwords in this repo. `config.js` is public.
