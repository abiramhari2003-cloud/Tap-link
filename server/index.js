import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import Routes
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import linkRoutes from './routes/links.js';
import aiRoutes from './routes/ai.js';

import { apiLimiter } from './middleware/rateLimiter.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files for uploads
// Import path and fileURLToPath natively if needed, or simply use express.static directly with a relative path
app.use('/uploads', express.static('uploads'));

// Apply global rate limiter to API routes
app.use('/api', apiLimiter);

// Initial Route
app.get('/', (req, res) => {
  res.send('Taplink API is running...');
});

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/links', linkRoutes);
app.use('/api/ai', aiRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
