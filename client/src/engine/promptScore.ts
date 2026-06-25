export function scorePrompt(prompt: string, enhanced: string) {
  const clarity = Math.min(20, prompt.trim().length > 10 ? 20 : 10);
  const context = Math.min(20, enhanced.includes('context') ? 20 : 12);
  const completeness = Math.min(20, enhanced.includes('Requirements') ? 20 : 10);
  const outputFormat = Math.min(20, enhanced.includes('Output') ? 20 : 10);
  const specificity = Math.min(20, prompt.trim().split(' ').length > 6 ? 20 : 10);

  return Math.round(clarity + context + completeness + outputFormat + specificity);
}
