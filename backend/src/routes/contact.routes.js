import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitContact } from '../controllers/contact.controller.js';
import { validateBody, contactSchema } from '../utils/validation.js';

const router = Router();

// Strict rate limiter for contact form submissions (5 requests per 15 minutes per IP)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact requests from this IP address. Please try again after 15 minutes.',
  },
});

router.post('/', contactLimiter, validateBody(contactSchema), submitContact);

export default router;
