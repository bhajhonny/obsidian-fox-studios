# In This Town Engines — Registry

Free engines that can generate "In this town..." Roblox-style vertical story
videos, checked on 2026-12-19, updated 2026-12-20. This folder is a **registry, not a copy**:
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
| [Own generator](own-generator.md) | Remotion + three.js, GitHub Actions 20 shards | edge-tts Hindi + English | ~100s Hindi/English, Oggy dialogue, new ~31s short mode (`hindi_short`/`english_short`, PR #6 ready) to Telegram | Free | **Live** |
| [hackerlolord skill suite](hackerlolord-roblox-shorts.md) | three.js agent skill | Kokoro English, Hindi swap needed | `out/video.mp4`, 25–120s | Free, no keys claimed | Tested 2026-12-19: ~11.2s/frame CPU, no-go for Actions |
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

## Studio repos — all 9

What each of Bharat's repos generates (also on the link page, and as
`studio_repos` in [`engines.json`](engines.json)):

| Repo | Generates |
|---|---|
| [roblox-story-generator](https://github.com/bhajhonny/roblox-story-generator) | “In This Town” vertical stories — Hindi kids narration (~100s) and English versions, Oggy-style Hindi dialogue cartoons, plus the new hindi_short / english_short dilemma stories at ~31s. |
| [movies-view-](https://github.com/bhajhonny/movies-view-) | 29–45s Bollywood scene reels with the original dialogue, a small “:)” overlay and a Hinglish caption. No narration, no stock footage. |
| [movie](https://github.com/bhajhonny/movie) | Hindi movie-recap reels built from original trailer clips, with each background scene matched to the script beat and Devanagari captions. |
| [autoshorts](https://github.com/bhajhonny/autoshorts) | Marvel, anime, villain, Bollywood-romance and Hindi meme-cartoon edits, cut to trending Shorts music where possible. |
| [story-studio-kit](https://github.com/bhajhonny/story-studio-kit) | Comedy-clip reels and original Hindi meme cartoons in a daily automatic rotation. |
| [Autosport-s-](https://github.com/bhajhonny/Autosport-s-) | Three Hindi story-animation styles from one shared story, plus a cinematic 2D stickman format with word-highlight Devanagari captions. |
| [AutoShorts-AI-4.0](https://github.com/bhajhonny/AutoShorts-AI-4.0) | Blender-based story shorts pipeline — 3D-rendered vertical stories on free runners. |
| [curiobot-3d-studio](https://github.com/bhajhonny/curiobot-3d-studio) | 3D studio project — the web-studio side of the pipeline family, kept ready to deploy when needed. |
| [obsidian-fox-studios](https://github.com/bhajhonny/obsidian-fox-studios) | This link page plus the engines catalog: every studio repo and every checked “In This Town” engine, in one place. |

New since the last catalog update: **short mode** (`hindi_short` /
`english_short`, ~31s dilemma stories, free with no PC/subscription —
ready in roblox-story-generator PR #6, test render after merge) and
**movies-view-** (daily 29–45s Bollywood scene reels with original
dialogue; Telegram approval before anything publishes).
