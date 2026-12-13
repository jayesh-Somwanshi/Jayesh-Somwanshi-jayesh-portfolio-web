import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Send,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import profilePhoto from '../assets/jayesh-profile.jpg';

type FormStatus = 'idle' | 'submitting' | 'success' | 'fallback';

interface FormState {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  subject: string;
  message: string;
}

const inquiryOptions = [
  'Job Opportunity / Recruiter',
  'Backend / Java Consulting',
  'AI / Microservices Project',
  'General Inquiry',
];

const inputClassName =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:bg-slate-900';

const initialForm: FormState = {
  name: '',
  email: '',
  company: '',
  inquiryType: inquiryOptions[0],
  subject: '',
  message: '',
};

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const { personal } = portfolioData;
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'message' | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleCopy = async (value: string, key: 'email' | 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (key === 'email') onNotify(`Copied email: ${value}`);
      if (key === 'phone') onNotify(`Copied phone number: ${personal.phoneFormatted}`);
      if (key === 'message') onNotify('Copied formatted message to clipboard');
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Ignore if clipboard permission blocked
    }
  };

  const buildMailtoHref = () => {
    const subjectText = form.subject.trim()
      ? `[${form.inquiryType}] ${form.subject.trim()}`
      : `[Portfolio Inquiry] ${form.inquiryType} from ${form.name || 'Visitor'}`;
    const bodyLines = [
      `Hi Jayesh,`,
      ``,
      form.message.trim() || 'I visited your portfolio and would like to connect with you.',
      ``,
      `---`,
      `Sender: ${form.name || 'N/A'}`,
      `Email: ${form.email || 'N/A'}`,
      `Company / Organization: ${form.company || 'N/A'}`,
      `Inquiry Type: ${form.inquiryType}`,
    ].join('\n');

    return `mailto:${personal.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg('');
    setStatus('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            company: form.company.trim() || 'Not specified',
            inquiry_type: form.inquiryType,
            _subject: form.subject.trim()
              ? `[Portfolio] ${form.subject.trim()}`
              : `[Portfolio] ${form.inquiryType} from ${form.name.trim()}`,
            message: form.message.trim(),
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission endpoint returned non-OK status');
      }

      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('fallback');
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-50/80 py-10 sm:py-14 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            06 // Contact &amp; Hire Me
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Let&apos;s Build Scalable Systems Together
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Looking for a dedicated Java, Spring Boot, Microservices, or AI-integration engineer?
            Reach out directly via message, email, phone, WhatsApp, or LinkedIn.
          </p>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Compact Profile Strip */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-4 dark:border-slate-800 dark:bg-slate-900/80">
              <img
                src={profilePhoto}
                alt={personal.name}
                className="h-12 w-12 shrink-0 rounded-full border-2 border-emerald-500/60 object-cover object-top sm:h-14 sm:w-14"
              />
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-slate-900 dark:text-white">
                  {personal.name}
                </p>
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {personal.headline} &bull; {personal.experienceYears} Years Exp
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {personal.location}
                </p>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-start justify-between gap-2 sm:gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="block break-all font-mono text-xs font-semibold text-slate-900 hover:text-emerald-600 sm:text-sm dark:text-white dark:hover:text-emerald-400"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personal.email, 'email')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-start justify-between gap-2 sm:gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={personal.phoneHref}
                      className="block font-mono text-xs font-semibold text-slate-900 hover:text-sky-600 sm:text-sm dark:text-white dark:hover:text-sky-400"
                    >
                      {personal.phoneFormatted}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personal.phoneRaw, 'phone')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={personal.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold whitespace-nowrap text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-sky-400"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  Call Directly
                </a>
                <a
                  href={personal.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600/10 px-3 py-2 text-xs font-semibold whitespace-nowrap text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white dark:text-emerald-300"
                >
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  WhatsApp Chat
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-sky-500/50 sm:gap-3 sm:p-5 dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  <p className="break-all font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-white">
                    {personal.linkedinDisplay}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            </a>

            {/* Download Resume PDF */}
            <div className="flex items-center gap-2">
              <a
                href={personal.resumePdfUrl}
                download={personal.resumeFileName}
                className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-xs font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 sm:px-5 sm:py-4 sm:text-sm"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span className="truncate">Download Resume (PDF)</span>
              </a>
              <a
                href={personal.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View Resume PDF in new tab"
                aria-label="View Resume PDF in new tab"
                className="flex shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-700 shadow-sm transition-colors hover:border-emerald-500/50 hover:text-emerald-600 sm:py-4 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:text-emerald-400"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Fill out the form below — it sends directly to{' '}
              <span className="font-mono text-slate-700 dark:text-slate-200">
                {personal.email}
              </span>
              .
            </p>

            {status === 'success' && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <p className="font-semibold">Message sent successfully!</p>
                  <p className="mt-0.5 text-xs opacity-90">
                    Thank you for reaching out. Jayesh will respond to your email shortly.
                  </p>
                </div>
              </div>
            )}

            {status === 'fallback' && (
              <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div>
                    <p className="font-semibold">
                      Direct form delivery could not reach the relay right now.
                    </p>
                    <p className="mt-1 text-xs opacity-90">
                      Use one of the instant options below to send your pre-filled message right
                      away:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nSubject: ${form.subject}\n\n${form.message}`,
                            'message'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 px-3 py-1.5 text-xs font-semibold hover:bg-amber-500/10"
                      >
                        {copiedKey === 'message' ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied Message
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs font-medium text-rose-700 dark:text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Optional"
                    className={inputClassName}
                  />
                </div>

                <div ref={dropdownRef} className="relative">
                  <label
                    id="contact-type-label"
                    htmlFor="contact-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Inquiry Type
                  </label>
                  <button
                    id="contact-type"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-labelledby="contact-type-label contact-type"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-sm text-slate-900 outline-none transition-colors hover:border-emerald-500/60 focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-emerald-500/60 dark:focus:border-emerald-500 dark:focus:bg-slate-900"
                  >
                    <span className="truncate">{form.inquiryType}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        dropdownOpen ? 'rotate-180 text-emerald-500' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      aria-labelledby="contact-type-label"
                      className="absolute z-30 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                    >
                      {inquiryOptions.map((option) => {
                        const isSelected = form.inquiryType === option;
                        return (
                          <li key={option}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setForm({ ...form, inquiryType: option });
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                                isSelected
                                  ? 'bg-emerald-600 font-semibold text-white'
                                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                              }`}
                            >
                              <span>{option}</span>
                              {isSelected && <Check className="h-4 w-4 shrink-0" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. Senior Java Backend Developer Opportunity"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, project requirements, or interview availability..."
                  className={`${inputClassName} resize-y`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
                </button>

                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  Open in Email App
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

