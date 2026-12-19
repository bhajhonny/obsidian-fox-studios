#!/usr/bin/env python3
"""Validate the link page + engines catalog agree. No dependencies."""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXPECTED = [
    "roblox-story-generator", "movies-view-", "movie", "autoshorts",
    "story-studio-kit", "Autosport-s-", "AutoShorts-AI-4.0",
    "curiobot-3d-studio", "obsidian-fox-studios",
]
failures = []


def check(cond, msg):
    print(("ok  " if cond else "FAIL") + " " + msg)
    if not cond:
        failures.append(msg)


html = (ROOT / "index.html").read_text()
config = (ROOT / "config.js").read_text()
script = (ROOT / "script.js").read_text()
css = (ROOT / "styles.css").read_text()
engines = json.loads((ROOT / "engines/engines.json").read_text())
engines_md = (ROOT / "engines/README.md").read_text()

for element_id in ["whats-new", "repo-grid", "links-list", "featured-card"]:
    check(f'id="{element_id}"' in html, f"index.html has #{element_id}")
check(html.count("<section") == html.count("</section>"), "sections balanced")
check("repo-grid" in script and "whatsNew" in script, "script.js renders catalog")
check(".repo-grid" in css and ".news-card" in css, "styles.css has catalog styles")

# config.js is JS, but the repos/whatsNew arrays are plain JSON.
def extract_array(text, key):
    start = text.find(f'"{key}": [')
    if start < 0:
        return None
    i = text.index("[", start)
    depth, in_str, esc = 0, False, False
    for j in range(i, len(text)):
        c = text[j]
        if in_str:
            esc = c == "\\" and not esc
            if c == '"' and not esc:
                in_str = False
        elif c == '"':
            in_str = True
        elif c == "[":
            depth += 1
        elif c == "]":
            depth -= 1
            if depth == 0:
                return json.loads(text[i:j + 1])
    return None


repos = extract_array(config, "repos") or []
check(bool(repos), "config.js has a repos array")
check([r["name"] for r in repos] == EXPECTED, "config.js lists all 9 repos in order")
check(all(r.get("generates") and r.get("url", "").startswith("https://github.com/bhajhonny/")
          for r in repos), "every repo says what it generates and links to GitHub")

studio = engines.get("studio_repos", [])
check([s["name"].removeprefix("bhajhonny/") for s in studio] == EXPECTED,
      "engines.json studio_repos lists all 9 repos")
check(all(s.get("generates") for s in studio), "engines.json says what each repo generates")

blob = config + json.dumps(engines) + engines_md + html
for needle in ["hindi_short", "english_short", "31s", "movies-view-"]:
    check(needle in blob, f"catalog mentions {needle}")
check(not re.search(r"(ghp_|github_pat_|sk-[A-Za-z0-9]{20}|BEGIN [A-Z ]*PRIVATE KEY)", blob),
      "no secret-looking values in catalog files")

sys.exit(1 if failures else 0)
