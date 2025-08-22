import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { getMe, updateMe } from '../controllers/user.controller.js';

const router = Router();

router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);

export default router;
