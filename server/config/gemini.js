import { GoogleGenerativeAI } from '@google/generative-ai';
import { env, isGeminiConfigured } from './env.js';

let cachedClient = null;

export function getGeminiClient() {
  if (!isGeminiConfigured()) {
    const error = new Error(
      'AI analysis service is not configured on this server. Set the GEMINI_API_KEY environment variable to enable live Gemini analysis.'
    );
    error.statusCode = 503;
    error.code = 'AI_NOT_CONFIGURED';
    throw error;
  }

  if (!cachedClient) {
    cachedClient = new GoogleGenerativeAI(env.geminiApiKey);
  }
  return cachedClient;
}

export function getGeminiModel(systemInstruction) {
  const client = getGeminiClient();
  const options = { model: env.geminiModel };
  if (systemInstruction) {
    options.systemInstruction = systemInstruction;
  }
  return client.getGenerativeModel(options);
}
