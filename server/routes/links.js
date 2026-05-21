import express from 'express';
import { trackClick, getAnalytics } from '../controllers/linkController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/links/:linkId/click
router.post('/:linkId/click', trackClick);

// GET /api/links/analytics
router.get('/analytics', authMiddleware, getAnalytics);

export default router;
