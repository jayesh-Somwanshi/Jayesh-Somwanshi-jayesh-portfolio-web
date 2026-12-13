import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  FileText,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import profilePhoto from '../assets/jayesh-profile.jpg';

interface HeroProps {
  onOpenRag: () => void;
  onNotify: (message: string) => void;
}

export function Hero({ onOpenRag, onNotify }: HeroProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const { personal, metrics } = portfolioData;

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(
        field === 'email'
          ? `Copied email: ${text}`
          : `Copied phone number: ${personal.phoneFormatted}`
      );
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern pt-8 pb-10 sm:pt-12 sm:pb-14 dark:border-slate-800/80"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </div>

            <h1 className="mt-5 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-700 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl dark:from-white dark:via-slate-100 dark:to-emerald-300">
              {personal.name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-emerald-600 sm:text-xl dark:text-emerald-400">
              {personal.headline} &bull; {personal.subHeadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Engineering scalable backend architectures with{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                Java, Spring Boot &amp; Microservices
              </span>
              , designing zero-data-loss RESTful APIs, deploying on{' '}
              <span className="font-semibold text-slate-900 dark:text-white">AWS Cloud</span>, and
              building intelligent{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                AI / RAG &amp; Vector Search
              </span>{' '}
              microservices.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 sm:px-5 sm:py-3 sm:text-sm"
              >
                Get In Touch
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={personal.resumePdfUrl}
                download={personal.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-all hover:-translate-y-0.5 hover:bg-emerald-500/20 sm:px-4 sm:py-3 sm:text-sm dark:text-emerald-300"
              >
                <FileText className="h-4 w-4" />
                Resume (PDF)
              </a>

              <button
                type="button"
                onClick={onOpenRag}
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3.5 py-2.5 text-xs font-semibold text-sky-700 transition-all hover:-translate-y-0.5 hover:bg-sky-500/20 sm:px-4 sm:py-3 sm:text-sm dark:text-sky-300"
              >
                <Sparkles className="h-4 w-4" />
                Ask Resume AI
              </button>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-sky-500/60 hover:text-sky-600 sm:px-4 sm:py-3 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4 text-sky-500" />
                LinkedIn
              </a>
            </div>

            {/* Direct Contact Quick Strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              <button
                type="button"
                onClick={() => handleCopy(personal.email, 'email')}
                className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-emerald-500" />
                <span className="truncate font-mono text-xs sm:text-sm">{personal.email}</span>
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(personal.phoneRaw, 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
              >
                <Phone className="h-4 w-4 text-sky-500" />
                <span className="font-mono text-xs sm:text-sm">{personal.phoneFormatted}</span>
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                )}
              </button>

              <span className="inline-flex items-center gap-1.5 px-2 py-1">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-xs sm:text-sm">Ahmedabad &amp; Pune, India</span>
              </span>
            </div>
          </div>

          {/* Right Executive Portrait Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-[295px] sm:max-w-xs lg:max-w-sm">
              {/* Decorative Gradient Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-emerald-500/40 via-sky-500/30 to-transparent blur-sm"
              />

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 dark:border-slate-700/80 dark:bg-slate-900">
                <div className="aspect-[4/4.6] w-full overflow-hidden bg-slate-800">
                  <img
                    src={profilePhoto}
                    alt="Jayesh Somwanshi — Software Developer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                {/* Clean Caption Panel Below Photo (Zero Overlap) */}
                <div className="border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                        {personal.name}
                      </p>
                      <p className="truncate font-mono text-[11px] font-medium text-emerald-600 sm:text-xs dark:text-emerald-400">
                        Jr. Java Developer @ Infusion Analysts
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      3.3+ Yrs
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                      Java &amp; Spring Boot
                    </span>
                    <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:text-sky-300">
                      RAG &amp; LLMs
                    </span>
                    <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                      AWS Cloud
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="group rounded-2xl border border-slate-200/90 bg-white/90 p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 sm:p-4 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 transition-colors group-hover:text-emerald-600 sm:text-xs dark:text-slate-400 dark:group-hover:text-emerald-400">
                {metric.label}
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900 sm:text-2xl dark:text-white">
                {metric.value}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 sm:text-xs dark:text-slate-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

