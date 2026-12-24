/**
 * Basic server-side input sanitization helpers.
 * Strips null bytes and control characters (preserving tabs/newlines)
 * and trims excessive whitespace without altering meaningful content.
 */
export function sanitizeText(value, maxLength = 10000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\u0000/g, '')
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeLanguage(lang) {
  const allowed = new Set(['en', 'hi', 'mr']);
  const normalized = typeof lang === 'string' ? lang.trim().toLowerCase() : 'en';
  return allowed.has(normalized) ? normalized : 'en';
}

export function sanitizeConversationHistory(history, maxMessages = 12) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-maxMessages)
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      content: sanitizeText(item.content, 2000),
    }));
}
