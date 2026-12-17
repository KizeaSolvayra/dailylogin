import { Router } from 'express';
import { loginWithGoogle, logout } from '../controllers/authController.js';
import { getMe, deleteMe } from '../controllers/meController.js';
import { getProgress } from '../controllers/progressController.js';
import { postCheckin } from '../controllers/checkinController.js';
import { getStatus } from '../controllers/statusController.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { authRateLimiter, checkinRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

router.get('/status', getStatus);

router.post('/auth/google', authRateLimiter, loginWithGoogle);
router.post('/auth/logout', requireAuth, logout);

router.get('/me', requireAuth, getMe);
router.delete('/me', requireAuth, deleteMe);

router.get('/progress', requireAuth, getProgress);
router.post('/checkin', requireAuth, checkinRateLimiter, postCheckin);

export default router;
