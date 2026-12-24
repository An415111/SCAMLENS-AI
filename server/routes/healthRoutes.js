import { Router } from 'express';
import { env, isGeminiConfigured } from '../config/env.js';

const router = Router();

router.get('/', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'ScamLens AI API',
    environment: env.nodeEnv,
    aiConfigured: isGeminiConfigured(),
    model: isGeminiConfigured() ? env.geminiModel : null,
    timestamp: new Date().toISOString(),
  });
});

export default router;
