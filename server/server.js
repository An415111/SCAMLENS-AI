import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import { env, isGeminiConfigured } from './config/env.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/healthRoutes.js';
import analyzeRoutes from './routes/analyzeRoutes.js';
import assistantRoutes from './routes/assistantRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust reverse proxies (for accurate rate-limiting IP detection in production)
app.set('trust proxy', 1);

// Security headers (relaxed CSP so Vite bundle, Google Fonts, and Supabase work cleanly)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// CORS configuration
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / curl / server-to-server requests with no Origin header
      if (!origin) return callback(null, true);
      if (env.corsOrigins.includes('*') || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      // In development, allow localhost origins
      if (!env.isProduction && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy.'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Request size limits
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '50kb' }));

// Global rate limit for API routes
app.use('/api', generalLimiter);

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/assistant', assistantRoutes);

// 404 handler for unknown /api/* paths
app.use('/api/*', notFoundHandler);

// Serve built React frontend in production if client/dist exists
const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Centralized error handler
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`[ScamLens AI] Server running on port ${env.port} (${env.nodeEnv})`);
  console.log(
    `[ScamLens AI] Gemini AI: ${
      isGeminiConfigured() ? `configured (${env.geminiModel})` : 'NOT configured (set GEMINI_API_KEY)'
    }`
  );
  if (fs.existsSync(clientDistPath)) {
    console.log(`[ScamLens AI] Serving production client from ${clientDistPath}`);
  }
});
