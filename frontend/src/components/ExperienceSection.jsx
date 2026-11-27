import { useState } from 'react';
import { EXPERIENCE } from '../data/profileData';

const ExperienceSection = () => {
  const [selectedRoleId, setSelectedRoleId] = useState(EXPERIENCE[0].id);
  const [selectedPillarId, setSelectedPillarId] = useState('all');

  const currentRole =
    EXPERIENCE.find((role) => role.id === selectedRoleId) || EXPERIENCE[0];

  const handleRoleChange = (roleId) => {
    setSelectedRoleId(roleId);
    setSelectedPillarId('all');
  };

  const visiblePillars =
    selectedPillarId === 'all'
      ? currentRole.pillars
      : currentRole.pillars.filter((p) => p.id === selectedPillarId);

  return (
    <section
      id="experience"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            01. Experience
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Enterprise Security &amp; AI Defense
          </h2>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-md">
          Hands-on operational ownership across cloud posture remediation, architecture governance, and adversarial AI testing.
        </p>
      </div>

      {/* Two-Column Interactive Role Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Role Timeline Switcher */}
        <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="Career roles">
          {EXPERIENCE.map((item) => {
            const isSelected = item.id === currentRole.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleRoleChange(item.id)}
                className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isSelected
                    ? 'bg-white dark:bg-[#111113] border-zinc-300 dark:border-zinc-700'
                    : 'bg-transparent border-transparent hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums mb-1.5">
                  <span>{item.period}</span>
                  <span>{item.type}</span>
                </div>
                <div
                  className={`font-display text-base font-semibold ${
                    isSelected
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {item.role}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                  {item.company} · {item.location}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Role Detail & Interactive Practice Pillar Filter */}
        <div className="lg:col-span-8 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {currentRole.role}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  {currentRole.company}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentRole.location}</span>
              </div>
            </div>

            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0 pt-1">
              {currentRole.period}
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 py-6">
            {currentRole.overview}
          </p>

          {/* Interactive Pillar Filter (only shown when role has multiple practice pillars) */}
          {currentRole.pillars.length > 1 && (
            <div className="pb-6 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedPillarId('all')}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedPillarId === 'all'
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                }`}
              >
                All Pillars ({currentRole.pillars.length})
              </button>
              {currentRole.pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    selectedPillarId === pillar.id
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                  }`}
                >
                  {pillar.title}
                </button>
              ))}
            </div>
          )}

          {/* Pillars List separated by clean hairlines (no nested cards-within-cards) */}
          <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-t border-zinc-200/80 dark:border-zinc-800/80">
            {visiblePillars.map((pillar, idx) => (
              <div key={pillar.id} className="py-5 first:pt-6 last:pb-0 space-y-2.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {pillar.title}
                  </h4>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 pl-7">
                  {pillar.description}
                </p>
                <div className="pl-7 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {pillar.tools.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
