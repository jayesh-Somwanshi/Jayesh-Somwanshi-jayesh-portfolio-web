import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            03 // Professional Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Career Timeline &amp; Engineering Impact
          </h2>
        </div>

        <div className="relative mt-12 space-y-10 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-slate-200 md:before:left-6 dark:before:bg-slate-800">
          {portfolioData.experience.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 80}>
              <article className="relative pl-12 md:pl-16">
              {/* Timeline Node */}
              <span
                className={`absolute top-1.5 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 md:left-3.5 ${
                  exp.current
                    ? 'border-emerald-500 bg-emerald-500/20'
                    : 'border-slate-400 bg-white dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.current ? 'bg-emerald-500' : 'bg-slate-400 dark:bg-slate-500'
                  }`}
                />
              </span>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
                {/* Role Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-base font-semibold text-sky-600 dark:text-sky-400">
                      <Briefcase className="h-4 w-4" />
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-medium text-slate-500 sm:items-end dark:text-slate-400">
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
                <div className="mt-6 space-y-8">
                  {exp.projects.map((proj) => (
                    <div key={proj.name}>
                      <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {proj.name}
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {proj.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

