import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const geminiKey = process.env.GEMINI_API_KEY;
const geminiModel = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

export class GeminiServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = 'GeminiServiceError';
    this.statusCode = statusCode;
  }
}

function getGeminiErrorMessage(error: unknown): GeminiServiceError {
  if (axios.isAxiosError(error)) {
    const statusCode = error.response?.status || 500;
    const upstreamMessage = error.response?.data?.error?.message;

    if (typeof upstreamMessage === 'string' && upstreamMessage.trim()) {
      return new GeminiServiceError(upstreamMessage.trim(), statusCode);
    }

    return new GeminiServiceError(error.message || 'Gemini request failed.', statusCode);
  }

  return new GeminiServiceError(error instanceof Error ? error.message : 'Gemini request failed.');
}

async function callGeminiWithInstruction(prompt: string, instruction: string, maxOutputTokens = 400): Promise<string> {
  if (!geminiKey) {
    return `${instruction}\n\n${prompt}`;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`;

  try {
    const response = await axios.post(
      endpoint,
      {
        contents: [
          {
            parts: [
              {
                text: `${instruction}\n\n${prompt}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens,
          thinkingConfig: {
            thinkingBudget: 0
          }
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        },
        params: {
          key: geminiKey
        }
      }
    );

    const data = response.data;
    const text = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || '').join('') || '';
    return typeof text === 'string' ? text.trim() : String(text);
  } catch (error) {
    throw getGeminiErrorMessage(error);
  }
}

export async function refinePromptWithGemini(prompt: string): Promise<string> {
  return callGeminiWithInstruction(prompt, 'Refine the following prompt into one professional AI-ready prompt. Return only the optimized prompt:', 900);
}

export async function generateAnswerWithGemini(prompt: string): Promise<string> {
  return callGeminiWithInstruction(prompt, 'Answer the following optimized prompt clearly and completely:', 1800);
}
