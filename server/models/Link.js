import mongoose from 'mongoose';

const linkSchema = new mongoose.Schema({
  profileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile',
    required: true
  },
  linkId: {
    type: String, // the id of the bento item
    required: true
  },
  clickedAt: {
    type: Date,
    default: Date.now
  },
  userAgent: String,
  country: String
});

// Create index for fast analytics grouping
linkSchema.index({ profileId: 1, clickedAt: -1 });

export default mongoose.model('Link', linkSchema);
