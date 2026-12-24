const DEVANAGARI_REGEX = /[\u0900-\u097F]/;
const LATIN_LETTER_REGEX = /[A-Za-z]/;
const MARATHI_LLA_REGEX = /[\u0933]/g; // 'ळ' — common in Marathi, virtually unused in modern standard Hindi

const HINDI_DEVANAGARI_WORDS = new Set([
  'है',
  'हैं',
  'हूँ',
  'हूं',
  'था',
  'थी',
  'थे',
  'नहीं',
  'नही',
  'मैं',
  'मैंने',
  'मेरा',
  'मेरी',
  'मेरे',
  'मुझे',
  'मुझसे',
  'मुझको',
  'आप',
  'आपका',
  'आपकी',
  'आपके',
  'आपको',
  'क्या',
  'कैसे',
  'कैसा',
  'कैसी',
  'क्यों',
  'कब',
  'कहाँ',
  'कहां',
  'करना',
  'करनी',
  'करने',
  'करें',
  'करूँ',
  'करूं',
  'करो',
  'चाहिए',
  'कोई',
  'माँग',
  'मांग',
  'माँगता',
  'मांगता',
  'रहा',
  'रही',
  'रहे',
  'नकली',
  'संदिग्ध',
  'धोखाधड़ी',
  'धोखा',
  'मिली',
  'मिला',
  'मिले',
  'कृपया',
  'बताएं',
  'बताएँ',
  'बताइए',
  'बताओ',
  'समझाएं',
  'समझाएँ',
  'समझाइए',
  'सकता',
  'सकती',
  'सकते',
  'में',
  'और',
  'अगर',
  'हुआ',
  'हुई',
  'हुए',
  'का',
  'की',
  'के',
  'को',
  'से',
  'ने',
  'पर',
  'यह',
  'वह',
  'ये',
  'वे',
  'इसके',
  'उसके',
  'अपने',
  'अपना',
  'अपनी',
  'पैसा',
  'पैसे',
  'बैंक',
  'सुरक्षित',
  'रिपोर्ट',
  'शिकायत',
]);

const MARATHI_DEVANAGARI_WORDS = new Set([
  'आहे',
  'आहेत',
  'नाही',
  'नाहीत',
  'माझा',
  'माझी',
  'माझे',
  'माझ्या',
  'मला',
  'माझ्याकडून',
  'तुम्ही',
  'तुम्हाला',
  'तुमचा',
  'तुमची',
  'तुमचे',
  'तुमच्या',
  'करावे',
  'करावी',
  'करावा',
  'करू',
  'करूया',
  'करतात',
  'कसे',
  'कशी',
  'कसा',
  'काय',
  'कोणीतरी',
  'कोणी',
  'कोणत्या',
  'बनावट',
  'संशयास्पद',
  'फसवणूक',
  'फसवणुकीची',
  'फसवणुकीचे',
  'फसवणुकीचा',
  'फसवणुकीपासून',
  'तक्रार',
  'भारतात',
  'आली',
  'आले',
  'आला',
  'झाले',
  'झाला',
  'झाली',
  'पाहिजे',
  'नका',
  'नको',
  'वाटते',
  'वाटतो',
  'ओळखावी',
  'ओळखावे',
  'ओळखा',
  'विनंती',
  'सुरक्षिततेबद्दल',
  'सुरक्षितता',
  'सुरक्षित',
  'बद्दल',
  'मी',
  'आपण',
  'आणि',
  'किंवा',
  'म्हणजे',
  'देऊ',
  'घेऊ',
  'असेल',
  'असते',
  'असतो',
  'असतात',
  'असल्यास',
  'सांगा',
  'सांगू',
  'घ्या',
  'माहित',
  'येते',
  'येतो',
  'येईल',
  'द्या',
  'ते',
  'हे',
  'त्याच्या',
  'त्याची',
  'त्याचे',
  'मागत',
  'आर्थिक',
  'पैसे',
  'कळवा',
]);

// Strictly stronger Marathi/Hindi tie-breakers (unique grammar words)
const STRONG_MARATHI_WORDS = new Set([
  'आहे',
  'आहेत',
  'नाही',
  'नाहीत',
  'माझा',
  'माझी',
  'माझे',
  'माझ्या',
  'मला',
  'तुम्ही',
  'तुम्हाला',
  'तुमचा',
  'तुमची',
  'तुमचे',
  'करावे',
  'करावी',
  'कसे',
  'कशी',
  'काय',
  'कोणीतरी',
  'बनावट',
  'फसवणूक',
  'फसवणुकीची',
  'तक्रार',
  'भारतात',
  'पाहिजे',
  'नका',
  'ओळखावी',
  'आणि',
  'किंवा',
  'म्हणजे',
  'विनंती',
  'सुरक्षिततेबद्दल',
]);

