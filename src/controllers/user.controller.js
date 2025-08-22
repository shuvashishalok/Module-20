import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

export const updateMe = asyncHandler(async (req, res) => {
  const updates = {};
  const allowed = ['name', 'phoneNumber', 'password'];
  for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];

  if (updates.password && updates.password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!user) return res.status(404).json({ message: 'User not found' });

  Object.assign(user, updates);
  await user.save();

  const publicUser = await User.findById(user._id).select('-password');
  res.json({ user: publicUser, message: 'Profile updated' });
});
