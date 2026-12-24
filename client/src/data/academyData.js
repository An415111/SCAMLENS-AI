export const ACADEMY_MODULES = [
  {
    id: 'phishing',
    title: 'Understanding Phishing',
    category: 'Messaging & Email',
    readTime: '3 min read',
    summary:
      'Learn how attackers disguise fake messages as trusted banks, delivery services, or colleges to steal logins and financial details.',
    explanation:
      'Phishing relies on deception rather than breaking technology. Instead of hacking your password directly, scammers send a convincing email, SMS, or WhatsApp message hoping you will click a lookalike link and type your credentials yourself.',
    example: {
      label: 'Fictional Example',
      text: '"Dear Customer, your electricity connection will be disconnected at 9:30 PM tonight due to unpaid bill. Update immediately at http://bill-pay-now.xyz."',
    },
    warningSigns: [
      'Urgent threats of account suspension, fines, or disconnection.',
      'Generic greetings like "Dear Customer" instead of your actual name.',
      'Links whose registered domain does not match the organization.',
      'Requests to verify sensitive details over an unexpected link.',
    ],
    preventionTips: [
      'Close the message and check status through the official app or bookmarked website.',
      'Hover over or carefully inspect the domain immediately before the first "/".',
      'Use a password manager — it refuses to autofill passwords on fake lookalike domains.',
    ],
    quickCheck: {
      question: 'You receive an urgent SMS saying your bank account will close in 2 hours with a link to verify. What is the safest first step?',
      options: [
        'Click the link quickly so your account stays open.',
        'Reply to the SMS asking if it is genuine.',
        'Ignore the link and check directly inside your official bank app.',
        'Forward it to friends and click it after they check.',
      ],
      correctIndex: 2,
      explanation:
        'Opening your official app or typing the bank’s known web address manually avoids any phishing link sent via SMS.',
    },
  },
  {
    id: 'upi-scams',
    title: 'UPI and Payment Scams',
    category: 'Digital Payments',
    readTime: '4 min read',
    summary:
      'Understand collect-request traps, QR code scams, and refund fraud targeting everyday UPI users.',
    explanation:
      'UPI scams often confuse people into approving an outgoing payment when they believe they are receiving money. A core rule protects you from nearly all of them: you NEVER need to enter your UPI PIN or scan a QR code to receive funds.',
    example: {
      label: 'Fictional Example',
      text: 'A buyer on a classifieds site sends a QR code saying: "Scan this and enter your PIN to receive the ₹8,000 advance payment for your laptop."',
    },
    warningSigns: [
      'Someone asks you to scan a QR code to receive money.',
      'You receive an unexpected "Collect Request" disguised as cashback or refund.',
      'Pressure to stay on a live call while opening your payment app.',
      'Screenshots of "fake successful transfers" sent to rush item handover.',
    ],
    preventionTips: [
      'Never enter your UPI PIN to receive money or claim a refund.',
      'Verify incoming payments directly inside your payment app history, not from SMS or screenshots.',
      'Pause and read the recipient name and action ("Paying" vs "Receiving") carefully before tapping approve.',
    ],
    quickCheck: {
      question: 'When is it necessary to enter your UPI PIN?',
      options: [
        'When receiving a cashback reward.',
        'When accepting a refund from an online seller.',
        'Only when authorizing money to LEAVE your account.',
        'When checking whether a QR code is genuine.',
      ],
      correctIndex: 2,
      explanation:
        'Your UPI PIN is strictly for authorizing outgoing payments (or balance checks directly inside your own app), never for receiving funds.',
    },
  },
  {
    id: 'job-scams',
    title: 'Fake Job & Internship Offers',
    category: 'Students & Careers',
    readTime: '4 min read',
    summary:
      'Spot fraudulent recruitment letters, paid-internship traps, and Telegram task scams targeting students and job seekers.',
    explanation:
      'Fake recruiters prey on career excitement by promising high pay, remote flexibility, and immediate selection. Soon after, they request registration charges, training fees, laptop deposits, or personal identity documents.',
    example: {
      label: 'Fictional Example',
      text: '"Earn ₹3,000/day liking videos from home! Selected without interview. Pay ₹1,500 refundable activation fee on Telegram to unlock tasks."',
    },
    warningSigns: [
      'Asking for upfront fees (training, security deposit, verification, or kit charges).',
      'Hiring conducted solely through Telegram or WhatsApp with no formal interview.',
      'Recruiter emails using free webmail domains while claiming to be a major corporation.',
      'Unrealistic pay for simple repetitive tasks.',
    ],
    preventionTips: [
      'Cross-check openings on the company’s official careers page.',
      'Never pay to get a job or internship.',
      'Do not share government ID scans or banking info until the employer is independently verified.',
    ],
    quickCheck: {
      question: 'An internship offer says you must pay a "refundable ₹2,000 laptop deposit" before onboarding. What should you do?',
      options: [
        'Pay quickly since it says it is refundable.',
        'Send half now and half after joining.',
        'Stop and independently verify the company through official channels without paying.',
        'Share your debit card details so they can verify your account instead.',
      ],
      correctIndex: 2,
      explanation:
        'Legitimate employers do not require upfront deposits from candidates to confirm employment or receive work equipment.',
    },
  },
  {
    id: 'social-media',
    title: 'Social Media Fraud',
    category: 'Social Platforms',
    readTime: '3 min read',
    summary:
      'Protect yourself from hijacked friend accounts, fake giveaway profiles, and impersonation messages.',
    explanation:
      'Scammers frequently clone or take over real accounts and message friends asking for emergency loans, voting links, or OTP codes under the guise of needing a quick favor.',
    example: {
      label: 'Fictional Example',
      text: '"Hey! I’m stuck in a contest, can you send me the 6-digit code Instagram just texted you so my vote counts?"',
    },
    warningSigns: [
      'A friend suddenly asks for urgent money via DM with a slightly different tone.',
      'Requests to forward a login code or click a "voting" link.',
      'Brand giveaway pages asking you to pay shipping fees or log in to claim a prize.',
    ],
    preventionTips: [
      'Call your friend on a known phone number before sending money.',
      'Never share any 6-digit login or verification code with anyone.',
      'Turn on two-factor authentication on all social media accounts.',
    ],
    quickCheck: {
      question: 'A friend on social media asks you to send a 6-digit verification code sent to your phone. What is likely happening?',
      options: [
        'It is a normal way to vote in online contests.',
        'Their account may be compromised and someone is trying to hijack your account.',
        'It helps verify your friendship status.',
        'Sharing codes once is harmless if you know the person.',
      ],
      correctIndex: 1,
      explanation:
        'Attackers use compromised friend accounts to trick you into handing over your own password-reset or two-factor authentication code.',
    },
  },
  {
    id: 'otp-banking',
    title: 'OTP & Banking Scams',
    category: 'Banking Safety',
    readTime: '3 min read',
    summary:
      'Recognize vishing calls, fake customer care numbers, and remote-access app traps.',
    explanation:
      'Scammers often impersonate bank fraud departments claiming an unauthorized transaction occurred and asking you to install screen-sharing apps or share an OTP to "cancel" it.',
    example: {
      label: 'Fictional Example',
      text: '"Hello, I am calling from your bank’s fraud desk. To block a ₹25,000 transaction, please read out the OTP you just received."',
    },
    warningSigns: [
      'Unsolicited calls asking for OTP, CVV, PIN, or net-banking passwords.',
      'Instructions to install remote-access or screen-sharing apps to "fix" an account.',
      'Using search-engine ads or social posts for customer-care phone numbers instead of official apps.',
    ],
    preventionTips: [
      'Hang up immediately if a caller requests an OTP or remote screen access.',
      'Only dial customer-care numbers listed inside your bank’s official app or on the back of your card.',
      'If money is lost, notify your bank promptly and report via official government cybercrime reporting channels.',
    ],
    quickCheck: {
      question: 'A caller claiming to be bank support asks you to install a screen-sharing app to reverse a wrong charge. What should you do?',
      options: [
        'Install the app but only share the screen for 30 seconds.',
        'Hang up and contact your bank through its official app or card number.',
        'Read out your OTP instead of installing the app.',
        'Share your ATM PIN so they can verify your identity.',
      ],
      correctIndex: 1,
      explanation:
        'Screen-sharing apps let attackers view incoming OTPs and take control of banking apps. Legitimate bank support never asks for this.',
    },
  },
  {
    id: 'online-shopping',
    title: 'Online Shopping Fraud',
    category: 'E-Commerce',
    readTime: '3 min read',
    summary:
      'Avoid fake storefront websites, too-good-to-be-true discounts, and fraudulent delivery-fee texts.',
    explanation:
      'Fake e-commerce sites copy product photos from reputable stores and lure shoppers with 80–90% discounts. After payment, customers either receive nothing or a low-value item.',
    example: {
      label: 'Fictional Example',
      text: '"Your parcel could not be delivered due to incomplete address. Pay ₹49 re-delivery fee immediately at http://track-parcel-fee.top."',
    },
    warningSigns: [
      'Extreme discounts on brand-new flagship gadgets or luxury items.',
      'Missing return policies, contact address, or genuine customer reviews.',
      'Unexpected delivery-fee SMS messages using unusual short or disposable domains.',
    ],
    preventionTips: [
      'Track orders strictly inside the original shopping app or retailer website.',
      'Use payment methods with stronger buyer protection when shopping on unfamiliar sites.',
      'Inspect the URL carefully before entering card details.',
    ],
    quickCheck: {
      question: 'An ad offers a brand-new flagship smartphone at 85% off on a website you have never heard of. What is the smartest move?',
      options: [
        'Order quickly before the timer expires.',
        'Pay using bank transfer for an extra 5% discount.',
        'Check independent reviews, inspect the domain, and be skeptical of extreme discounts.',
        'Share the link with friends so they can buy too.',
      ],
      correctIndex: 2,
      explanation:
        'Countdown timers and massive discounts on unknown stores are classic indicators of fake online shopping scams.',
    },
  },
  {
    id: 'identity-theft',
    title: 'Identity Theft',
    category: 'Privacy',
    readTime: '3 min read',
    summary:
      'Keep your personal documents, photos, and identifiers safe from unauthorized misuse.',
    explanation:
      'Identity theft happens when someone gathers enough personal information (full name, date of birth, ID numbers, phone number, email) to impersonate you, open fraudulent accounts, or take out loans.',
    example: {
      label: 'Fictional Example',
      text: 'A "free scholarship registration form" asks students to upload front-and-back scans of government IDs, selfies, and bank passbook pages.',
    },
    warningSigns: [
      'Unverified forms demanding sensitive government ID uploads for minor perks.',
      'Oversharing boarding passes, ID cards, or invoices publicly on social media.',
      'Unexpected account-creation emails or password-reset texts you did not trigger.',
    ],
    preventionTips: [
      'Share sensitive IDs only with verified organizations that genuinely require them.',
      'Mask sensitive digits when legally permitted before sharing copies.',
      'Monitor bank and email alerts regularly for unfamiliar sign-ins or accounts.',
    ],
    quickCheck: {
      question: 'Which practice helps reduce the risk of identity theft?',
      options: [
        'Posting photos of your new ID card on social media.',
        'Uploading ID scans to every giveaway or unverified form.',
        'Limiting ID sharing to verified entities and enabling sign-in alerts.',
        'Using your date of birth as your main password.',
      ],
      correctIndex: 2,
      explanation:
        'Minimizing where your personal identifiers are stored and watching for unfamiliar sign-in alerts significantly lowers identity theft risk.',
    },
  },
  {
    id: 'password-security',
    title: 'Password & Account Security',
    category: 'Digital Hygiene',
    readTime: '3 min read',
    summary:
      'Build resilient accounts with unique passphrases, password managers, and two-factor authentication.',
    explanation:
      'When a single website experiences a data breach, attackers test those leaked email-and-password pairs across hundreds of other services. Reusing one password puts every account at risk simultaneously.',
    example: {
      label: 'Fictional Example',
      text: 'Using the same password for a gaming forum, college portal, primary email, and online shopping account allows one small leak to compromise all four.',
    },
    warningSigns: [
      'Reusing the same password across email, banking, and social accounts.',
      'Short passwords built from names, birthdays, or "123456".',
      'Disabling two-factor authentication because codes feel inconvenient.',
    ],
    preventionTips: [
      'Use a long, unique passphrase for each important account (12+ characters).',
      'Store credentials safely in a reputable password manager.',
      'Protect primary email first — it can reset almost every other account.',
    ],
    quickCheck: {
      question: 'What is the single strongest upgrade for protecting your online accounts?',
      options: [
        'Adding "!" at the end of your existing password.',
        'Using unique passwords for each site plus two-factor authentication.',
        'Changing the same password once a year.',
        'Writing passwords on a sticky note attached to your laptop.',
      ],
      correctIndex: 1,
      explanation:
        'Unique passwords stop credential-stuffing breaches, and two-factor authentication blocks attackers even if a password leaks.',
    },
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'You receive an SMS: "Congratulations! You won ₹50,000. Click this link immediately to claim." What is the strongest red flag?',
    options: [
      'It uses proper punctuation.',
      'An unexpected prize combined with urgency and an unknown link.',
      'It mentions a round currency amount.',
      'It arrived during the daytime.',
    ],
    correctIndex: 1,
    explanation:
      'Unsolicited rewards paired with immediate pressure to click a link are hallmark indicators of phishing and advance-fee scams.',
  },
  {
    id: 'q2',
    question: 'Look at this link: "https://paypal-security.verify-account.xyz/login". What is the actual registered domain?',
    options: [
      'paypal.com',
      'paypal-security',
      'verify-account.xyz',
      'login',
    ],
    correctIndex: 2,
    explanation:
      'The true registered domain is the part immediately before the first single slash: "verify-account.xyz". "paypal-security" is just a misleading subdomain.',
  },
  {
    id: 'q3',
    question: 'Does seeing "https://" at the beginning of a link guarantee that the website is safe and genuine?',
    options: [
      'Yes, scammers cannot obtain HTTPS certificates.',
      'Yes, HTTPS verifies the company is honest.',
      'No — HTTPS encrypts the connection, but phishing sites frequently use HTTPS too.',
      'Only if the link was sent on WhatsApp.',
    ],
    correctIndex: 2,
    explanation:
      'HTTPS protects data in transit from eavesdropping, not from a fraudulent website operator. Always verify the domain itself.',
  },
  {
    id: 'q4',
    question: 'A stranger buying your used bike online asks you to scan a QR code and enter your UPI PIN to receive the payment. What happens if you do?',
    options: [
      'Money is deposited into your account.',
      'Money is deducted FROM your account.',
      'Your bank sends a verification receipt.',
      'Nothing happens.',
    ],
    correctIndex: 1,
    explanation:
      'Entering your UPI PIN authorizes money leaving your account. You never need a PIN or QR scan to receive money.',
  },
  {
    id: 'q5',
    question: 'Which recruitment detail is the clearest warning sign of a fake job offer?',
    options: [
      'A multi-stage interview with a hiring manager.',
      'A role listed on the company’s official careers portal.',
      'Guaranteed instant selection requiring an upfront registration fee.',
      'A recruiter writing from the company’s verified corporate domain.',
    ],
    correctIndex: 2,
    explanation:
      'Legitimate employers do not guarantee offers without evaluation or charge candidates upfront deposits to join.',
  },
  {
    id: 'q6',
    question: 'Why should you avoid saving passwords identically across multiple websites?',
    options: [
      'It slows down your web browser.',
      'If one minor website leaks passwords, attackers can try it on your email and banking.',
      'Websites delete accounts that reuse passwords.',
      'Two-factor authentication stops working.',
    ],
    correctIndex: 1,
    explanation:
      'Credential-stuffing attacks automatically test leaked password pairs across high-value services like email, shopping, and banking.',
  },
  {
    id: 'q7',
    question: 'A caller claims to be from your bank and asks for an OTP to "stop a fraudulent payment." What should you do?',
    options: [
      'Read the OTP quickly to block the fraud.',
      'Hang up and contact your bank directly via its official app or card helpline.',
      'Text the OTP instead of saying it aloud.',
      'Ask the caller to repeat your name, then share the OTP.',
    ],
    correctIndex: 1,
    explanation:
      'Scammers sometimes already know basic info like your name. Never share OTPs over unsolicited calls — verify independently.',
  },
  {
    id: 'q8',
    question: 'If an AI scam scanner finds "Low Risk" with no obvious warning signs, what does that mean?',
    options: [
      'The message is 100% certified safe forever.',
      'You can freely share your bank credentials with the sender.',
      'No common warning patterns stood out, but you should still stay cautious and verify unexpected requests.',
      'The sender has been verified by law enforcement.',
    ],
    correctIndex: 2,
    explanation:
      'No automated tool can guarantee a message is completely safe. Always verify unusual financial or personal requests independently.',
  },
];
