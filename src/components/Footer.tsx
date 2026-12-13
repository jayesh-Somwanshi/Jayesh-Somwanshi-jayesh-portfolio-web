import { ArrowUp, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200 bg-white pt-8 pb-24 sm:py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {personal.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {year} {personal.name} &bull; Java, Spring Boot &amp; Microservices Engineer
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email Jayesh Somwanshi"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={personal.phoneHref}
            aria-label="Call Jayesh Somwanshi"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jayesh Somwanshi LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}

