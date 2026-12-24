const VALID_RISK_LEVELS = new Set(['low', 'medium', 'high', 'critical']);
const VALID_SCAN_TYPES = new Set(['message', 'url', 'email']);

export function normalizeRiskLevel(level, score) {
  const lower = typeof level === 'string' ? level.trim().toLowerCase() : '';
  if (VALID_RISK_LEVELS.has(lower)) return lower;
  if (score >= 80) return 'critical';
  if (score >= 55) return 'high';
  if (score >= 30) return 'medium';
  return 'low';
}

export function clampScore(value, fallback = 50) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function normalizeIndicatorArray(items) {
  if (!Array.isArray(items)) return [];
  return items
    .slice(0, 12)
    .map((item) => {
      if (typeof item === 'string') {
        return {
          title: item.slice(0, 120),
          evidence: '',
          explanation: item.slice(0, 500),
          severity: 'medium',
          whyItMatters: '',
          watchOutFor: '',
        };
      }
      if (!item || typeof item !== 'object') return null;
      const severity = ['low', 'medium', 'high', 'critical'].includes(
        String(item.severity || '').toLowerCase()
      )
        ? String(item.severity).toLowerCase()
        : 'medium';
      return {
        title: String(item.title || 'Potential Warning Sign').slice(0, 140),
        evidence: String(item.evidence || '').slice(0, 320),
        explanation: String(item.explanation || '').slice(0, 700),
        whyItMatters: String(item.whyItMatters || item.explanation || '').slice(0, 500),
        watchOutFor: String(item.watchOutFor || '').slice(0, 400),
        severity,
      };
    })
    .filter(Boolean);
}

function normalizeStringArray(items, max = 10, maxLen = 360) {
  if (!Array.isArray(items)) return [];
  return items
    .slice(0, max)
    .map((item) => (typeof item === 'string' ? item.trim().slice(0, maxLen) : ''))
    .filter(Boolean);
}

/**
 * Validates and normalizes AI JSON responses into ScamLens AI's consistent contract.
 */
export function validateAnalysisResponse(raw, scanType) {
  const safeType = VALID_SCAN_TYPES.has(scanType) ? scanType : 'message';
  const obj = raw && typeof raw === 'object' ? raw : {};

  const riskScore = clampScore(obj.riskScore, 50);
  const riskLevel = normalizeRiskLevel(obj.riskLevel, riskScore);

  const result = {
    scanType: safeType,
    riskLevel,
    riskScore,
    summary:
      typeof obj.summary === 'string' && obj.summary.trim()
        ? obj.summary.trim().slice(0, 600)
        : 'Analysis completed. Review the indicators and safety recommendations below.',
    explanation:
      typeof obj.explanation === 'string' && obj.explanation.trim()
        ? obj.explanation.trim().slice(0, 2000)
        : typeof obj.summary === 'string'
        ? obj.summary.trim().slice(0, 600)
        : '',
    indicators: normalizeIndicatorArray(obj.indicators),
    positiveIndicators: normalizeStringArray(obj.positiveIndicators, 8, 280),
    recommendations: normalizeStringArray(obj.recommendations, 8, 320),
    disclaimer:
      'This is an AI-generated heuristic assessment and is not a verified probability of fraud or a definitive determination. Absence of warning signs does not guarantee safety.',
  };

  if (result.recommendations.length === 0) {
    result.recommendations = [
      'Avoid clicking unexpected links or downloading unfamiliar attachments.',
      'Never share OTPs, passwords, PINs, or banking credentials.',
      'Independently verify the sender using official contact details.',
    ];
  }

  if (safeType === 'email') {
    result.recruiterQuestions = normalizeStringArray(obj.recruiterQuestions, 8, 300);
    result.offerVerificationChecklist = normalizeStringArray(
      obj.offerVerificationChecklist,
      8,
      300
    );
  }

  return result;
}

/**
 * Safely parses JSON from Gemini output, handling optional markdown fences.
 */
export function extractJsonFromText(text) {
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('AI returned an empty response.');
  }

  const trimmed = text.trim();

  // Direct parse
  try {
    return JSON.parse(trimmed);
  } catch {
    // Strip markdown code fences if present
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    try {
      return JSON.parse(fenceMatch[1].trim());
    } catch {
      // Fall through to brace extraction
    }
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
  }

  throw new Error('Unable to parse structured JSON from AI response.');
}
