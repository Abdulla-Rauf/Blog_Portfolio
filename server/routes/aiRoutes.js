import express from 'express';
import { chatWithAI, summarizeArticle, getBio } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', chatWithAI);
router.post('/summarize', summarizeArticle);
router.get('/bio', getBio);

export default router;
