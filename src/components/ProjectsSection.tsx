import { useState } from 'react';
import { ArrowRight, LayoutGrid, Server, Sparkles } from 'lucide-react';
import { portfolioData, ProjectInitiative } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onAskProject: (question: string) => void;
}

const shortTitles: Record<string, string> = {
  'edtech-lms': 'EdTech LMS',
  ragassist: 'RAGAssist AI',
  'ai-ad-generator': 'AI Ad Generator',
  'bank-management': 'Bank System',
};

export function ProjectsSection({ onAskProject }: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(portfolioData.projects[0].id);
  const [viewAll, setViewAll] = useState(false);

  const isAiProject = (id: string) => id === 'ragassist' || id === 'ai-ad-generator';

  const visibleProjects: ProjectInitiative[] = viewAll
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.id === selectedId);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/80 bg-slate-50/70 py-10 sm:py-14 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                04 // Featured Systems &amp; Projects
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Production Architectures Delivered
              </h2>
            </div>

            {/* Project Tabs + View All Toggle */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select featured project">
              {portfolioData.projects.map((proj) => {
                const isActive = !viewAll && selectedId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedId(proj.id);
                      setViewAll(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {shortTitles[proj.id] ?? proj.title}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setViewAll((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewAll
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                {viewAll ? 'Tabbed View' : 'View All (4)'}
              </button>
            </div>
          </div>
        </Reveal>

        <div className={`mt-6 grid gap-5 ${viewAll ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 50}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-500/45 sm:p-6 dark:border-slate-800 dark:bg-slate-900/75">
                <div className={`grid gap-6 ${!viewAll ? 'lg:grid-cols-12 lg:items-start' : ''}`}>
                  {/* Left: Overview & Highlights */}
                  <div className={!viewAll ? 'min-w-0 lg:col-span-7' : 'min-w-0'}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                        {isAiProject(project.id) ? (
                          <Sparkles className="h-3 w-3" />
                        ) : (
                          <Server className="h-3 w-3" />
                        )}
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.company}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-emerald-600 sm:text-xl dark:text-white dark:group-hover:text-emerald-400">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: System Flow + Stack */}
                  <div className={!viewAll ? 'min-w-0 space-y-4 lg:col-span-5' : 'mt-4 space-y-4'}>
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        System Flow
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.architectureFlow.map((node, nodeIdx) => (
                          <div key={node} className="flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                                {nodeIdx + 1}
                              </span>
                              {node}
                            </span>
                            {nodeIdx < project.architectureFlow.length - 1 && (
                              <ArrowRight className="h-3 w-3 shrink-0 text-emerald-500" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        Impact: {project.impactMetric}
                      </span>

                      <button
                        type="button"
                        onClick={() => onAskProject(`Tell me in detail about ${project.title}`)}
                        className="inline-flex items-center gap-1 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                      >
                        <Sparkles className="h-3 w-3" />
                        Ask Resume AI
                      </button>
                    </div>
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
