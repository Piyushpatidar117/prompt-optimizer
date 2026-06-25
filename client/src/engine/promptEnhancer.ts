import { baseEnhancementTemplate } from './promptTemplates';
import type { IntentCategory, PromptStyle } from '../types';

export function buildEnhancedPrompt(original: string, intent: IntentCategory, style: PromptStyle) {
  const normalized = original.trim().replace(/\s+/g, ' ').replace(/^(.)/, (match) => match.toUpperCase());

  const baseText = `Create a polished AI prompt for the following task:\n\n${normalized}`;
  const details = `Add context, assign an AI role, add requirements, and include a clear output format.`;
  const styleNote = `Use a ${style.toLowerCase()} tone.`;

  return `${baseEnhancementTemplate(baseText, intent, style)}\n\n${details}\n${styleNote}`;
}