const STRONG_HINDI_WORDS = new Set([
  'है',
  'हैं',
  'हूँ',
  'हूं',
  'नहीं',
  'मैं',
  'मेरा',
  'मेरी',
  'मेरे',
  'मुझे',
  'आपका',
  'आपकी',
  'आपके',
  'क्या',
  'कैसे',
  'करना',
  'करनी',
  'करें',
  'चाहिए',
  'कोई',
  'रहा',
  'रही',
  'रहे',
  'नकली',
  'धोखाधड़ी',
  'धोखा',
  'कृपया',
  'बताएं',
  'बताइए',
  'सकता',
  'सकती',
  'सकते',
  'में',
  'और',
  'अगर',
  'हुआ',
  'हुई',
]);

const ROMAN_HINDI_WORDS = new Set([
  'mera',
  'meri',
  'mere',
  'mujhe',
  'mujhse',
  'mujhko',
  'aapka',
  'aapki',
  'aapke',
  'aapko',
  'kya',
  'kaise',
  'kaisa',
  'kaisi',
  'kyun',
  'kyu',
  'karna',
  'karni',
  'karne',
  'karo',
  'karein',
  'karun',
  'chahiye',
  'chahie',
  'koi',
  'maang',
  'mang',
  'raha',
  'rahi',
  'rahe',
  'nakli',
  'dhokha',
  'dhokhadhadi',
  'paisa',
  'paise',
  'batao',
  'bataiye',
  'bataye',
  'nahi',
  'nahin',
  'hai',
  'hain',
  'sakta',
  'sakti',
  'sakte',
  'samjhao',
  'samjhaiye',
  'bachao',
  'mein',
  'hoon',
  'hun',
  'kripya',
  'shikayat',
  'bhej',
  'bheja',
  'aaya',
  'aayi',
  'mila',
  'mili',
  'mile',
  'kisi',
  'apna',
  'apni',
  'apne',
  'kar',
  'rha',
  'rhi',
  'rhe',
]);

const ROMAN_MARATHI_WORDS = new Set([
  'mala',
  'majha',
  'majhi',
  'majhe',
  'majhya',
  'mazha',
  'mazhi',
  'mazhe',
  'tumhi',
  'tumhala',
  'tumcha',
  'tumchi',
  'tumche',
  'tumchya',
  'ahe',
  'aahe',
  'ahet',
  'aahet',
  'karave',
  'karavi',
  'karava',
  'karu',
  'kase',
  'kashi',
  'kasa',
  'kay',
  'konitari',
  'koni',
  'banavat',
  'phasavnuk',
  'fasavnuk',
  'takrar',
  'naka',
  'nako',
  'pahije',
  'mhanje',
  'aani',
  'ani',
  'sanga',
  'olakhave',
  'olakhavi',
  'olakha',
  'bharatat',
  'vatte',
  'jhal',
  'jhala',
  'jhali',
  'jhale',
  'nahit',
  'aala',
  'aali',
  'aale',
  'magat',
  'vinanti',
]);

