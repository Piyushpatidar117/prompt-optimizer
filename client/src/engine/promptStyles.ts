import type { PromptStyle } from '../types';

export const promptStyles: PromptStyle[] = ['Professional', 'Creative', 'Technical', 'Beginner', 'Interview', 'Detailed'];

export function styleDescription(style: PromptStyle) {
  const descriptions: Record<PromptStyle, string> = {
    Professional: 'A polished prompt with refined structure and formal tone.',
    Creative: 'A vivid prompt with imaginative language and fresh ideas.',
    Technical: 'A prompt with precise technical language and developer focus.',
    Beginner: 'A simple prompt with clear guidance for learners.',
    Interview: 'A prompt designed for interview-style question-and-answer scenarios.',
    Detailed: 'A prompt with step-by-step context and complete requirements.'
  };

  return descriptions[style];
}
