import { Request, Response } from 'express';
import { GeminiServiceError, generateAnswerWithGemini, refinePromptWithGemini } from '../services/geminiService';

export async function refinePrompt(req: Request, res: Response) {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const improvedPrompt = await refinePromptWithGemini(prompt);
    res.json({ refinedPrompt: improvedPrompt });
  } catch (error) {
    console.error('Gemini error', error);
    if (error instanceof GeminiServiceError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    res.status(500).json({ error: 'Unable to refine prompt. Please check your Gemini configuration.' });
  }
}

export async function generateAnswer(req: Request, res: Response) {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const answer = await generateAnswerWithGemini(prompt);
    res.json({ answer });
  } catch (error) {
    console.error('Gemini error', error);
    if (error instanceof GeminiServiceError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    res.status(500).json({ error: 'Unable to generate an answer. Please check your Gemini configuration.' });
  }
}
