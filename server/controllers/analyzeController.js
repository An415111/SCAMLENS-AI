import { isGeminiConfigured } from '../config/env.js';
import {
  analyzeMessageWithAI,
  analyzeEmailWithAI,
  analyzeUrlWithAI,
} from '../services/geminiService.js';
import { analyzeUrlDeterministically } from '../services/urlAnalyzer.js';
import { sanitizeText } from '../utils/sanitize.js';

export async function analyzeMessage(req, res, next) {
  try {
    const rawMessage = sanitizeText(req.body.message, 8000);
    if (!rawMessage || rawMessage.length < 5) {
      return res.status(400).json({
        error: 'Please enter a message of at least 5 characters to analyze.',
        code: 'INVALID_MESSAGE',
      });
    }

    const analysis = await analyzeMessageWithAI(rawMessage);
    return res.status(200).json({
      success: true,
      analyzedAt: new Date().toISOString(),
      analysis,
    });
  } catch (err) {
    return next(err);
  }
}

export async function analyzeUrl(req, res, next) {
  try {
    const rawUrl = sanitizeText(req.body.url, 2048);
    if (!rawUrl || rawUrl.length < 4) {
      return res.status(400).json({
        error: 'Please enter a valid URL to inspect.',
        code: 'INVALID_URL',
      });
    }

    const technicalAnalysis = analyzeUrlDeterministically(rawUrl);

    if (!isGeminiConfigured()) {
      const warningChecks = technicalAnalysis.technicalChecks.filter(
        (c) => c.status === 'warning'
      );
      return res.status(200).json({
        success: true,
        analyzedAt: new Date().toISOString(),
        aiAvailable: false,
        aiStatusMessage:
          'Deterministic URL structure checks completed. Live Gemini AI explanation is unavailable because GEMINI_API_KEY is not configured on the server.',
        technicalAnalysis,
        analysis: {
          scanType: 'url',
          riskLevel: technicalAnalysis.technicalRiskLevel,
          riskScore: technicalAnalysis.technicalRiskScore,
          summary:
            warningChecks.length > 0
              ? `Technical URL inspection found ${warningChecks.length} structural warning sign${
                  warningChecks.length === 1 ? '' : 's'
                }. AI narrative explanation is currently unavailable.`
              : 'No common structural obfuscation patterns were found in the URL string. This does not verify that the site is safe. AI narrative explanation is currently unavailable.',
          explanation:
            'This summary reflects only deterministic server-side URL parsing checks. Configure GEMINI_API_KEY on the backend to enable additional AI explanations.',
          indicators: warningChecks.map((check) => ({
            title: check.label,
            severity: check.severity,
            evidence: check.evidence,
            explanation: check.detail,
            whyItMatters: check.detail,
            watchOutFor:
              'Avoid entering passwords or payment details unless you independently confirm the registered domain.',
          })),
          positiveIndicators: technicalAnalysis.positiveSignals,
          recommendations: [
            'Verify the registered domain name carefully before opening any link.',
            'Navigate directly to official websites using bookmarks or typing the address yourself.',
            'Do not enter OTPs, passwords, or payment details on links received via unsolicited messages.',
          ],
          disclaimer: technicalAnalysis.verificationNote,
        },
      });
    }

    try {
      const aiAnalysis = await analyzeUrlWithAI(technicalAnalysis);
      return res.status(200).json({
        success: true,
        analyzedAt: new Date().toISOString(),
        aiAvailable: true,
        technicalAnalysis,
        analysis: aiAnalysis,
      });
    } catch (aiError) {
      const warningChecks = technicalAnalysis.technicalChecks.filter(
        (c) => c.status === 'warning'
      );
      return res.status(200).json({
        success: true,
        analyzedAt: new Date().toISOString(),
        aiAvailable: false,
        aiStatusMessage:
          'Deterministic URL structure checks completed, but the AI explanation service was temporarily unavailable.',
        technicalAnalysis,
        analysis: {
          scanType: 'url',
          riskLevel: technicalAnalysis.technicalRiskLevel,
          riskScore: technicalAnalysis.technicalRiskScore,
          summary:
            warningChecks.length > 0
              ? `Technical URL inspection found ${warningChecks.length} structural warning sign${
                  warningChecks.length === 1 ? '' : 's'
                }. AI explanation could not be generated right now.`
              : 'No common structural obfuscation patterns were detected in the URL string. AI explanation could not be generated right now.',
          explanation:
            aiError?.message ||
            'Only deterministic structural checks are shown because the AI explanation service did not respond.',
          indicators: warningChecks.map((check) => ({
            title: check.label,
            severity: check.severity,
            evidence: check.evidence,
            explanation: check.detail,
            whyItMatters: check.detail,
            watchOutFor:
              'Independently verify the destination before opening or signing in.',
          })),
          positiveIndicators: technicalAnalysis.positiveSignals,
          recommendations: [
            'Double-check the registered domain before opening this link.',
            'Avoid opening shortened or unexpected links on devices with banking access.',
            'Use official apps or bookmarked websites instead of message links.',
          ],
          disclaimer: technicalAnalysis.verificationNote,
        },
      });
    }
  } catch (err) {
    return next(err);
  }
}

export async function analyzeEmail(req, res, next) {
  try {
    const content = sanitizeText(req.body.content, 10000);
    const sender = sanitizeText(req.body.sender || '', 240);
    const subject = sanitizeText(req.body.subject || '', 300);

    if (!content || content.length < 10) {
      return res.status(400).json({
        error: 'Please paste an email or job offer of at least 10 characters to analyze.',
        code: 'INVALID_EMAIL_CONTENT',
      });
    }

    const analysis = await analyzeEmailWithAI(content, { sender, subject });
    return res.status(200).json({
      success: true,
      analyzedAt: new Date().toISOString(),
      analysis,
    });
  } catch (err) {
    return next(err);
  }
}
