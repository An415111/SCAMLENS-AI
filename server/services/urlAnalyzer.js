const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'rebrand.ly',
  'cutt.ly',
  'shorturl.at',
  'rb.gy',
  'tiny.cc',
  's.id',
  'linktr.ee',
  'bl.ink',
  'clk.sh',
  'shorte.st',
  'v.gd',
]);

const SUSPICIOUS_TLDS = new Set([
  'zip',
  'mov',
  'xyz',
  'top',
  'click',
  'link',
  'work',
  'rest',
  'gq',
  'ml',
  'tk',
  'cf',
  'ga',
  'support',
  'online',
  'site',
  'club',
  'buzz',
  'cam',
  'fit',
  'loan',
  'win',
  'bid',
]);

const BRAND_TOKENS = [
  'paypal',
  'google',
  'amazon',
  'apple',
  'microsoft',
  'netflix',
  'instagram',
  'facebook',
  'whatsapp',
  'telegram',
  'linkedin',
  'hdfc',
  'icici',
  'sbi',
  'axisbank',
  'kotak',
  'paytm',
  'phonepe',
  'gpay',
  'upi',
  'flipkart',
  'fedex',
  'dhl',
  'usps',
  'indiapost',
  'incometax',
  'digilocker',
  'irctc',
];

const PHISHING_KEYWORDS = [
  'login',
  'signin',
  'verify',
  'verification',
  'secure',
  'security',
  'account',
  'update',
  'confirm',
  'suspend',
  'blocked',
  'unlock',
  'kyc',
  'reward',
  'prize',
  'claim',
  'bonus',
  'refund',
  'wallet',
  'banking',
  'password',
  'otp',
  'payment',
  'urgent',
  'free',
  'gift',
  'job-offer',
];

function isIpv4(hostname) {
  const parts = hostname.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    const n = Number(part);
    return n >= 0 && n <= 255;
  });
}

function isIpv6(hostname) {
  return hostname.startsWith('[') && hostname.endsWith(']') && hostname.includes(':');
}

function getRegisteredDomainParts(hostname) {
  const labels = hostname.toLowerCase().split('.').filter(Boolean);
  if (labels.length < 2) {
    return {
      tld: '',
      domain: hostname.toLowerCase(),
      subdomains: [],
      subdomainDepth: 0,
    };
  }

  // Handle common two-part public suffixes conservatively (e.g., co.in, co.uk, com.au)
  const lastTwo = labels.slice(-2).join('.');
  const twoPartSuffixes = new Set([
    'co.in',
    'net.in',
    'org.in',
    'gov.in',
    'ac.in',
    'edu.in',
    'co.uk',
    'org.uk',
    'gov.uk',
    'com.au',
    'co.jp',
  ]);

  if (labels.length >= 3 && twoPartSuffixes.has(lastTwo)) {
    const domain = labels.slice(-3).join('.');
    const subdomains = labels.slice(0, -3);
    return { tld: lastTwo, domain, subdomains, subdomainDepth: subdomains.length };
  }

  const tld = labels[labels.length - 1];
  const domain = labels.slice(-2).join('.');
  const subdomains = labels.slice(0, -2);
  return { tld, domain, subdomains, subdomainDepth: subdomains.length };
}

/**
 * Deterministic, offline URL parser & structural risk inspector.
 * NEVER visits, resolves DNS for, or fetches the submitted URL.
 */
