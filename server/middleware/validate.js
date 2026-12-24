export function requireJsonBody(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      error: 'Request body must be a valid JSON object.',
      code: 'INVALID_BODY',
    });
  }
  return next();
}
