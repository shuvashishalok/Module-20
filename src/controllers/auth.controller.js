import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signJwt, setAuthCookie, clearAuthCookie } from '../utils/generateToken.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phoneNumber } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'name, email, password are required' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, phoneNumber });
  const token = signJwt({ id: user._id });
  setAuthCookie(res, token);

  res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email, phoneNumber: user.phoneNumber },
    message: 'Registered successfully',
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

  const user = await User.findOne({ email }).select('+password');
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await user.matchPassword(password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signJwt({ id: user._id });
  setAuthCookie(res, token);

  res.json({
    user: { id: user._id, name: user.name, email: user.email, phoneNumber: user.phoneNumber },
    message: 'Logged in successfully',
  });
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
});
