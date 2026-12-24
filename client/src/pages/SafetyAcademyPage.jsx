import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Search,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import { ACADEMY_MODULES, QUIZ_QUESTIONS } from '../data/academyData';

export default function SafetyAcademyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'quiz' ? 'quiz' : 'modules';

  const [tab, setTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [moduleAnswer, setModuleAnswer] = useState(null);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    setSearchParams(tab === 'quiz' ? { tab: 'quiz' } : {}, { replace: true });
  }, [tab, setSearchParams]);

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ACADEMY_MODULES;
    return ACADEMY_MODULES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q)
    );
  }, [search]);

  const activeModule = ACADEMY_MODULES.find((m) => m.id === activeModuleId) || null;
  const currentQ = QUIZ_QUESTIONS[qIndex];

  const handleSelectQuizOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-success mb-2.5">
            <GraduationCap className="h-3.5 w-3.5" />
            Scam Awareness Academy
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Learn to Spot Scams With Confidence
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            Short, practical guides and an interactive quiz designed for everyday internet users.
          </p>
        </div>

        <div className="inline-flex rounded-[12px] bg-white border border-line p-1 shadow-soft self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setTab('modules');
              setActiveModuleId(null);
            }}
            className={`px-4 py-2 rounded-[9px] text-xs sm:text-sm font-semibold transition-colors ${
              tab === 'modules' ? 'bg-brand text-white' : 'text-muted hover:text-ink'
            }`}
          >
            Learning Modules
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`px-4 py-2 rounded-[9px] text-xs sm:text-sm font-semibold transition-colors ${
              tab === 'quiz' ? 'bg-brand text-white' : 'text-muted hover:text-ink'
            }`}
          >
            Interactive Quiz
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'modules' ? (
          <motion.div
            key="modules-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            {activeModule ? (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModuleId(null);
                    setModuleAnswer(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to all modules
                </button>

                <div className="sl-card p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="rounded-full bg-brand-light px-3 py-0.5 text-xs font-semibold text-brand">
                        {activeModule.category}
                      </span>
                      <span className="text-xs text-muted">{activeModule.readTime}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                      {activeModule.title}
                    </h2>
                    <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
                      {activeModule.explanation}
                    </p>
                  </div>

                  {/* Fictional Example */}
                  <div className="rounded-[14px] border border-[#F5DFB8] bg-[#FEF9F0] p-4 sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B8721D] mb-1.5">
                      {activeModule.example.label}
                    </p>
                    <p className="text-sm text-ink leading-relaxed italic">
                      {activeModule.example.text}
                    </p>
                  </div>

                  {/* Signs + Prevention */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-[14px] bg-canvas border border-line p-5">
                      <h3 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                        <AlertTriangle className="h-4 w-4 text-danger" />
                        Warning Signs
                      </h3>
                      <ul className="space-y-2.5 text-sm text-muted">
                        {activeModule.warningSigns.map((s, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-danger mt-2 shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[14px] bg-canvas border border-line p-5">
                      <h3 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        Prevention Tips
                      </h3>
                      <ul className="space-y-2.5 text-sm text-muted">
                        {activeModule.preventionTips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Quick Knowledge Check */}
                  <div className="pt-5 border-t border-line">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-1.5">
                      Knowledge Check
                    </p>
                    <h3 className="text-base font-semibold text-ink mb-4">
                      {activeModule.quickCheck.question}
                    </h3>
                    <div className="space-y-2.5">
                      {activeModule.quickCheck.options.map((opt, idx) => {
                        const chosen = moduleAnswer === idx;
                        const isCorrect = idx === activeModule.quickCheck.correctIndex;
                        let style = 'border-line bg-white hover:bg-canvas text-ink';
                        if (moduleAnswer !== null) {
                          if (isCorrect) style = 'border-[#A7E6CA] bg-[#F2FBF7] text-[#176E48]';
                          else if (chosen) style = 'border-[#F7C6C6] bg-[#FEF4F4] text-danger';
                          else style = 'border-line bg-canvas/50 text-muted';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setModuleAnswer(idx)}
                            className={`w-full text-left rounded-[12px] border px-4 py-3 text-sm transition-colors flex items-center justify-between gap-3 ${style}`}
                          >
                            <span>{opt}</span>
                            {moduleAnswer !== null && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                            )}
                            {moduleAnswer !== null && chosen && !isCorrect && (
                              <XCircle className="h-4 w-4 text-danger shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {moduleAnswer !== null && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 text-sm text-muted bg-canvas border border-line rounded-[12px] p-3.5 leading-relaxed"
                      >
                        <strong className="text-ink">Explanation:</strong>{' '}
                        {activeModule.quickCheck.explanation}
                      </motion.p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="relative max-w-md">
                  <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search safety guides (e.g. UPI, job, OTP)…"
                    className="sl-input pl-10"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredModules.map((mod, idx) => (
                    <motion.button
                      key={mod.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.04 }}
                      whileHover={{ y: -2 }}
                      onClick={() => {
                        setActiveModuleId(mod.id);
                        setModuleAnswer(null);
                      }}
                      className="text-left sl-card-interactive p-5 flex flex-col justify-between h-full group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                            <BookOpen className="h-3 w-3" />
                            {mod.category}
                          </span>
                          <span className="text-[11px] text-muted">{mod.readTime}</span>
                        </div>
                        <h3 className="text-base font-bold text-ink group-hover:text-brand transition-colors">
                          {mod.title}
                        </h3>
                        <p className="text-sm text-muted mt-1.5 leading-relaxed">{mod.summary}</p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                        Read module
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </motion.button>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="quiz-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="max-w-3xl"
          >
            {quizFinished ? (
              <div className="sl-card p-8 text-center space-y-5">
                <div className="h-16 w-16 rounded-2xl bg-mint text-success flex items-center justify-center mx-auto">
                  <Trophy className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-ink">Quiz Completed!</h2>
                  <p className="text-sm text-muted mt-1">
                    You scored{' '}
                    <strong className="text-ink">
                      {score} out of {QUIZ_QUESTIONS.length}
                    </strong>{' '}
                    ({Math.round((score / QUIZ_QUESTIONS.length) * 100)}%)
                  </p>
                </div>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  {score >= QUIZ_QUESTIONS.length - 1
                    ? 'Excellent awareness! You recognize common phishing, UPI, and job-scam warning signs clearly.'
                    : score >= 5
                    ? 'Solid progress! Reviewing the missed modules in the Academy will make your instincts even sharper.'
                    : 'Great start! Explore the Safety Academy guides to learn practical ways to spot digital deception.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button type="button" onClick={handleRestartQuiz} className="sl-btn-primary">
                    <RotateCcw className="h-4 w-4" />
                    Restart Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('modules')}
                    className="sl-btn-secondary"
                  >
                    Review Modules
                  </button>
                </div>
              </div>
            ) : (
              <div className="sl-card p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between text-xs font-medium text-muted">
                  <span>
                    Question {qIndex + 1} of {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="tabular-nums">Score: {score}</span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full bg-brand rounded-full"
                    initial={false}
                    animate={{ width: `${((qIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.35 }}
                  />
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  {currentQ.question}
                </h2>

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    let cls = 'border-line bg-white hover:bg-canvas hover:border-[#D4DCE7] text-ink';
                    if (selectedOption !== null) {
                      if (isCorrect) cls = 'border-[#9CE2C3] bg-[#F1FBF6] text-[#156944]';
                      else if (isSelected) cls = 'border-[#F7C6C6] bg-[#FEF4F4] text-danger';
                      else cls = 'border-line bg-canvas/50 text-muted';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={selectedOption !== null}
                        onClick={() => handleSelectQuizOption(idx)}
                        className={`w-full text-left rounded-[13px] border px-4 py-3.5 text-sm font-medium transition-all flex items-center justify-between gap-3 ${cls}`}
                      >
                        <span>{opt}</span>
                        {selectedOption !== null && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                        )}
                        {selectedOption !== null && isSelected && !isCorrect && (
                          <XCircle className="h-5 w-5 text-danger shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selectedOption !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div
                        className={`rounded-[13px] border p-4 text-sm leading-relaxed ${
                          selectedOption === currentQ.correctIndex
                            ? 'bg-[#F1FBF6] border-[#B8EBD5] text-[#1A6343]'
                            : 'bg-[#FEF7EE] border-[#F5DFB8] text-[#8B5614]'
                        }`}
                      >
                        <p className="font-semibold mb-1">
                          {selectedOption === currentQ.correctIndex ? 'Correct!' : 'Not quite right.'}
                        </p>
                        <p>{currentQ.explanation}</p>
                      </div>
                      <div className="flex justify-end">
                        <button type="button" onClick={handleNextQuestion} className="sl-btn-primary">
                          {qIndex + 1 >= QUIZ_QUESTIONS.length ? 'See Final Score' : 'Next Question'}
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
