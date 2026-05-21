import express from 'express';
import { getPublicProfile, getMyProfile, updateProfile, uploadAvatar, uploadLinkImage } from '../controllers/profileController.js';
import authMiddleware from '../middleware/authMiddleware.js';

// If multer is used, you would import it here. Let's add basic multer setup
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

const router = express.Router();

// GET /api/profile/me - Protected
router.get('/me', authMiddleware, getMyProfile);

// PUT /api/profile/me - Protected
router.put('/me', authMiddleware, updateProfile);

// POST /api/profile/avatar - Protected
router.post('/avatar', [authMiddleware, upload.single('avatar')], uploadAvatar);

// POST /api/profile/link-image - Protected
router.post('/link-image', [authMiddleware, upload.single('image')], uploadLinkImage);

// GET /api/profile/:username - Public
router.get('/:username', getPublicProfile);

export default router;
