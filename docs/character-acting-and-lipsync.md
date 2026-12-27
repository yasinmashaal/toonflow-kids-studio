# Character acting and lip-sync

## Shared 2D actor rig

The reusable `Character` rig supports:
- stable Alex/Lucia model identity and wardrobe palette;
- idle, brushing, wave, talk, walk, run, think, celebrate, point, present, clap and reach actions;
- simple articulated hand silhouettes with visible finger separation for pointing and expressive gestures;
- alternating walk/run foot-lift phases with vertical ground-contact compensation to reduce foot penetration and floating;
- happy, excited, curious, sad, surprised, focused and neutral expressions;
- independent gaze direction and deterministic blink cycles;
- closed, small, wide, round and teeth mouth shapes;
- explicit frame-keyed mouth cues.

`CharacterPerformance` adds a frame-addressed performance track. Each keyframe can change action, expression, speaking state, gaze, facing and mouth cues. The most recent keyframe controls the actor until the next keyframe. Use this component to keep blocking and performance timing consistent across shots instead of duplicating conditional logic inside every scene.

## Dialogue synchronization

For accurate lip-sync, dialogue audio needs phoneme/viseme timestamps from an alignment stage. Convert those timestamps with `phonemesToMouthCues(phonemes, fps, offsetFrames)` in `src/animation/visemes.ts`, then pass the cues to the speaking character's `mouthCues` track.

The fallback speaking animation is a stylized mouth cycle for blocking and previews. It is not phoneme-accurate. Subtitle word boundaries alone are not enough to claim accurate lip-sync. No external or paid alignment service is enabled.

## Existing recurring casts

- **Alex and Lucia:** use the shared rig in the 12-part website lesson and the acting demo. The lesson now uses per-line performance keyframes so the listener reacts while the active speaker talks.
- **Robot in Robot Discovers Rain:** blinking/eye display, animated mouth line, reaching arm and idle arm motion.
- **Human background figures in Robot Discovers Rain:** blink, mouth micro-motion and walking/idle arm motion.
- **Kids in Dinosaur Adventure:** coordinated arm/leg motion, blink cycles and mouth expressions.
- **Dinosaurs:** retain their species-specific silhouettes and facial details; existing body bob and scene-specific movement remain. They have not yet been converted to the shared humanoid rig, which would be inappropriate for their anatomy.

## Shot and performance direction

Each shot should define:
1. character position, scale, facing and gaze target;
2. body action and expression changes with frame ranges;
3. dialogue clip start/end and phoneme alignment;
4. camera framing and movement;
5. subtitle timing, SFX and ambience cues.

Keep the same model, proportions and wardrobe across all shots. New expressions and poses should be layered on the approved model rather than redrawing it per scene.

## Validation

The CI workflow runs TypeScript validation and renders short previews of:
- the 12-second multi-shot acting scene;
- Alex and Lucia in the website lesson;
- the robot and human cast;
- the dinosaur-adventure cast.

## Current quality boundary

This is a reusable acting foundation, not a finished production animation system. Exact visual matching still requires approved character-sheet source assets and a review pass. Phoneme-accurate lip-sync still requires real audio-to-phoneme alignment data. The current hand pass adds stylized finger silhouettes and gesture blocking. Walk/run now use alternating swing-foot lifts and vertical ground-contact compensation; this is a procedural 2D approximation, not full inverse-kinematics or terrain-aware foot locking. Anatomically detailed hand poses, prop interaction, and species-specific dinosaur rigs remain future production work.

## Local phoneme alignment (free-first)

The repository includes `tools/align_dialogue.py`, an optional local adapter for [Bournemouth Forced Aligner](https://github.com/speech-industry/bournemouth-forced-aligner). It accepts a dialogue clip plus its exact transcript and exports a ToonFlow JSON timeline with IPA phoneme labels, millisecond boundaries, confidence values, and word spans.

Install and run on the production workstation:

```bash
python -m pip install -r tools/requirements-aligner.txt
python tools/align_dialogue.py dialogue.wav "The exact words spoken here" --language en-us
# Persian:
python tools/align_dialogue.py dialogue-fa.wav "متن دقیق گفتار در این فایل" --language fa
```

The first run downloads the acoustic model (about 55 MB) and the multilingual G2P model (about 1.2 GB); after the required files are cached, alignment can run offline. Persian (`fa`) is listed in BFA's supported abjad languages. English can use `en-us`. The project does not download model weights in GitHub CI, does not upload audio, and does not add a paid API. Keep dialogue clips short and ensure the transcript matches the spoken audio. Review low-confidence phonemes and each segment's `coverage_analysis.bad_alignment` flag before final rendering. The adapter excludes inserted silence/noise labels from mouth cues and exports word boundaries from BFA v2's `words_ts` field.

In TypeScript, load the generated JSON and call `alignmentToMouthCues(alignment, fps, offsetFrames)`. The viseme mapper accepts IPA symbols emitted by BFA and reduces them to the five current stylized mouth shapes. This is a practical 2D approximation, not phoneme-specific facial animation or a guarantee of perfect lip-sync. The local adapter has been added, but no real project dialogue has yet been aligned or visually approved.


**Licensing note:** BFA is GPL-3.0. Before bundling or distributing it with a commercial ToonFlow installer, review GPL obligations with qualified counsel. The current integration is an optional external local tool and does not vendor BFA code or model weights into this repository.
