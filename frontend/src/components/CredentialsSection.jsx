import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SECURITY_LABS,
} from '../data/profileData';

const CredentialsSection = () => {
  const [selectedLab, setSelectedLab] = useState(SECURITY_LABS[0].platform);

  const activeLab =
    SECURITY_LABS.find((lab) => lab.platform === selectedLab) || SECURITY_LABS[0];

  return (
    <section
      id="credentials"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      {/* Header */}
      <div className="space-y-3 mb-12">
        <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
          04. Education &amp; Credentials
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Academic Foundation &amp; Certifications
        </h2>
      </div>

      {/* 2-Column Balanced Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Education & Languages */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-5">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Education
            </h3>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {edu.institution}
                  </p>
                  <div className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums pt-0.5">
                    {edu.metric}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-2.5">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Languages
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              {PROFILE.languages.join(' · ')}
            </p>
          </div>
        </div>

        {/* Right Column: Certifications & Security Labs */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-5">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Industry Certifications
            </h3>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {cert.name}
                    </h4>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hands-on Security Labs Interactive Switcher */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Security Labs &amp; CTF Practice
            </h3>

            <div
              role="tablist"
              aria-label="Security lab platforms"
              className="flex flex-wrap gap-1.5"
            >
              {SECURITY_LABS.map((lab) => {
                const isSelected = lab.platform === activeLab.platform;
                return (
                  <button
                    key={lab.platform}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedLab(lab.platform)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {lab.platform}
                  </button>
                );
              })}
            </div>

            <div className="p-5 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-2">
              <div className="font-mono text-xs text-blue-600 dark:text-blue-400">
                {activeLab.focus}
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activeLab.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
