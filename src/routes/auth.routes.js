import { Router } from 'express';
import { register, login, logout } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';
import { getMe, updateMe } from '../controllers/user.controller.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);

export default router;
