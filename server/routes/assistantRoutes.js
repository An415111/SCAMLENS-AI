import { Router } from 'express';
import { handleAssistantChat } from '../controllers/assistantController.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import { requireJsonBody } from '../middleware/validate.js';

const router = Router();

router.post('/chat', aiLimiter, requireJsonBody, handleAssistantChat);

export default router;
