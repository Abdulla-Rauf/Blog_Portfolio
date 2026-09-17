import express from 'express';
import { getTechUpdates, getTechUpdateById, triggerTechSync } from '../controllers/techRadarController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getTechUpdates);
router.get('/:id', getTechUpdateById);

// Protected: Only authenticated administrators can trigger live Gemini AI tech sync
router.post('/sync', protect, triggerTechSync);

export default router;
