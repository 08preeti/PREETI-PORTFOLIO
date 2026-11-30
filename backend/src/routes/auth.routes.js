import { Router } from 'express';
import { login, logout, getMe } from '../controllers/auth.controller.js';
import { verifyAdmin } from '../middleware/auth.middleware.js';
import { validateBody, loginSchema } from '../utils/validation.js';

const router = Router();

router.post('/login', validateBody(loginSchema), login);
router.post('/logout', logout);
router.get('/me', verifyAdmin, getMe);

export default router;
