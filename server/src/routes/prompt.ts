import express from 'express';
import { generateAnswer, refinePrompt } from '../controllers/promptController';

const router = express.Router();

router.post('/refine', refinePrompt);
router.post('/generate', generateAnswer);

export default router;
