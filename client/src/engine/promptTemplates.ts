export const baseEnhancementTemplate = (prompt: string, intent: string, style: string) => `You are a ${intent === 'General' ? 'skilled AI assistant' : `${intent} specialist`}.

Improved prompt:
${prompt.trim().replace(/\s+/g, ' ').replace(/^(.)/, (m) => m.toUpperCase())}

Requirements:
- Clear goal
- Context-aware
- Output format included
- Professional tone

Output:
Provide the final enhanced prompt in a polished format.

Style: ${style}`;
