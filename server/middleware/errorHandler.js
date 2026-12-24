import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `API endpoint not found: ${req.method} ${req.originalUrl}`,
    code: 'NOT_FOUND',
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  // Handle malformed JSON body
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Invalid JSON payload in request body.',
      code: 'INVALID_JSON',
    });
  }

  // Handle oversized payloads
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'Submitted content exceeds the maximum allowed size.',
      code: 'PAYLOAD_TOO_LARGE',
    });
  }

  const statusCode =
    Number.isInteger(err?.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  let code = err?.code || 'INTERNAL_ERROR';
  let message = err?.message || 'An unexpected server error occurred.';

  // Provide friendlier messages for common upstream Gemini API errors without leaking secrets
  if (statusCode === 500 && /API_KEY|API key|PERMISSION_DENIED/i.test(message)) {
    return res.status(503).json({
      error: 'The Gemini API key configured on the server appears invalid or unauthorized. Please verify GEMINI_API_KEY.',
      code: 'AI_AUTH_ERROR',
    });
  }

  if (statusCode === 500 && /quota|RESOURCE_EXHAUSTED|429/i.test(message)) {
    return res.status(429).json({
      error: 'The AI analysis service is temporarily rate-limited. Please try again shortly.',
      code: 'AI_QUOTA_EXCEEDED',
    });
  }

  if (env.isProduction && statusCode === 500) {
    message = 'An internal error occurred while processing your request. Please try again.';
  }

  return res.status(statusCode).json({
    error: message,
    code,
  });
}
