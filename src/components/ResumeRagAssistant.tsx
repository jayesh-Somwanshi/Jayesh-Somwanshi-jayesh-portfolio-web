import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { askResumeRag, RagResult, RetrievedChunk } from '../utils/resumeRag';
import { portfolioData } from '../data/portfolioData';
import profilePhoto from '../assets/jayesh-profile.jpg';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text?: string;
  rag?: RagResult;
  streamedCharCount?: number;
  isStreaming?: boolean;
}

interface ResumeRagAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  queuedQuestion?: string | null;
  onClearQueuedQuestion?: () => void;
}

const SUGGESTED_PROMPTS = [
  {
    icon: Briefcase,
    label: 'Experience & Role',
    question: "What is Jayesh's total experience and current role?",
  },
  {
    icon: Sparkles,
    label: 'RAGAssist & AI',
    question: 'Tell me about RAGAssist and AI projects',
  },
  {
    icon: Cloud,
    label: 'AWS & DevOps',
    question: 'What AWS and DevOps skills does he have?',
  },
  {
    icon: Layers,
    label: 'EdTech Microservices',
    question: 'Explain his EdTech Microservices architecture',
  },
  {
    icon: GraduationCap,
    label: 'Education & CGPA',
    question: 'What is his education and CGPA?',
  },
  {
    icon: Mail,
    label: 'Contact & Hire',
    question: 'How can I contact Jayesh?',
  },
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  rag: {
    headline: 'Resume RAG Assistant',
    paragraphs: [
      "Ask me anything about Jayesh's 3.3+ years in Java, Spring Boot, Microservices, RAGAssist AI, AWS Cloud, Banking backend, or Education. Every answer is retrieved directly from his resume.",
    ],
    bullets: [],
    sources: [],
    grounded: true,
  },
};

function formatRagPlainText(rag: RagResult): string {
  const parts = [rag.headline, ...rag.paragraphs, ...rag.bullets.map((b) => `• ${b}`)];
  return parts.filter(Boolean).join('\n\n');
}

function renderStyledBullet(bullet: string) {
  const colonIndex = bullet.indexOf(':');
  if (colonIndex > 0 && colonIndex < 75) {
    const label = bullet.slice(0, colonIndex);
    const rest = bullet.slice(colonIndex + 1);
    return (
      <>
        <span className="font-semibold text-slate-900 dark:text-white">{label}:</span>
        <span>{rest}</span>
      </>
    );
  }
  return <span>{bullet}</span>;
}

