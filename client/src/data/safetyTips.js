export const SAFETY_TIPS = [
  {
    title: 'Pause before sharing any OTP',
    body: 'Banks, courier services, and government agencies will not ask you to read out a one-time password over a phone call or chat message.',
    category: 'Banking Safety',
  },
  {
    title: 'Check the registered domain first',
    body: 'In a link like "bank-verify.example-portal.xyz", the actual website is "example-portal.xyz"—always read right-to-left before the first slash.',
    category: 'Link Hygiene',
  },
  {
    title: 'Receiving money never requires a UPI PIN',
    body: 'On UPI apps, entering your PIN always authorizes money leaving your account—never receiving a refund, prize, or deposit.',
    category: 'UPI Safety',
  },
  {
    title: 'Legitimate recruiters do not charge fees',
    body: 'Be cautious of internships or jobs asking for registration, training, laptop deposit, or document-processing fees upfront.',
    category: 'Job Scams',
  },
  {
    title: 'Verify urgent alerts independently',
    body: 'If a message warns your account will be suspended today, close the message and open your bank’s official app or saved bookmark directly.',
    category: 'Phishing Defense',
  },
  {
    title: 'Enable app-based two-factor authentication',
    body: 'Adding an authenticator app or passkey protects your email and social accounts even if someone discovers your password.',
    category: 'Account Security',
  },
  {
    title: 'Question deals that look impossible',
    body: 'Massive discounts, guaranteed daily task income, or sudden lottery wins are among the most reliable warning signs of online scams.',
    category: 'Online Shopping',
  },
];

export function getTipOfTheDay() {
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % SAFETY_TIPS.length;
  return SAFETY_TIPS[dayIndex];
}
