export function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatAsMarkdown(prompt: string) {
  return `# Prompt Genie Export\n\n
date: ${new Date().toLocaleString()}\n\n## Prompt\n\n${prompt}\n`;
}
