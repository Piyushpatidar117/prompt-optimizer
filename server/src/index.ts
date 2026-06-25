import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import promptRouter from './routes/prompt';
import authRouter from './routes/auth';
import historyRouter from './routes/history';
import { mongoClient } from './services/mongo';

dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/prompt', promptRouter);
app.use('/api/history', historyRouter);

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', service: 'Prompt Genie API' });
});

async function start() {
  await mongoClient.connect();
  app.listen(port, () => {
    console.log(`Prompt Genie backend listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
