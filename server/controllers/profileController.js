import Profile from '../models/Profile.js';
import User from '../models/User.js';

export const getPublicProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const profile = await Profile.findOne({ username, isPublic: true })
      .select('-__v -createdAt -updatedAt');
      
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.id });
    
    if (!profile) {
      const dbUser = await User.findById(req.user.id);
      // Auto-create a default profile if not exists
      profile = new Profile({
        userId: req.user.id,
        username: dbUser.username,
        displayName: '@' + dbUser.username,
        bento: []
      });
      await profile.save();
    } else if (!profile.username || profile.username === 'undefined' || profile.displayName === '@undefined') {
      const dbUser = await User.findById(req.user.id);
      if (!profile.username || profile.username === 'undefined') profile.username = dbUser.username;
      if (profile.displayName === '@undefined') profile.displayName = '@' + dbUser.username;
      await profile.save();
    }
    
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { displayName, bio, theme, bento, isPublic } = req.body;
    
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    if (displayName !== undefined) profile.displayName = displayName;
    if (bio !== undefined) profile.bio = bio;
    if (theme) profile.theme = { ...profile.theme, ...theme };
    if (bento) profile.bento = bento;
    if (isPublic !== undefined) profile.isPublic = isPublic;

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadAvatar = async (req, res) => {
  // Assuming multer middleware handles the file
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    
    // Simplistic local url for now
    const avatarUrl = `/uploads/${req.file.filename}`;
    
    let profile = await Profile.findOne({ userId: req.user.id });
    if (profile) {
      profile.avatarUrl = avatarUrl;
      await profile.save();
    }
    
    res.json({ avatarUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const uploadLinkImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    
    // Simplistic local url for now
    const imageUrl = `/uploads/${req.file.filename}`;
    
    // Unlike avatar, we just return the URL so the frontend can dispatch an update.
    // The link items are saved as part of the bento array when the user clicks 'Publish'.
    res.json({ imageUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
