import { chatWithAssistant } from '../services/geminiService.js';
import {
  sanitizeText,
  sanitizeLanguage,
  sanitizeConversationHistory,
} from '../utils/sanitize.js';
import { detectMessageLanguage } from '../utils/languageDetector.js';

export async function handleAssistantChat(req, res, next) {
  try {
    const message = sanitizeText(req.body.message, 2500);
    if (!message || message.length < 2) {
      return res.status(400).json({
        error: 'Please type a question before sending.',
        code: 'INVALID_PROMPT',
      });
    }

    const preferredLanguage = sanitizeLanguage(req.body.language);
    const detectedLanguage = detectMessageLanguage(message, preferredLanguage);
    const history = sanitizeConversationHistory(req.body.history, 12);

    const reply = await chatWithAssistant({
      message,
      history,
      language: detectedLanguage,
      preferredLanguage,
    });

    return res.status(200).json({
      success: true,
      language: detectedLanguage,
      preferredLanguage,
      reply,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return next(err);
  }
}
