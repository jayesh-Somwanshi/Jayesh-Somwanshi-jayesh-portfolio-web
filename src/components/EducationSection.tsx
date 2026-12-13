import { GraduationCap, Award, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section id="education" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            05 // Education
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Academic Background
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {portfolioData.education.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={idx * 70}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Award className="h-3.5 w-3.5" />
                  {edu.cgpa}
                </span>
              </div>

              <h3 className="mt-3.5 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-sky-600 dark:text-sky-400">
                {edu.institution}
              </p>

              <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                Graduated: {edu.graduated}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                {edu.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

