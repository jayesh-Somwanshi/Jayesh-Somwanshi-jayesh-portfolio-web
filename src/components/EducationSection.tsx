import { GraduationCap, Award, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            05 // Education
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic Background
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolioData.education.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={idx * 80}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 sm:p-7 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Award className="h-3.5 w-3.5" />
                  {edu.cgpa}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-semibold text-sky-600 dark:text-sky-400">
                {edu.institution}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                Graduated: {edu.graduated}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                {edu.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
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

