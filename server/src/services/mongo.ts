import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('Missing MONGODB_URI in server environment');
}

export const mongoClient = new MongoClient(uri);
export const db = mongoClient.db();
