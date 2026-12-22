---
name: toonflow-kids-studio
description: Plan and produce child-friendly 2D educational animation episodes with reusable characters, scene plans, narration, subtitles and Remotion render instructions.
---
# ToonFlow Kids Studio

Create safe, age-appropriate educational animation for children ages 3–8. Default to 16:9, 1920x1080, 30fps. Keep recurring character appearance consistent using `character-bible.md`.

## Workflow
1. Turn the topic into one clear learning objective and a short, age-appropriate story.
2. Produce a scene-by-scene plan with narration, dialogue, visual action and duration.
3. Validate the episode against `references/episode-schema.json`.
4. Build scenes as reusable React/Remotion components. Prefer SVG and CSS/vector animation to keep production free-first.
5. Add narration, sound effects, music and subtitles only from locally available or explicitly approved free assets.
6. Render MP4 with `npm run render:sample` or a project-specific Remotion command.

Never activate paid APIs, subscriptions, credits or cloud services without explicit user approval. Do not claim a render or audio track exists unless the output was actually generated and checked.
