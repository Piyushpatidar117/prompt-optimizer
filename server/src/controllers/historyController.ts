import { Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { db } from '../services/mongo';

export async function savePromptHistory(req: Request, res: Response) {
  try {
    const { userId, prompt, optimizedPrompt, finalAnswer, mode } = req.body;

    if (!userId || !prompt) {
      return res.status(400).json({ error: 'userId and prompt are required.' });
    }

    const collection = db.collection('promptHistory');
    const result = await collection.insertOne({
      userId: new ObjectId(userId),
      prompt,
      optimizedPrompt: optimizedPrompt || '',
      finalAnswer: finalAnswer || '',
      mode: mode || 'Primer',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.json({ success: true, historyId: result.insertedId });
  } catch (error) {
    console.error('Error saving history:', error);
    res.status(500).json({ error: 'Unable to save prompt history.' });
  }
}

export async function getUserPromptHistory(req: Request, res: Response) {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required.' });
    }

    const collection = db.collection('promptHistory');
    const history = await collection
      .find({ userId: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    res.json({ history });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Unable to fetch prompt history.' });
  }
}

export async function deletePromptHistory(req: Request, res: Response) {
  try {
    const { historyId } = req.params;
    const { userId } = req.body;

    if (!historyId || !userId) {
      return res.status(400).json({ error: 'historyId and userId are required.' });
    }

    const collection = db.collection('promptHistory');
    const result = await collection.deleteOne({
      _id: new ObjectId(historyId),
      userId: new ObjectId(userId)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'History item not found or unauthorized.' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting history:', error);
    res.status(500).json({ error: 'Unable to delete prompt history.' });
  }
}