export function analyzeUrlDeterministically(rawInput) {
  const trimmed = String(rawInput || '').trim();
  const hadExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const candidate = hadExplicitScheme ? trimmed : `http://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    const err = new Error(
      'Please enter a valid URL (for example, https://example.com or example.com/login).'
    );
    err.statusCode = 400;
    throw err;
  }

  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== 'http:' && protocol !== 'https:') {
    const err = new Error('Only http:// and https:// URLs can be analyzed.');
    err.statusCode = 400;
    throw err;
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || (!hostname.includes('.') && !isIpv6(hostname) && hostname !== 'localhost')) {
    const err = new Error('The URL does not contain a valid domain name.');
    err.statusCode = 400;
    throw err;
  }

  const { tld, domain, subdomains, subdomainDepth } = getRegisteredDomainParts(hostname);
  const usesHttps = hadExplicitScheme ? protocol === 'https:' : false;
  const fullPathAndQuery = `${parsed.pathname}${parsed.search}${parsed.hash}`.toLowerCase();
  const checks = [];
  const positiveSignals = [];
  let heuristicScore = 0;

  const addCheck = (id, label, severity, points, evidence, detail) => {
    heuristicScore += points;
    checks.push({
      id,
      label,
      status: 'warning',
      severity,
      evidence,
      detail,
    });
  };

  // 1. HTTPS check
  if (!hadExplicitScheme) {
    addCheck(
      'missing_scheme',
      'No protocol specified',
      'low',
      6,
      trimmed.slice(0, 80),
      'The submitted text did not specify https:// or http://, so transport encryption cannot be confirmed from the input.'
    );
  } else if (protocol === 'http:') {
    addCheck(
      'no_https',
      'Uses unencrypted HTTP',
      'medium',
      18,
      'http://',
      'This URL uses HTTP instead of HTTPS. Data sent over HTTP is not encrypted in transit.'
    );
  } else {
    positiveSignals.push('Uses HTTPS scheme (note: phishing sites can also use HTTPS).');
    checks.push({
      id: 'https_present',
      label: 'Uses HTTPS scheme',
      status: 'pass',
      severity: 'low',
      evidence: 'https://',
      detail: 'The URL string begins with https://, which encrypts connections if supported by the server. HTTPS alone does not prove a site is trustworthy.',
    });
  }

  // 2. IP address host
  if (isIpv4(hostname) || isIpv6(hostname)) {
    addCheck(
      'ip_address_host',
      'Uses an IP address instead of a domain name',
      'high',
      30,
      hostname,
      'Legitimate consumer services rarely ask users to sign in or pay using a raw IP address.'
    );
  }

  // 3. @ credential obfuscation
  if (trimmed.includes('@') || parsed.username || parsed.password) {
    addCheck(
      'at_symbol_trick',
      'Contains "@" symbol / embedded user info',
      'critical',
      45,
      parsed.username ? `${parsed.username}@${hostname}` : '@',
      'Attackers use "@" in URLs to make the first part look like a familiar site while browsers actually navigate to the host after "@".'
    );
  }

  // 4. URL shortener
  if (URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(domain)) {
    addCheck(
      'url_shortener',
      'Uses a URL shortening service',
      'medium',
      28,
      hostname,
      'Shortened links hide the true destination domain. ScamLens AI does not follow or expand untrusted shortened links automatically.'
    );
  }

  // 5. Punycode / IDN homograph check
  if (hostname.includes('xn--')) {
    addCheck(
      'punycode_domain',
      'Uses punycode (internationalized) characters',
      'high',
      28,
      hostname,
      'Punycode domains (xn--) can sometimes be used in lookalike attacks that imitate well-known brands visually.'
    );
  }

  // 6. Non-ASCII / unusual characters
  if (/[^\x20-\x7E]/.test(trimmed)) {
    addCheck(
      'non_ascii_chars',
      'Contains non-ASCII characters',
      'high',
      22,
      trimmed.slice(0, 80),
      'Non-ASCII or homoglyph characters can mimic standard Latin letters to disguise a domain.'
    );
  }

  // 7. Excessive subdomain depth
  if (subdomainDepth >= 3) {
    addCheck(
      'excessive_subdomains',
      'Unusually deep subdomain chain',
      'high',
      22,
      subdomains.join('.'),
      `This URL has ${subdomainDepth} subdomain levels before "${domain}". Phishing links often bury a real domain after reassuring-looking subdomains.`
    );
  } else if (subdomainDepth === 2) {
    addCheck(
      'multiple_subdomains',
      'Multiple subdomains present',
      'low',
      8,
      subdomains.join('.'),
      `Always verify the main registered domain ("${domain}"), not just the prefix before it.`
    );
  }

  // 8. Brand token in subdomain or non-official domain lookalike
  const subdomainStr = subdomains.join('.');
  const matchedBrandInSub = BRAND_TOKENS.find((brand) => subdomainStr.includes(brand));
  if (matchedBrandInSub) {
    addCheck(
      'brand_in_subdomain',
      'Well-known brand name appears in subdomain',
      'high',
      26,
      `${subdomainStr}.${domain}`,
      `The token "${matchedBrandInSub}" appears in the subdomain, while the actual registered domain is "${domain}". This is a classic misleading subdomain pattern.`
    );
  }

  const domainBase = domain.split('.')[0] || '';
  const matchedBrandHyphen = BRAND_TOKENS.find(
    (brand) => domainBase.includes(brand) && domainBase !== brand && (domainBase.includes('-') || /\d/.test(domainBase))
  );
  if (matchedBrandHyphen && !matchedBrandInSub) {
    addCheck(
      'lookalike_domain',
      'Possible brand lookalike pattern in domain',
      'high',
      25,
      domain,
      `The registered domain "${domain}" combines a recognizable brand term ("${matchedBrandHyphen}") with extra words, hyphens, or digits.`
    );
  }

  // 9. Digit substitutions in domain (e.g., paypa1, g00gle)
  const leetPatterns = [
    { regex: /paypa1|p4ypal/i, brand: 'paypal' },
    { regex: /g00gle|go0gle|g0ogle/i, brand: 'google' },
    { regex: /amaz0n|arnazon/i, brand: 'amazon' },
    { regex: /micr0soft|m1crosoft/i, brand: 'microsoft' },
    { regex: /app1e/i, brand: 'apple' },
    { regex: /faceb00k/i, brand: 'facebook' },
    { regex: /netfl1x/i, brand: 'netflix' },
    { regex: /hdfcb4nk|sb1-/i, brand: 'banking' },
  ];
  const matchedLeet = leetPatterns.find((p) => p.regex.test(domain));
  if (matchedLeet) {
    addCheck(
      'character_substitution',
      'Possible character-substitution lookalike domain',
      'critical',
      35,
      domain,
      `The domain "${domain}" appears to substitute digits or similar glyphs resembling "${matchedLeet.brand}".`
    );
  }

  // 10. Suspicious TLD
  if (tld && SUSPICIOUS_TLDS.has(tld)) {
    addCheck(
      'suspicious_tld',
      `Uses a commonly abused TLD (.${tld})`,
      'medium',
      14,
      `.${tld}`,
      `While legitimate sites can use ".${tld}", it is also frequently seen in low-cost disposable scam domains.`
    );
  }

  // 11. Non-standard port
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    addCheck(
      'non_standard_port',
      'Uses a non-standard port number',
      'medium',
      16,
      `:${parsed.port}`,
      `Standard websites almost always use default web ports rather than ":${parsed.port}".`
    );
  }

  // 12. Excessive hyphens or length
  const hyphenCount = (domain.match(/-/g) || []).length;
  if (hyphenCount >= 3) {
    addCheck(
      'many_hyphens',
      'Domain contains many hyphens',
      'medium',
      14,
      domain,
      `The registered domain contains ${hyphenCount} hyphens, which is uncommon for established organizations.`
    );
  }

  if (trimmed.length > 100) {
    addCheck(
      'long_url',
      'Unusually long URL',
      'low',
      8,
      `${trimmed.length} characters`,
      'Very long URLs can obscure the true destination or pack tracking/obfuscation parameters.'
    );
  }

  // 13. Suspicious phishing keywords in hostname or path
  const matchedKeywords = PHISHING_KEYWORDS.filter(
    (kw) => hostname.includes(kw) || fullPathAndQuery.includes(kw)
  );
  if (matchedKeywords.length >= 2) {
    addCheck(
      'phishing_keywords',
      'Multiple sensitive-action keywords detected',
      'medium',
      16,
      matchedKeywords.slice(0, 5).join(', '),
      'The URL combines several urgency, account, or payment-related keywords frequently seen in phishing links.'
    );
  } else if (matchedKeywords.length === 1) {
    addCheck(
      'single_sensitive_keyword',
      'Contains a sensitive-action keyword',
      'low',
      5,
      matchedKeywords[0],
      `The keyword "${matchedKeywords[0]}" warrants checking that the registered domain ("${domain}") truly matches the service you intend to use.`
    );
  }

  // 14. Double slashes inside path or heavy percent-encoding
  if (parsed.pathname.includes('//') || (trimmed.match(/%[0-9a-fA-F]{2}/g) || []).length >= 4) {
    addCheck(
      'obfuscated_encoding',
      'Contains unusual encoding or path redirection characters',
      'medium',
      14,
      parsed.pathname.slice(0, 80),
      'Repeated percent-encoding or double slashes in the path can be used to obscure redirect destinations.'
    );
  }

  // 15. Executable / risky file extension hint
  if (/\.(exe|apk|bat|scr|msi|zip|rar|cmd|js|vbs)(\?|#|$)/i.test(parsed.pathname)) {
    addCheck(
      'risky_extension',
      'Points directly to a downloadable file or installer',
      'high',
      24,
      parsed.pathname.split('/').pop()?.slice(0, 60) || parsed.pathname,
      'Unexpected links pointing directly to executable apps or archives carry high malware risk.'
    );
  }

  if (checks.every((c) => c.status === 'pass')) {
    positiveSignals.push('No common structural obfuscation patterns were detected in the URL text.');
  }

  const normalizedScore = Math.max(0, Math.min(100, Math.round(heuristicScore)));
  let riskLevel = 'low';
  if (normalizedScore >= 80) riskLevel = 'critical';
  else if (normalizedScore >= 55) riskLevel = 'high';
  else if (normalizedScore >= 28) riskLevel = 'medium';

  return {
    submittedUrl: trimmed,
    parsedInfo: {
      protocol: hadExplicitScheme ? protocol.replace(':', '').toUpperCase() : 'Not specified',
      usesHttps,
      hostname,
      registeredDomain: domain,
      subdomains: subdomains.length > 0 ? subdomains.join('.') : 'None',
      subdomainDepth,
      tld: tld ? `.${tld}` : 'None',
      port: parsed.port || 'Default',
      pathLength: parsed.pathname.length,
      hasQueryParams: Boolean(parsed.search),
      totalLength: trimmed.length,
      isShortened: URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(domain),
      isIpBased: isIpv4(hostname) || isIpv6(hostname),
      hasPunycode: hostname.includes('xn--'),
    },
    technicalRiskScore: normalizedScore,
    technicalRiskLevel: riskLevel,
    technicalChecks: checks,
    positiveSignals,
    externalVerificationPerformed: false,
    verificationNote:
      'ScamLens AI inspected only the URL text structure offline. It did NOT visit the link, check live page contents, run malware scanning, or query WHOIS/reputation services.',
  };
}
