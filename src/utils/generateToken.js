import jwt from 'jsonwebtoken';

export const signJwt = (payload, options = {}) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    ...options,
  });
};

export const setAuthCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === 'production';
  const name = process.env.COOKIE_NAME || 'token';
  res.cookie(name, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
};

export const clearAuthCookie = (res) => {
  const name = process.env.COOKIE_NAME || 'token';
  res.clearCookie(name, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
  });
};
