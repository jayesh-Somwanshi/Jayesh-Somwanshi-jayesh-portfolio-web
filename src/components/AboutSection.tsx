import { ShieldCheck, Sparkles, Database, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

const pillarIcons = [ShieldCheck, Sparkles, Database];

export function AboutSection() {
  return (
    <section id="about" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              01 // Professional Summary
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Backend Systems Built for Scale, Security &amp; Intelligence
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {portfolioData.personal.summary}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/95">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  developer-profile.json
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                  ACTIVE
                </span>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-300">
                <div>
                  <span className="text-slate-500">{'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="text-sky-400">&quot;developer&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;Jayesh Somwanshi&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-sky-400">&quot;experience&quot;</span>:{' '}
                  <span className="text-amber-300">&quot;3.3+ years&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-sky-400">&quot;coreStack&quot;</span>: [
                  <span className="text-emerald-300">&quot;Java&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;Spring Boot&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;Microservices&quot;</span>],
                </div>
                <div className="pl-4">
                  <span className="text-sky-400">&quot;aiStack&quot;</span>: [
                  <span className="text-emerald-300">&quot;RAGAssist&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;OCR&quot;</span>,{' '}
                  <span className="text-emerald-300">&quot;Vector Search&quot;</span>],
                </div>
                <div className="pl-4">
                  <span className="text-sky-400">&quot;cloud&quot;</span>: [
                  <span className="text-emerald-300">&quot;AWS EC2/ECS/Lambda/RDS&quot;</span>]
                </div>
                <div>
                  <span className="text-slate-500">{'}'}</span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {portfolioData.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? ShieldCheck;
            return (
              <Reveal key={pillar.title} delayMs={index * 60}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 sm:p-5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

