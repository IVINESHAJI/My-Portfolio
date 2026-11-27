import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CryptoProtocolLab, OrderBookLab } from './InteractiveLabs';

const ProjectModal = ({ project, initialTab = 'overview', onClose }) => {
  const [activeTab, setActiveTab] = useState(
    project?.hasInteractiveLab ? initialTab : 'overview'
  );

  useEffect(() => {
    setActiveTab(project?.hasInteractiveLab ? initialTab : 'overview');
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-zinc-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-6 border-b border-zinc-200 dark:border-zinc-800 flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.subtitle}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher when Interactive Lab exists */}
        {project.hasInteractiveLab && (
          <div className="px-6 sm:px-8 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 flex items-center justify-between gap-4">
            <div className="inline-flex items-center p-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`min-h-[34px] px-3.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                Overview &amp; Architecture
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lab')}
                className={`min-h-[34px] px-3.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'lab'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                Interactive Sandbox
              </button>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Press ESC to close
            </span>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {activeTab === 'lab' && project.hasInteractiveLab ? (
            project.labType === 'crypto' ? (
              <CryptoProtocolLab />
            ) : (
              <OrderBookLab />
            )
          ) : (
            <div className="space-y-8">
              <div className="space-y-2.5">
                <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Summary
                </h4>
                <p className="text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {project.shortDescription}
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Engineering &amp; Security Highlights
                </h4>
                <ul className="space-y-3">
                  {project.architectureNotes.map((note, idx) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 pt-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Technologies
                </h4>
                <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>View Repository on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
