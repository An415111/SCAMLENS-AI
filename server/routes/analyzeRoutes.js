import { Router } from 'express';
import {
  analyzeMessage,
  analyzeUrl,
  analyzeEmail,
} from '../controllers/analyzeController.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import { requireJsonBody } from '../middleware/validate.js';

const router = Router();

router.post('/message', aiLimiter, requireJsonBody, analyzeMessage);
router.post('/url', aiLimiter, requireJsonBody, analyzeUrl);
router.post('/email', aiLimiter, requireJsonBody, analyzeEmail);

export default router;
