# Character acting and lip-sync

## Reusable character rig

The shared `Character` component supports:
- stable Alex/Lucia identity, outfit palette and proportions;
- idle, brushing, wave, talk, walk, run, think and celebrate actions;
- happy, excited, curious, sad, surprised, focused and neutral expressions;
- independent gaze offsets and blink cycles;
- mouth shapes: closed, small, wide, round and teeth;
- explicit frame-keyed mouth cues for deterministic dialogue animation.

## Accurate dialogue synchronization

For accurate lip-sync, the dialogue audio must have phoneme/viseme timestamps from an alignment step. Convert the timestamps with `phonemesToMouthCues(phonemes, fps, offsetFrames)` in `src/animation/visemes.ts`, then pass the returned cues to the speaking character's `mouthCues` prop.

The fallback speaking animation is intentionally a stylized mouth cycle. It is useful for blocking and previews, but it is not claimed to be phoneme-accurate. Subtitle timing alone is not sufficient to guarantee lip-sync.

## Shot and performance direction

Each shot should define:
1. character position, scale, facing and gaze target;
2. body action and expression changes with frame ranges;
3. dialogue clip start/end and phoneme alignment;
4. camera framing and movement;
5. subtitle timing, SFX and ambience cues.

Keep the same character model and wardrobe across all shots. New expressions and poses should be layered on the shared rig rather than redrawing the character per scene.

## Current quality boundary

The new acting demo is a 12-second technical preview of alternating dialogue, viseme shapes, expressions and gestures. It is not a finished episode. Exact visual matching still requires the approved original character sheets to be placed as individual production assets and reviewed against the current SVG rig. Audio-to-phoneme alignment is an explicit input to the lip-sync utility; no paid or external alignment service is enabled.
