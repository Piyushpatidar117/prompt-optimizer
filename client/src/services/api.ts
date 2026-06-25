import type { PromptResult } from '../types';

interface GeminiResponse {
  refinedPrompt: string;
}

interface GenerateResponse {
  answer: string;
}

interface HistoryItem {
  _id: string;
  userId: string;
  prompt: string;
  optimizedPrompt: string;
  finalAnswer: string;
  mode: string;
  createdAt: string;
}

export type { HistoryItem };

export async function refinePromptWithGemini(prompt: string): Promise<string> {
  const response = await fetch('/api/prompt/refine', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || 'Unable to reach prompt service.');
  }

  const data = (await response.json()) as GeminiResponse;
  return data.refinedPrompt;
}

export async function generateAnswerWithGemini(prompt: string): Promise<string> {
  const response = await fetch('/api/prompt/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || 'Unable to generate answer.');
  }

  const data = (await response.json()) as GenerateResponse;
  return data.answer;
}

export function createPromptResult(result: Partial<PromptResult>): PromptResult {
  return {
    originalPrompt: result.originalPrompt || '',
    enhancedPrompt: result.enhancedPrompt || '',
    aiPrompt: result.aiPrompt || '',
    intent: result.intent || 'General',
    score: result.score ?? 0
  };
}

export async function savePromptToHistory(
  userId: string,
  prompt: string,
  optimizedPrompt: string,
  finalAnswer: string,
  mode: string
): Promise<string> {
  const response = await fetch('/api/history/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, prompt, optimizedPrompt, finalAnswer, mode })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || 'Unable to save prompt history.');
  }

  const data = await response.json();
  return data.historyId;
}

export async function getUserHistory(userId: string): Promise<HistoryItem[]> {
  const response = await fetch(`/api/history/user/${userId}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || 'Unable to fetch history.');
  }

  const data = await response.json();
  return data.history;
}

export async function deleteHistoryItem(historyId: string, userId: string): Promise<void> {
  const response = await fetch(`/api/history/${historyId}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || 'Unable to delete history item.');
  }
}
