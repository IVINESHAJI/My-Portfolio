import { useState } from 'react';
import { ArrowUpRight, Download, Printer } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
} from '../data/profileData';
import { downloadResumePdf } from '../utils/resumeDownload';

const ResumeView = () => {
  const [downloading, setDownloading] = useState(false);
  const resumeProjects = PROJECTS.filter((p) => p.featured);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadResumePdf();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Action Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            Structured Resume Sheet
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Print-ready dossier synced with the uploaded InfoSec resume.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Sheet</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? 'Preparing PDF...' : 'Download Original PDF'}</span>
          </button>
        </div>
      </div>

      {/* Document Sheet */}
      <article className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-10 lg:p-12 space-y-10">
        {/* Top Identity */}
        <header className="pb-8 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {PROFILE.name}
            </h1>
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {PROFILE.role}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-0.5"
            >
              <span>{PROFILE.linkedinHandle}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <h2 className="md:col-span-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Summary
          </h2>
          <p className="md:col-span-9 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {PROFILE.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="md:col-span-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Experience
          </h2>
          <div className="md:col-span-9 space-y-8">
            {EXPERIENCE.map((role) => (
              <div key={role.id} className="space-y-3">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {role.role} — {role.company}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {role.period}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {role.location}
                  </div>
                </div>

                <ul className="space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {role.pillars.map((pillar) => (
                    <li key={pillar.id}>
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {pillar.title}:{' '}
                      </span>
                      {pillar.description}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="md:col-span-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Technical Skills &amp; Competencies
          </h2>
          <div className="md:col-span-9 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {SKILL_DOMAINS.map((domain) => (
              <p key={domain.id}>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {domain.category}:{' '}
                </span>
                {domain.items.join(', ')}
              </p>
            ))}
            <p>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                Languages:{' '}
              </span>
              {PROFILE.languages.join(', ')}
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="md:col-span-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Projects
          </h2>
          <div className="md:col-span-9 space-y-6">
            {resumeProjects.map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {project.title} — {project.subtitle}
                  </h3>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {project.stack.join(' · ')}
                </div>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="md:col-span-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Education &amp; Certifications
          </h2>
          <div className="md:col-span-9 space-y-5">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="space-y-0.5">
                <div className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {edu.degree}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                  {edu.institution} · {edu.metric} · {edu.period}
                </div>
              </div>
            ))}

            <div className="pt-2 text-sm text-zinc-700 dark:text-zinc-300">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                Certifications:{' '}
              </span>
              {CERTIFICATIONS.map((c) => `${c.name} (${c.issuer})`).join(' · ')}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};

export default ResumeView;
