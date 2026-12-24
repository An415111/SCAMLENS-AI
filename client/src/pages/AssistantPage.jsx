import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  Globe2,
  ShieldAlert,
  RotateCcw,
  User,
} from 'lucide-react';
import { sendAssistantMessageApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
];

const SUGGESTED_PROMPTS = {
  en: [
    'Someone is asking for my OTP. What should I do?',
    'How can I identify a fake job offer?',
    'I received a suspicious UPI payment request.',
    'How do I report an online financial scam in India?',
  ],
  hi: [
    'कोई मेरा OTP माँग रहा है। मुझे क्या करना चाहिए?',
    'मैं नकली नौकरी के ऑफर की पहचान कैसे कर सकता हूँ?',
    'मुझे एक संदिग्ध UPI पेमेंट रिक्वेस्ट मिली है।',
    'भारत में ऑनलाइन वित्तीय धोखाधड़ी की रिपोर्ट कैसे करें?',
  ],
  mr: [
    'कोणीतरी माझा OTP मागत आहे. मी काय करावे?',
    'बनावट नोकरीची ऑफर कशी ओळखावी?',
    'मला एक संशयास्पद UPI पेमेंट विनंती आली आहे.',
    'भारतात ऑनलाइन आर्थिक फसवणुकीची तक्रार कशी करावी?',
  ],
};

const GREETING_BY_LANG = {
  en: 'Hello! I am ScamLens Assistant. Ask me about suspicious messages, UPI or OTP safety, fake job offers, phishing emails, or online privacy. Please never share passwords, OTPs, or card numbers here.',
  hi: 'नमस्ते! मैं ScamLens Assistant हूँ। आप मुझसे संदिग्ध मैसेज, UPI या OTP सुरक्षा, नकली नौकरी के ऑफर, फ़िशिंग ईमेल या ऑनलाइन प्राइवेसी के बारे में पूछ सकते हैं। कृपया यहाँ कभी भी पासवर्ड, OTP या कार्ड नंबर साझा न करें।',
  mr: 'नमस्कार! मी ScamLens Assistant आहे. तुम्ही मला संशयास्पद मेसेज, UPI किंवा OTP सुरक्षा, बनावट नोकरीच्या ऑफर, फिशिंग ईमेल किंवा ऑनलाइन गोपनीयतेबद्दल विचारू शकता. कृपया येथे पासवर्ड, OTP किंवा कार्ड नंबर शेअर करू नका.',
};

export default function AssistantPage() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const scrollRef = useRef(null);

  const initialLang = ['en', 'hi', 'mr'].includes(profile?.preferred_language)
    ? profile.preferred_language
    : 'en';

  const [language, setLanguage] = useState(initialLang);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: GREETING_BY_LANG[initialLang],
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    setMessages((prev) =>
      prev.length <= 1
        ? [
            {
              id: `welcome-${nextLang}`,
              role: 'assistant',
              content: GREETING_BY_LANG[nextLang],
              timestamp: new Date().toISOString(),
            },
          ]
        : prev
    );
  };

  const sendMessage = async (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || sending) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: clean,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setSending(true);

    try {
      const apiHistory = nextHistory
        .filter((m) => m.id !== 'welcome' && !m.id.startsWith('welcome-') && !m.isError)
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await sendAssistantMessageApi({
        message: clean,
        history: apiHistory.slice(0, -1),
        language,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.reply,
          timestamp: response.timestamp || new Date().toISOString(),
        },
      ]);
    } catch (err) {
      toast.error(err.message || 'Assistant is currently unavailable.');
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          isError: true,
          content:
            err.message ||
            'I could not connect to the AI service right now. Please verify GEMINI_API_KEY is configured on the server and try again.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: GREETING_BY_LANG[language],
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const suggestions = SUGGESTED_PROMPTS[language] || SUGGESTED_PROMPTS.en;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-2.5">
            <Bot className="h-3.5 w-3.5" />
            Multilingual AI Safety Assistant
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            ScamLens Assistant
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            Calm, practical online safety guidance in English, Hindi, and Marathi.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center rounded-[12px] bg-white border border-line p-1 shadow-soft">
            <Globe2 className="h-4 w-4 text-muted ml-2 mr-1" />
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleLanguageChange(lang.code)}
                className={`px-3 py-1.5 rounded-[9px] text-xs font-semibold transition-colors ${
                  language === lang.code
                    ? 'bg-brand text-white'
                    : 'text-muted hover:text-ink hover:bg-secondary'
                }`}
              >
                {lang.native}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="sl-btn-secondary py-2 px-3 text-xs"
            title="Start a new chat"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Privacy reminder */}
      <div className="rounded-[12px] border border-[#F5DFB8] bg-[#FEF8EE] px-4 py-2.5 flex items-start gap-2.5 text-xs text-[#8B5614]">
        <ShieldAlert className="h-4 w-4 text-warning shrink-0 mt-0.5" />
        <span>
          Never enter passwords, OTPs, PINs, CVV, full card numbers, or private banking credentials in this chat.
        </span>
      </div>

      {/* Chat Container */}
      <div className="sl-card flex flex-col h-[540px] sm:h-[580px] overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-canvas/40">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <span
                    className={`h-8 w-8 rounded-[10px] flex items-center justify-center shrink-0 ${
                      isUser
                        ? 'bg-brand text-white'
                        : msg.isError
                        ? 'bg-[#FEECEC] text-danger'
                        : 'bg-brand-light text-brand'
                    }`}
                  >
                    {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </span>

                  <div
                    className={`max-w-[82%] sm:max-w-[74%] rounded-[16px] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-brand text-white rounded-tr-[4px]'
                        : msg.isError
                        ? 'bg-[#FEF4F4] border border-[#F7C6C6] text-[#9E2E2E] rounded-tl-[4px]'
                        : 'bg-white border border-line text-ink rounded-tl-[4px] shadow-soft'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Animated typing indicator */}
          {sending && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3"
            >
              <span className="h-8 w-8 rounded-[10px] bg-brand-light text-brand flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4" />
              </span>
              <div className="rounded-[16px] rounded-tl-[4px] bg-white border border-line px-4 py-3 shadow-soft flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-brand/60"
                    animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.16,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length <= 2 && (
          <div className="px-4 sm:px-6 py-3 border-t border-line bg-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted mb-2">
              Suggested Questions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestions.map((prompt) => (
                <motion.button
                  key={prompt}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={sending}
                  className="text-left rounded-[11px] border border-line bg-canvas px-3 py-2 text-xs text-ink hover:bg-brand-light/60 hover:border-[#D4E2FF] transition-colors"
                >
                  {prompt}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 sm:p-4 border-t border-line bg-white flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'ऑनलाइन सुरक्षा से जुड़ा कोई प्रश्न पूछें…'
                : language === 'mr'
                ? 'ऑनलाइन सुरक्षिततेबद्दल प्रश्न विचारा…'
                : 'Ask a question about online scams or safety…'
            }
            maxLength={1500}
            className="sl-input py-2.5"
          />
          <button
            type="submit"
            disabled={sending || input.trim().length < 2}
            className="sl-btn-primary py-2.5 px-4 shrink-0"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
