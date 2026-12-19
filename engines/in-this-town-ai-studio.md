# In This Town AI Studio

- Repo: https://github.com/MohammedRiyashB/in-this-town-ai-studio
- Space: https://huggingface.co/spaces/Earthaioa/aivideogen
- Based on MIT town-story-engine; bundled asset terms still apply.
- Engine: Qwen3-1.7B open model writes narration + scene plan, then the
  Blender Town Story Engine renders characters/sets.
- Flow: enter one town rule -> story + staging plan -> Edge TTS narration
  with word alignment -> scene checks -> Blender render -> captions/SFX/music
  mix -> MP4 download.
- Output: 45–60s, 1080×1920, 24fps vertical MP4.
- Cost: free, no paid hosted inference API.
- Risk: Blender renders on CPU in the free Space, so long videos may exceed
  free runtime limits.
- Status: reviewed, not tested by us.
