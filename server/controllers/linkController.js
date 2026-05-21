import Link from '../models/Link.js';
import Profile from '../models/Profile.js';

export const trackClick = async (req, res) => {
  try {
    const { linkId } = req.params;
    const { username } = req.body; // Pass username to find profile quickly
    
    let profile;
    if (username) {
        profile = await Profile.findOne({ username });
    } else {
        // Fallback logic could be finding by looking inside bento items, which is slow but possible
        profile = await Profile.findOne({ 'bento.id': linkId });
    }

    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    
    // Update analytics totalClicks
    profile.analytics.totalClicks += 1;
    await profile.save();

    // Log the click
    const click = new Link({
      profileId: profile._id,
      linkId,
      userAgent: req.headers['user-agent'],
      country: req.headers['cf-ipcountry'] || 'Unknown' // Cloudflare header example
    });
    
    await click.save();

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    const totalClicks = profile.analytics.totalClicks;
    
    // Aggregate clicks per link
    const linkStats = await Link.aggregate([
      { $match: { profileId: profile._id } },
      { $group: { _id: '$linkId', clicks: { $sum: 1 } } }
    ]);

    res.json({ totalClicks, linkStats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
