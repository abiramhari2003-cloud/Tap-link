import mongoose from 'mongoose';

const bentoItemSchema = new mongoose.Schema({
  id: { type: String, required: true }, // uuid
  type: { type: String, enum: ['link', 'social', 'text', 'ai-badge'], required: true },
  title: { type: String },
  url: { type: String },
  icon: { type: String }, // lucide icon name
  size: { type: String, enum: ['1x1', '2x1', '1x2', '2x2'], default: '1x1' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
});

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  username: {
    // keeping a copy for fast URL lookups
    type: String,
    required: true,
    unique: true
  },
  displayName: { type: String, default: '' },
  bio: { type: String, default: '' },
  avatarUrl: { type: String, default: '' },
  theme: {
    bg: { type: String, default: 'Midnight' },
    bgValue: { type: String, default: 'radial-gradient(ellipse at top, #111827 0%, #0a0e12 80%)' },
    accent: { type: String, default: '#00f5ff' },
    font: { type: String, default: 'font-sans' },
    cardStyle: { type: String, enum: ['glass', 'solid_dark', 'solid_light', 'wireframe'], default: 'glass' }
  },
  bento: [bentoItemSchema],
  analytics: {
    totalClicks: { type: Number, default: 0 }
  },
  isPublic: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Profile', profileSchema);
