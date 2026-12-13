import { useMemo, useState } from 'react';
import {
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';
import { Reveal } from './Reveal';

const iconMap: Record<SkillCategory['icon'], typeof Cpu> = {
  cpu: Cpu,
  layers: Layers,
  database: Database,
  cloud: Cloud,
  git: GitBranch,
  wrench: Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = portfolioData.skillCategories;

  const totalSkills = useMemo(
    () => categories.reduce((sum, c) => sum + c.skills.length, 0),
    [categories]
  );

  const visibleCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories
      .filter((c) => selectedCategory === 'all' || c.id === selectedCategory)
      .map((c) => ({
        ...c,
        skills: q
          ? c.skills.filter(
              (skill) =>
                skill.toLowerCase().includes(q) ||
                c.title.toLowerCase().includes(q)
            )
          : c.skills,
      }))
      .filter((c) => c.skills.length > 0);
  }, [categories, selectedCategory, searchQuery]);

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-slate-50/70 py-10 sm:py-14 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  02 // Technical Skills
                </p>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {totalSkills} Skills
                </span>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Full-Spectrum Backend &amp; Cloud Stack
              </h2>
            </div>

            {/* Quick Skill Search */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skill (e.g. AWS, Spring, Vector)..."
                aria-label="Search technical skills"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-emerald-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:bg-slate-900"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              All ({categories.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        {visibleCategories.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No skill matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((category, idx) => {
              const Icon = iconMap[category.icon];
              return (
                <Reveal key={category.id} delayMs={idx * 40}>
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:text-sky-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                            {category.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        {category.skills.length}
                      </span>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:text-emerald-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
