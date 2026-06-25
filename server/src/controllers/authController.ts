import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { db } from '../services/mongo';
import { ObjectId } from 'mongodb';

const users = () => db.collection('users');

export async function registerUser(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const existing = await users().findOne({ email });
  if (existing) {
    return res.status(409).json({ message: 'Email is already registered.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await users().insertOne({ email, passwordHash, createdAt: new Date() });

  return res.status(201).json({ user: { id: result.insertedId, email } });
}

export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = await users().findOne({ email });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  return res.json({ user: { id: (user._id as ObjectId).toHexString(), email: user.email } });
}