const SAFETY_ACRONYMS = new Set([
  'otp',
  'upi',
  'url',
  'kyc',
  'pin',
  'cvv',
  'atm',
  'pan',
  'pdf',
  'sms',
  'qr',
  'sim',
  'ifsc',
  'emi',
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[\s.,!?;:'"()[\]{}<>/\\|—–\-।॥_@#%^&*+=~`]+/u)
    .filter(Boolean);
}

function detectExplicitLanguageRequest(text) {
  const lower = String(text || '').toLowerCase();

  // English requests like "reply in Hindi", "answer in Marathi", "explain in English"
  const englishMatch = lower.match(
    /(?:reply|respond|answer|explain|write|speak|tell\s+me|translate|give(?:\s+me)?\s+(?:the\s+)?(?:answer|response|reply))\s+(?:to\s+me\s+)?in\s+(hindi|marathi|english)\b/
  );
  if (englishMatch) {
    const lang = englishMatch[1];
    if (lang === 'hindi') return 'hi';
    if (lang === 'marathi') return 'mr';
    if (lang === 'english') return 'en';
  }

  // Trailing request like "... in Hindi please" or "... in Marathi?"
  const trailingMatch = lower.match(/\bin\s+(hindi|marathi|english)(?:\s+please)?[\s.?!]*$/);
  if (trailingMatch) {
    const lang = trailingMatch[1];
    if (lang === 'hindi') return 'hi';
    if (lang === 'marathi') return 'mr';
    if (lang === 'english') return 'en';
  }

  // Native-script / Romanized explicit requests
  if (/(?:हिंदी|हिन्दी)\s*में|hindi\s*(?:mein|me|madhe)/i.test(lower)) return 'hi';
  if (/मराठीत|मराठी\s*मध्ये|marathi\s*(?:madhe|mein|me)/i.test(lower)) return 'mr';
  if (/इंग्रजीत|अंग्रेज़ी\s*में|अंग्रेजी\s*में|english\s*(?:mein|me|madhe)/i.test(lower)) return 'en';

  return null;
}

/**
 * Detects the language of the user's latest message ('en' | 'hi' | 'mr').
 * Returns { language, script, source } so the backend can guide Gemini accurately
 * without ever forcing English when the user writes in Hindi or Marathi.
 */
export function detectMessageLanguageDetails(message, preferredLanguage = 'en') {
  const safePreferred = ['en', 'hi', 'mr'].includes(preferredLanguage)
    ? preferredLanguage
    : 'en';
  const text = String(message || '').trim();

  if (!text) {
    return { language: safePreferred, script: 'unknown', source: 'preferred' };
  }

  // 1. Explicit request by the user takes highest priority
  const explicit = detectExplicitLanguageRequest(text);
  if (explicit) {
    return {
      language: explicit,
      script: DEVANAGARI_REGEX.test(text) ? 'devanagari' : 'latin',
      source: 'explicit_request',
    };
  }

  const tokens = tokenize(text);

  // 2. Devanagari script present — clearly Hindi or Marathi (never English)
  if (DEVANAGARI_REGEX.test(text)) {
    let hiScore = 0;
    let mrScore = 0;

    const llaMatches = text.match(MARATHI_LLA_REGEX);
    if (llaMatches) {
      mrScore += Math.min(llaMatches.length * 3, 9);
    }

    for (const token of tokens) {
      if (STRONG_MARATHI_WORDS.has(token)) mrScore += 2.5;
      else if (MARATHI_DEVANAGARI_WORDS.has(token)) mrScore += 1;

      if (STRONG_HINDI_WORDS.has(token)) hiScore += 2.5;
      else if (HINDI_DEVANAGARI_WORDS.has(token)) hiScore += 1;
    }

    // Marathi postposition/ending cues when still close
    if (/(?:ची|चे|च्या|ला|मध्ये|बद्दल|तून|पासून)$/.test(text)) {
      mrScore += 0.5;
    }

    if (mrScore > hiScore) {
      return { language: 'mr', script: 'devanagari', source: 'detected' };
    }
    if (hiScore > mrScore) {
      return { language: 'hi', script: 'devanagari', source: 'detected' };
    }

    // Tied Devanagari (e.g., very short phrase) — respect Hindi/Marathi UI preference, else default Hindi
    return {
      language: safePreferred === 'mr' ? 'mr' : 'hi',
      script: 'devanagari',
      source: 'detected',
    };
  }

  // 3. Latin-script input: check for strong Romanized Hindi / Marathi signals
  if (LATIN_LETTER_REGEX.test(text)) {
    const nonAcronymTokens = tokens.filter((t) => LATIN_LETTER_REGEX.test(t) && !SAFETY_ACRONYMS.has(t));

    // If the user sent only an acronym (e.g., "OTP?" or "UPI KYC"), defer to UI preference
    if (nonAcronymTokens.length === 0) {
      return { language: safePreferred, script: 'latin', source: 'preferred' };
    }

    let romanHi = 0;
    let romanMr = 0;
    const seenHi = new Set();
    const seenMr = new Set();

    for (const token of nonAcronymTokens) {
      if (ROMAN_HINDI_WORDS.has(token) && !seenHi.has(token)) {
        seenHi.add(token);
        romanHi += 1;
      }
      if (ROMAN_MARATHI_WORDS.has(token) && !seenMr.has(token)) {
        seenMr.add(token);
        romanMr += 1;
      }
    }

    if (romanMr >= 2 && romanMr > romanHi) {
      return { language: 'mr', script: 'romanized', source: 'detected' };
    }
    if (romanHi >= 2 && romanHi > romanMr) {
      return { language: 'hi', script: 'romanized', source: 'detected' };
    }

    // Clearly English text
    return { language: 'en', script: 'latin', source: 'detected' };
  }

  // 4. Symbols / digits only — fall back to preferred language
  return { language: safePreferred, script: 'unknown', source: 'preferred' };
}

export function detectMessageLanguage(message, preferredLanguage = 'en') {
  return detectMessageLanguageDetails(message, preferredLanguage).language;
}
