# Own generator — bhajhonny/roblox-story-generator (live)

- Repo: https://github.com/bhajhonny/roblox-story-generator
- Engine: Remotion + three.js, 20-shard GitHub Actions render, stitch, Telegram send.
- Input: daily story rotation (12 ideas, 4 full Hindi scripts) or topic.
- Voice: edge-tts `hi-IN-SwaraNeural`, Hindi kids narration, Devanagari captions.
- Output: ~97s vertical MP4 delivered to Telegram.
- Measured: run #29 on 2026-12-19, 9m15s total, 96.95s video, Telegram OK.
- Town look: original code borrowing town-story-engine staging/look rules
  (brick school, saturated sky, pavement/road staging, lantern lamps,
  clothing layers). No copied assets. Merged PR #1, merge commit `346452f`.
- Cost: free. This is the daily automatic pipeline.
