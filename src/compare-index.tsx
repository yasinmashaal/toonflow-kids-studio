import { registerRoot } from 'remotion';
import React from 'react';
import { Composition } from 'remotion';
import { ChatGPTClaudeGeminiShort } from './scenes/ChatGPTClaudeGeminiShort';
const Root: React.FC = () => <Composition id="ChatGPTClaudeGeminiShort" component={ChatGPTClaudeGeminiShort} durationInFrames={3360} fps={30} width={1080} height={1920} />;
registerRoot(Root);
