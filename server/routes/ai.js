import express from 'express';
import { generateBio, suggestLinkInfo } from '../controllers/aiController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/ai/bio
router.post('/bio', authMiddleware, generateBio);

// POST /api/ai/suggest-links
router.post('/suggest-links', authMiddleware, suggestLinkInfo);

export default router;