export function ResumeRagAssistant({
  isOpen,
  onToggle,
  onClose,
  queuedQuestion,
  onClearQueuedQuestion,
}: ResumeRagAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<'idle' | 'retrieving' | 'streaming'>('idle');
  const [expanded, setExpanded] = useState(false);
  const [showPrompts, setShowPrompts] = useState(true);
  const [expandedSourcesId, setExpandedSourcesId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const streamTimerRef = useRef<number | null>(null);
  const phaseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, phase]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) window.clearInterval(streamTimerRef.current);
      if (phaseTimerRef.current !== null) window.clearTimeout(phaseTimerRef.current);
    };
  }, []);

  const stopTimers = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    if (phaseTimerRef.current !== null) {
      window.clearTimeout(phaseTimerRef.current);
      phaseTimerRef.current = null;
    }
    setPhase('idle');
  };

  const handleReset = () => {
    stopTimers();
    setMessages([WELCOME_MESSAGE]);
    setExpandedSourcesId(null);
    setShowPrompts(true);
  };

  const handleCopyReply = async (msgId: string, rag: RagResult) => {
    try {
      await navigator.clipboard.writeText(formatRagPlainText(rag));
      setCopiedId(msgId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    stopTimers();

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const ragResult = askResumeRag(trimmed);
    const assistantId = `assistant-${Date.now() + 1}`;
    const fullTextLength = formatRagPlainText(ragResult).length;

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setShowPrompts(false);
    setPhase('retrieving');

    phaseTimerRef.current = window.setTimeout(() => {
      setPhase('streaming');
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          rag: ragResult,
          streamedCharCount: 0,
          isStreaming: true,
        },
      ]);

      let count = 0;
      streamTimerRef.current = window.setInterval(() => {
        count += 18;
        const done = count >= fullTextLength;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  streamedCharCount: done ? fullTextLength : count,
                  isStreaming: !done,
                }
              : m
          )
        );
        if (done) {
          stopTimers();
        }
      }, 20);
    }, 260);
  };

  useEffect(() => {
    if (isOpen && queuedQuestion) {
      submitQuestion(queuedQuestion);
      onClearQueuedQuestion?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedQuestion]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const renderAssistantBody = (msg: ChatMessage) => {
    if (!msg.rag) return null;
    const { rag, isStreaming, streamedCharCount } = msg;

    if (isStreaming && streamedCharCount !== undefined) {
      const fullText = formatRagPlainText(rag);
      const partial = fullText.slice(0, streamedCharCount);
      return (
        <div className="whitespace-pre-line text-xs leading-relaxed sm:text-[13px]">
          {partial}
          <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-emerald-500 align-middle" />
        </div>
      );
    }

    return (
      <div className="space-y-2.5 text-xs leading-relaxed sm:text-[13px]">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-1.5 dark:border-slate-800">
          <span className="font-bold text-emerald-700 dark:text-emerald-400">
            {rag.headline}
          </span>
          {msg.id !== 'welcome' && (
            <button
              type="button"
              onClick={() => handleCopyReply(msg.id, rag)}
              title="Copy answer"
              aria-label="Copy answer"
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              {copiedId === msg.id ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>

        {rag.paragraphs.map((p, idx) => (
          <p key={idx} className="text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}

        {rag.bullets.length > 0 && (
          <ul className="space-y-2">
            {rag.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-slate-200/70 bg-white/80 px-2.5 py-2 text-slate-700 dark:border-slate-800/80 dark:bg-slate-900/70 dark:text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <div>{renderStyledBullet(bullet)}</div>
              </li>
            ))}
          </ul>
        )}

        {rag.showContactActions && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <Mail className="h-3 w-3" />
              Contact Jayesh
            </a>
            <a
              href={portfolioData.personal.resumePdfUrl}
              download={portfolioData.personal.resumeFileName}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <FileText className="h-3 w-3" />
              Download PDF
            </a>
          </div>
        )}
      </div>
    );
  };

  const renderSources = (msgId: string, sources: RetrievedChunk[]) => {
    if (sources.length === 0) return null;
    const isExpanded = expandedSourcesId === msgId;

    return (
      <div>
        <button
          type="button"
          onClick={() => setExpandedSourcesId((prev) => (prev === msgId ? null : msgId))}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
        >
          <Database className="h-3 w-3" />
          {sources.length} resume source{sources.length > 1 ? 's' : ''} matched
          <ChevronDown
            className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>

        {isExpanded && (
          <div className="mt-1.5 space-y-1.5">
            {sources.map((src) => {
              const pct = Math.round(src.score * 100);
              return (
                <div
                  key={src.chunk.id}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between gap-2 font-mono">
                    <span className="truncate font-semibold text-slate-800 dark:text-slate-200">
                      [{src.chunk.section}] {src.chunk.title}
                    </span>
                    <span className="shrink-0 font-bold text-emerald-600 dark:text-emerald-400">
                      {pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Resume RAG Assistant"
          className={`mb-3 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/40 transition-all duration-200 dark:border-slate-700/80 dark:bg-slate-900 ${
            expanded
              ? 'h-[620px] max-h-[85vh] w-[calc(100vw-2rem)] sm:w-[540px]'
              : 'h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] sm:w-[420px]'
          }`}
        >
          {/* Top Gradient Accent Bar */}
          <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />

          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/95">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src={profilePhoto}
                  alt={portfolioData.personal.name}
                  className="h-9 w-9 rounded-full border-2 border-emerald-500/70 object-cover object-top"
                />
                <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-950" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Resume RAG Assistant
                  </h3>
                  <span className="rounded-md bg-gradient-to-r from-emerald-500/20 to-sky-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    RAG
                  </span>
                </div>
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {phase === 'retrieving'
                    ? 'Searching resume chunks...'
                    : phase === 'streaming'
                    ? 'Streaming grounded answer...'
                    : 'Ready • Grounded in Jayesh’s resume'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                title={expanded ? 'Compact view' : 'Expand view'}
                aria-label={expanded ? 'Compact view' : 'Expand view'}
                className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 sm:flex dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {expanded ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Close assistant"
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </span>

                <div
                  className={`max-w-[85%] space-y-2 ${
                    msg.role === 'user' ? 'items-end text-right' : ''
                  }`}
                >
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'rounded-tr-sm bg-gradient-to-br from-sky-600 to-sky-700 text-xs leading-relaxed text-white shadow-sm sm:text-[13px]'
                        : 'rounded-tl-sm border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-200'
                    }`}
                  >
                    {msg.role === 'user' ? msg.text : renderAssistantBody(msg)}
                  </div>

                  {msg.role === 'assistant' &&
                    !msg.isStreaming &&
                    msg.rag &&
                    renderSources(msg.id, msg.rag.sources)}
                </div>
              </div>
            ))}

            {/* Retrieval Loading Indicator */}
            {phase === 'retrieving' && (
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
                  <Sparkles className="h-4 w-4 animate-spin" />
                </span>
                <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  Retrieving top resume chunks...
                </div>
              </div>
            )}

            {/* Quick Prompts Grid */}
            {showPrompts && phase === 'idle' && (
              <div className="pt-1">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Quick Recruiter Prompts
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SUGGESTED_PROMPTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => submitQuestion(item.question)}
                        className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 text-left transition-all hover:border-emerald-500/50 hover:bg-emerald-500/5 dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-emerald-500/50"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform group-hover:scale-110 dark:text-emerald-400" />
                        <span className="truncate text-[11px] font-semibold text-slate-700 group-hover:text-emerald-700 dark:text-slate-200 dark:group-hover:text-emerald-300">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Input Bar + Prompts Toggle */}
          <div className="border-t border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2 flex items-center justify-between px-0.5">
              <button
                type="button"
                onClick={() => setShowPrompts((prev) => !prev)}
                className="font-mono text-[10px] font-semibold text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
              >
                {showPrompts ? 'Hide quick prompts' : 'Show quick prompts'}
              </button>
              <span className="font-mono text-[10px] text-slate-400">
                TF-IDF + Keyword RAG
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Java, RAGAssist, AWS, education..."
                disabled={phase !== 'idle'}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:bg-slate-900"
              />
              <button
                type="submit"
                disabled={!input.trim() || phase !== 'idle'}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-sm transition-all hover:from-emerald-500 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Launcher Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:from-emerald-500 hover:to-sky-500"
        >
          <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
          <span>{isOpen ? 'Close Resume AI' : 'Ask Resume AI'}</span>
        </button>
      </div>
    </div>
  );
}
