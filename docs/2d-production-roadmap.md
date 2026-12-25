# ToonFlow 2D Production Upgrade

This branch upgrades ToonFlow as a dedicated 2D animation studio. It does not introduce 3D dependencies or change the separate future AI 3D Motion One Studio.

## Product target

A topic-to-episode workflow that produces story-driven 2D animation with:
- reusable character identity sheets and pose libraries;
- scene plans with explicit staging, shot size, camera movement, action, dialogue and timing;
- layered environments and reusable props;
- character acting (body pose, arm/hand gestures, facial expression, blink and mouth shapes);
- narration, dialogue, subtitles, sound effects and music;
- automated render checks and reviewable MP4 output.

## Current baseline

The current repository is a Remotion/React prototype. It includes SVG stand-in characters and sample scenes. The README correctly notes that it is not yet a complete episode-production pipeline and that approved character reference artwork and audio assets still need to be added. This branch preserves that baseline and adds reusable production foundations.

## Production pipeline

1. **Brief** — topic, audience, language, learning objective, target duration and aspect ratio.
2. **Script** — age-appropriate story, dialogue, narration and scene beats.
3. **Storyboard** — one record per shot: duration, location, characters, staging, action, camera, dialogue, audio cues and on-screen graphics.
4. **Asset preparation** — character bible, approved character art, layered backgrounds, props, fonts and licensed audio.
5. **Animation** — pose-based character acting, facial/mouth states, camera moves, parallax and transitions.
6. **Audio** — narration/dialogue, timing, subtitles, ambience, SFX and music.
7. **Render** — Remotion composition rendered to MP4.
8. **Quality control** — validate duration, frame rate, dimensions, missing assets, subtitle bounds, audio presence and scene continuity; then human review.

## Quality gates

A render must not be described as complete until it has actually been rendered and checked. Automated checks should fail the build for missing media, invalid scene durations, missing dialogue/audio references, or out-of-frame captions. Visual continuity and character identity still require human review.

## Engineering principles

- Keep Remotion as the 2D composition/rendering foundation.
- Keep story data separate from scene presentation components.
- Build reusable components instead of hard-coding every episode in one scene file.
- Keep character identity data centralized; do not randomly regenerate character appearance per shot.
- Use locally stored or explicitly approved assets by default. No paid API, subscription or credit is enabled without explicit approval.
- Keep all 3D work out of this repository. A future 3D product may fork a stable ToonFlow version into a separate repository.
