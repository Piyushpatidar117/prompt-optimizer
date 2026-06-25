import { Router } from 'express';
import { savePromptHistory, getUserPromptHistory, deletePromptHistory } from '../controllers/historyController';

const router = Router();

router.post('/save', savePromptHistory);
router.get('/user/:userId', getUserPromptHistory);
router.delete('/:historyId', deletePromptHistory);

export default router;
