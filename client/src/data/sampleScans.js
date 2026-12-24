/**
 * Clearly-labeled illustrative sample reports for demo previews & first-time visitors.
 * These are NEVER presented as live AI scan responses.
 */
export const SAMPLE_SCANS = [
  {
    id: 'sample-bank-sms',
    label: 'Fake Bank KYC Alert (Message)',
    scanType: 'message',
    submittedContent:
      'Your bank account will be blocked today. Verify your details immediately using this link: http://secure-kyc-update.xyz/verify',
    analysis: {
      scanType: 'message',
      riskLevel: 'critical',
      riskScore: 89,
      summary:
        'Illustrative sample showing classic phishing patterns: urgent threat of account suspension paired with an unencrypted, suspicious verification link.',
      explanation:
        'This sample message attempts to trigger panic by claiming an account will be blocked today. It pressures the reader into clicking an unfamiliar HTTP link using a disposable-style domain (.xyz) rather than directing them to an official banking app.',
      indicators: [
        {
          title: 'Urgency and fear tactic',
          severity: 'high',
          evidence: 'Your bank account will be blocked today',
          explanation: 'Creates immediate time pressure so the recipient acts before thinking.',
          whyItMatters: 'Scammers rely on panic to bypass normal verification habits.',
          watchOutFor: 'Deadlines like "today", "within 2 hours", or "immediately".',
        },
        {
          title: 'Suspicious unencrypted verification link',
          severity: 'critical',
          evidence: 'http://secure-kyc-update.xyz/verify',
          explanation: 'Uses plain HTTP and a generic third-party domain containing sensitive words.',
          whyItMatters: 'Entering login or KYC details on lookalike pages can lead to account takeover.',
          watchOutFor: 'Links asking for banking credentials, PAN, or OTP outside official apps.',
        },
      ],
      positiveIndicators: [],
      recommendations: [
        'Do not click the link in this message.',
        'Open your bank’s official mobile app or website manually to check your account status.',
        'Never share OTPs, passwords, or PINs received after clicking an unexpected link.',
        'Report suspicious messages through your carrier or official cybercrime reporting channels.',
      ],
      disclaimer:
        'ILLUSTRATIVE SAMPLE PREVIEW — This pre-built example demonstrates how ScamLens AI formats reports. Run a live scan for AI analysis of your own content.',
    },
  },
  {
    id: 'sample-fake-job',
    label: 'Paid Internship Deposit Scam (Email)',
    scanType: 'email',
    submittedContent:
      'Congratulations! You are selected for a remote Software Intern role paying ₹45,000/month with no interview required. Pay a refundable ₹2,500 laptop registration fee within 24 hours via UPI to confirm your slot.',
    analysis: {
      scanType: 'email',
      riskLevel: 'high',
      riskScore: 84,
      summary:
        'Illustrative sample displaying major recruitment-scam signals: instant selection without an interview and an upfront refundable fee request.',
      explanation:
        'Genuine companies do not ask students or job seekers to pay registration, training, or laptop deposit fees via personal payment transfers before starting work.',
      indicators: [
        {
          title: 'Upfront payment demand',
          severity: 'critical',
          evidence: 'Pay a refundable ₹2,500 laptop registration fee',
          explanation: 'Requires the applicant to send money before employment begins.',
          whyItMatters: 'Advance-fee scams often disappear after receiving the initial deposit.',
          watchOutFor: 'Any "refundable" fee, security deposit, or kit charge requested via UPI.',
        },
        {
          title: 'Unusual hiring process',
          severity: 'high',
          evidence: 'no interview required',
          explanation: 'Claims immediate selection for a high-paying remote internship without evaluation.',
          whyItMatters: 'Scammers skip interviews to make the offer feel exciting and effortless.',
          watchOutFor: 'Instant offer letters sent from free email addresses or chat apps.',
        },
      ],
      positiveIndicators: [],
      recommendations: [
        'Do not send any money or UPI transfer to confirm an internship or job.',
        'Verify the role directly on the company’s official careers website.',
        'Avoid sharing copies of Aadhaar, PAN, or bank passbooks before independent verification.',
      ],
      recruiterQuestions: [
        'Can you share the job listing URL on the company’s official careers page?',
        'Can we schedule a video interview with the hiring manager?',
        'Why is an upfront deposit required instead of deducting or providing equipment directly?',
      ],
      offerVerificationChecklist: [
        'Confirm the recruiter email domain matches the real organization website.',
        'Search the company name alongside words like "scam" or "fake internship".',
        'Ask a college placement cell or trusted mentor to review the offer letter.',
      ],
      disclaimer:
        'ILLUSTRATIVE SAMPLE PREVIEW — This pre-built example demonstrates how ScamLens AI structures job-offer reports.',
    },
  },
  {
    id: 'sample-lookalike-url',
    label: 'Misleading Subdomain URL (Link Check)',
    scanType: 'url',
    submittedContent: 'https://hdfc-netbanking.account-verify.support/login',
    technicalAnalysis: {
      submittedUrl: 'https://hdfc-netbanking.account-verify.support/login',
      parsedInfo: {
        protocol: 'HTTPS',
        usesHttps: true,
        hostname: 'hdfc-netbanking.account-verify.support',
        registeredDomain: 'account-verify.support',
        subdomains: 'hdfc-netbanking',
        subdomainDepth: 1,
        tld: '.support',
        port: 'Default',
        pathLength: 6,
        hasQueryParams: false,
        totalLength: 52,
        isShortened: false,
        isIpBased: false,
        hasPunycode: false,
      },
      technicalRiskScore: 76,
      technicalRiskLevel: 'high',
      technicalChecks: [
        {
          id: 'https_present',
          label: 'Uses HTTPS scheme',
          status: 'pass',
          severity: 'low',
          evidence: 'https://',
          detail: 'HTTPS encrypts traffic in transit, though phishing websites frequently use HTTPS as well.',
        },
        {
          id: 'brand_in_subdomain',
          label: 'Well-known brand name appears in subdomain',
          status: 'warning',
          severity: 'high',
          evidence: 'hdfc-netbanking.account-verify.support',
          detail: 'The banking brand name appears in the subdomain, while the actual registered domain is "account-verify.support".',
        },
        {
          id: 'suspicious_tld',
          label: 'Uses a commonly abused TLD (.support)',
          status: 'warning',
          severity: 'medium',
          evidence: '.support',
          detail: 'Generic alternative TLDs are often registered cheaply for short-lived phishing campaigns.',
        },
      ],
      externalVerificationPerformed: false,
      verificationNote:
        'ILLUSTRATIVE SAMPLE PREVIEW — Only URL text structure is shown. No external site was visited.',
    },
    analysis: {
      scanType: 'url',
      riskLevel: 'high',
      riskScore: 76,
      summary:
        'Illustrative sample showing how attackers place a familiar brand name in a subdomain while registering a completely unrelated domain.',
      explanation:
        'Even though the link begins with https://, the actual website owner controls "account-verify.support", not the bank mentioned in the prefix "hdfc-netbanking".',
      indicators: [
        {
          title: 'Misleading brand subdomain',
          severity: 'high',
          evidence: 'hdfc-netbanking.account-verify.support',
          explanation: 'The real registered domain does not belong to the brand referenced in the subdomain.',
          whyItMatters: 'Users skimming quickly on mobile screens often only see the first few words of a URL.',
          watchOutFor: 'Always inspect the words immediately before the first single slash (/).',
        },
      ],
      positiveIndicators: [
        'Uses HTTPS scheme (note: phishing sites also commonly use HTTPS).',
      ],
      recommendations: [
        'Do not open this link or enter banking credentials.',
        'Use your bank’s official app or type its known website address manually.',
      ],
      disclaimer:
        'ILLUSTRATIVE SAMPLE PREVIEW — ScamLens AI did not visit this URL or run external reputation checks.',
    },
  },
];
