import { useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<string>(portfolioData.experience[0].id);

  const visibleExperience =
    activeTab === 'all'
      ? portfolioData.experience
      : portfolioData.experience.filter((e) => e.id === activeTab);

  return (
    <section id="experience" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              03 // Professional Experience
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Career Timeline &amp; Engineering Impact
            </h2>
          </div>

          {/* Company Switcher Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select company experience">
            {portfolioData.experience.map((exp) => (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={activeTab === exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === exp.id
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {exp.company}
              </button>
            ))}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Show Both
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {visibleExperience.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 60}>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/70">
                {/* Role Header */}
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 flex items-center gap-2 text-sm font-semibold text-sky-600 sm:text-base dark:text-sky-400">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-500 sm:flex-col sm:items-end dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Initiatives / Projects */}
                <div className="mt-5 grid gap-6 lg:grid-cols-2">
                  {exp.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className={`min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800/80 dark:bg-slate-950/50 ${
                        exp.projects.length === 1 ? 'lg:col-span-2' : ''
                      }`}
                    >
                      <h4 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
                        {proj.name}
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {proj.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
