import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../data/profileData';
import ProjectModal from './ProjectModal';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Featured on Resume' },
  { id: 'Security & Systems', label: 'Security & Systems' },
  { id: 'Web & Data', label: 'Web & Data' },
];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalState, setModalState] = useState({ project: null, tab: 'overview' });

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    return project.category === activeFilter;
  });

  const openProject = (project, tab = 'overview') => {
    setModalState({ project, tab });
  };

  return (
    <section
      id="projects"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            03. Selected Projects
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Systems, Cryptography &amp; Tooling
          </h2>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isSelected
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {filteredProjects.map((project, index) => {
          const isFeatured = project.featured;
          return (
            <article
              key={project.id}
              className={`group flex flex-col justify-between bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-2xl p-6 sm:p-8 transition-colors duration-150 ${
                isFeatured ? 'lg:col-span-6' : 'lg:col-span-6'
              }`}
            >
              <div className="space-y-5">
                {/* Quiet unboxed kicker metadata */}
                <div className="flex items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>
                    0{index + 1} · {project.category}
                  </span>
                  <span>{isFeatured ? 'Resume Highlight' : 'Open Source'}</span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    <button
                      type="button"
                      onClick={() => openProject(project, 'overview')}
                      className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {project.subtitle}
                  </div>
                </div>

                {/* Description */}
                <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.shortDescription}
                </p>

                {/* Unboxed tech stack */}
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-1">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {/* Action Footer */}
              <div className="mt-8 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.hasInteractiveLab ? (
                    <button
                      type="button"
                      onClick={() => openProject(project, 'lab')}
                      className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{project.labLabel}</span>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => openProject(project, 'overview')}
                    className="min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Architecture Notes
                  </button>
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <ProjectModal
        project={modalState.project}
        initialTab={modalState.tab}
        onClose={() => setModalState({ project: null, tab: 'overview' })}
      />
    </section>
  );
};

export default ProjectsSection;
