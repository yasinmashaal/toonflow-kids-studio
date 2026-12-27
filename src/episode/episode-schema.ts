export type EpisodeCharacter = {
  id: string;
  name: string;
  kind: 'boy' | 'girl' | 'robot' | 'animal' | 'custom';
};

export type EpisodeShot = {
  id: string;
  title: string;
  startFrame: number;
  endFrame: number;
  location?: string;
  camera?: 'wide' | 'medium' | 'close-up' | 'over-shoulder' | 'tracking' | 'custom';
};

export type EpisodeKeyframe = {
  frame: number;
  action?: string;
  expression?: string;
  gazeX?: number;
  gazeY?: number;
  facing?: 1 | -1;
};

export type EpisodeCharacterTrack = {
  characterId: string;
  keyframes: EpisodeKeyframe[];
};

export type EpisodeDialogue = {
  id: string;
  speakerId: string;
  text: string;
  startFrame: number;
  endFrame: number;
  audioFile?: string;
  alignmentFile?: string;
};

export type ToonFlowEpisode = {
  schemaVersion: 1;
  id: string;
  title: string;
  language: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  characters: EpisodeCharacter[];
  shots: EpisodeShot[];
  tracks: EpisodeCharacterTrack[];
  dialogue: EpisodeDialogue[];
};

export type EpisodeValidationIssue = {
  path: string;
  code: string;
  message: string;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const isFrame = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 0;
const safeAssetPath = (value: string): boolean =>
  !value.startsWith('/') && !value.includes('..') && !value.includes('\\');

export const validateEpisode = (input: unknown): EpisodeValidationIssue[] => {
  const issues: EpisodeValidationIssue[] = [];
  const issue = (path: string, code: string, message: string) =>
    issues.push({ path, code, message });

  if (!isRecord(input)) {
    return [{ path: '$', code: 'episode.object', message: 'Episode must be an object.' }];
  }

  if (input.schemaVersion !== 1) issue('schemaVersion', 'episode.version', 'Only schemaVersion 1 is supported.');
  for (const field of ['id', 'title', 'language'] as const) {
    if (!isNonEmptyString(input[field])) issue(field, 'episode.required', field + ' must be a non-empty string.');
  }

  const fps = input.fps;
  if (![24, 25, 30, 50, 60].includes(Number(fps))) {
    issue('fps', 'episode.fps', 'fps must be one of 24, 25, 30, 50, or 60.');
  }
  for (const field of ['width', 'height', 'durationInFrames'] as const) {
    if (!Number.isInteger(input[field]) || Number(input[field]) <= 0) {
      issue(field, 'episode.positive_integer', field + ' must be a positive integer.');
    }
  }
  if (Number.isInteger(input.width) && Number(input.width) % 2 !== 0) {
    issue('width', 'episode.even_dimension', 'width must be even for reliable video encoding.');
  }
  if (Number.isInteger(input.height) && Number(input.height) % 2 !== 0) {
    issue('height', 'episode.even_dimension', 'height must be even for reliable video encoding.');
  }
  const duration = Number.isInteger(input.durationInFrames) ? Number(input.durationInFrames) : 0;

  const characters = Array.isArray(input.characters) ? input.characters : [];
  if (!Array.isArray(input.characters) || characters.length === 0) {
    issue('characters', 'episode.characters_required', 'At least one character is required.');
  }
  const characterIds = new Set<string>();
  characters.forEach((character, index) => {
    const path = 'characters[' + index + ']';
    if (!isRecord(character)) {
      issue(path, 'character.object', 'Character must be an object.');
      return;
    }
    if (!isNonEmptyString(character.id)) issue(path + '.id', 'character.id', 'Character id is required.');
    else if (characterIds.has(character.id)) issue(path + '.id', 'character.duplicate', 'Character ids must be unique.');
    else characterIds.add(character.id);
    if (!isNonEmptyString(character.name)) issue(path + '.name', 'character.name', 'Character name is required.');
    if (!['boy', 'girl', 'robot', 'animal', 'custom'].includes(String(character.kind))) {
      issue(path + '.kind', 'character.kind', 'Character kind is not supported.');
    }
  });

  const shots = Array.isArray(input.shots) ? input.shots : [];
  if (!Array.isArray(input.shots) || shots.length === 0) {
    issue('shots', 'episode.shots_required', 'At least one shot is required.');
  }
  const shotIds = new Set<string>();
  let previousShotEnd = 0;
  shots.forEach((shot, index) => {
    const path = 'shots[' + index + ']';
    if (!isRecord(shot)) {
      issue(path, 'shot.object', 'Shot must be an object.');
      return;
    }
    if (!isNonEmptyString(shot.id)) issue(path + '.id', 'shot.id', 'Shot id is required.');
    else if (shotIds.has(shot.id)) issue(path + '.id', 'shot.duplicate', 'Shot ids must be unique.');
    else shotIds.add(shot.id);
    if (!isNonEmptyString(shot.title)) issue(path + '.title', 'shot.title', 'Shot title is required.');
    const start = shot.startFrame;
    const end = shot.endFrame;
    if (!isFrame(start) || !isFrame(end) || Number(end) <= Number(start)) {
      issue(path, 'shot.range', 'Shot frames must be integers with endFrame greater than startFrame.');
      return;
    }
    if (Number(end) > duration) issue(path + '.endFrame', 'shot.duration', 'Shot cannot extend beyond the episode duration.');
    if (index > 0 && Number(start) < previousShotEnd) {
      issue(path + '.startFrame', 'shot.overlap', 'Shots must be ordered and cannot overlap.');
    }
    previousShotEnd = Number(end);
  });

  const tracks = Array.isArray(input.tracks) ? input.tracks : [];
  if (!Array.isArray(input.tracks)) issue('tracks', 'episode.tracks_array', 'tracks must be an array.');
  const trackIds = new Set<string>();
  tracks.forEach((track, index) => {
    const path = 'tracks[' + index + ']';
    if (!isRecord(track)) {
      issue(path, 'track.object', 'Character track must be an object.');
      return;
    }
    if (!isNonEmptyString(track.characterId) || !characterIds.has(String(track.characterId))) {
      issue(path + '.characterId', 'track.character_missing', 'Track must reference a character declared in characters.');
    } else if (trackIds.has(String(track.characterId))) {
      issue(path + '.characterId', 'track.duplicate', 'Each character can have only one performance track.');
    } else trackIds.add(String(track.characterId));
    if (!Array.isArray(track.keyframes) || track.keyframes.length === 0) {
      issue(path + '.keyframes', 'track.keyframes_required', 'Each track needs at least one keyframe.');
      return;
    }
    let previousFrame = -1;
    track.keyframes.forEach((keyframe, keyIndex) => {
      const keyPath = path + '.keyframes[' + keyIndex + ']';
      if (!isRecord(keyframe) || !isFrame(keyframe.frame)) {
        issue(keyPath + '.frame', 'keyframe.frame', 'Keyframe frame must be a non-negative integer.');
        return;
      }
      if (Number(keyframe.frame) >= duration) issue(keyPath + '.frame', 'keyframe.duration', 'Keyframe must be inside the episode duration.');
      if (Number(keyframe.frame) <= previousFrame) issue(keyPath + '.frame', 'keyframe.order', 'Keyframes must be strictly increasing.');
      previousFrame = Number(keyframe.frame);
      for (const axis of ['gazeX', 'gazeY'] as const) {
        if (keyframe[axis] !== undefined && !Number.isFinite(keyframe[axis])) {
          issue(keyPath + '.' + axis, 'keyframe.gaze', axis + ' must be a finite number.');
        }
      }
      if (keyframe.facing !== undefined && keyframe.facing !== 1 && keyframe.facing !== -1) {
        issue(keyPath + '.facing', 'keyframe.facing', 'facing must be 1 or -1.');
      }
    });
  });

  const dialogue = Array.isArray(input.dialogue) ? input.dialogue : [];
  if (!Array.isArray(input.dialogue)) issue('dialogue', 'episode.dialogue_array', 'dialogue must be an array.');
  const dialogueIds = new Set<string>();
  dialogue.forEach((line, index) => {
    const path = 'dialogue[' + index + ']';
    if (!isRecord(line)) {
      issue(path, 'dialogue.object', 'Dialogue line must be an object.');
      return;
    }
    if (!isNonEmptyString(line.id)) issue(path + '.id', 'dialogue.id', 'Dialogue id is required.');
    else if (dialogueIds.has(line.id)) issue(path + '.id', 'dialogue.duplicate', 'Dialogue ids must be unique.');
    else dialogueIds.add(line.id);
    if (!isNonEmptyString(line.speakerId) || !characterIds.has(String(line.speakerId))) {
      issue(path + '.speakerId', 'dialogue.speaker_missing', 'Dialogue speaker must reference a declared character.');
    }
    if (!isNonEmptyString(line.text)) issue(path + '.text', 'dialogue.text', 'Dialogue text cannot be empty.');
    if (!isFrame(line.startFrame) || !isFrame(line.endFrame) || Number(line.endFrame) <= Number(line.startFrame)) {
      issue(path, 'dialogue.range', 'Dialogue frames must be integers with endFrame greater than startFrame.');
    } else if (Number(line.endFrame) > duration) {
      issue(path + '.endFrame', 'dialogue.duration', 'Dialogue cannot extend beyond the episode duration.');
    }
    for (const assetField of ['audioFile', 'alignmentFile'] as const) {
      const asset = line[assetField];
      if (asset !== undefined && (!isNonEmptyString(asset) || !safeAssetPath(String(asset)))) {
        issue(path + '.' + assetField, 'dialogue.asset_path', 'Asset paths must be relative and cannot contain traversal segments.');
      }
    }
  });

  return issues;
};

export const isValidEpisode = (input: unknown): input is ToonFlowEpisode =>
  validateEpisode(input).length === 0;
