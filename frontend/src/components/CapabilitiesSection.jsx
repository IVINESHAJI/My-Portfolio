import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/profileData';

const CapabilitiesSection = () => {
  const [activeDomainId, setActiveDomainId] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDomains = useMemo(() => {
    return SKILL_DOMAINS.filter((domain) => {
      if (activeDomainId !== 'all' && domain.id !== activeDomainId) {
        return false;
      }
      if (!normalizedQuery) return true;
      const matchesCategory = domain.category.toLowerCase().includes(normalizedQuery);
      const matchesDesc = domain.description.toLowerCase().includes(normalizedQuery);
      const matchesItem = domain.items.some((item) =>
        item.toLowerCase().includes(normalizedQuery)
      );
      return matchesCategory || matchesDesc || matchesItem;
    });
  }, [activeDomainId, normalizedQuery]);

  const totalMatchingSkills = useMemo(() => {
    return filteredDomains.reduce((acc, domain) => {
      if (!normalizedQuery) return acc + domain.items.length;
      return (
        acc +
        domain.items.filter((item) => item.toLowerCase().includes(normalizedQuery)).length
      );
    }, 0);
  }, [filteredDomains, normalizedQuery]);

  return (
    <section
      id="capabilities"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            02. Technical Capabilities
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Security Stack &amp; Competencies
          </h2>
        </div>

        {/* Interactive Skill Search */}
        <div className="w-full lg:w-80 relative">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter skills (e.g. PyRIT, Purview, Docker)"
            aria-label="Filter technical skills and tools"
            className="w-full min-h-[42px] pl-10 pr-9 py-2 text-sm bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear skill filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Domain Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
        <div
          role="tablist"
          aria-label="Filter capability domains"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeDomainId === 'all'}
            onClick={() => setActiveDomainId('all')}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeDomainId === 'all'
                ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
            }`}
          >
            All Domains
          </button>
          {SKILL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={activeDomainId === domain.id}
              onClick={() => setActiveDomainId(domain.id)}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                activeDomainId === domain.id
                  ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
              }`}
            >
              {domain.shortLabel}
            </button>
          ))}
        </div>

        <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums whitespace-nowrap">
          {filteredDomains.length} {filteredDomains.length === 1 ? 'domain' : 'domains'}
          {normalizedQuery ? ` · ${totalMatchingSkills} matches` : ''}
        </div>
      </div>

      {/* Editorial Capability Matrix (Zero-Pill Unboxed Typographic Rows) */}
      {filteredDomains.length === 0 ? (
        <div className="py-12 px-6 text-center bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
            No capabilities matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveDomainId('all');
            }}
            className="min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
          {filteredDomains.map((domain, idx) => (
            <div
              key={domain.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {domain.category}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 pl-6">
                  {domain.description}
                </p>
              </div>

              <div className="lg:col-span-8 pl-6 lg:pl-0">
                <p className="text-[15px] leading-[1.9] text-zinc-800 dark:text-zinc-200">
                  {domain.items.map((item, i) => {
                    const isMatch =
                      normalizedQuery &&
                      item.toLowerCase().includes(normalizedQuery);
                    return (
                      <span key={item}>
                        <span
                          className={
                            isMatch
                              ? 'text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-500/50 underline-offset-4'
                              : ''
                          }
                        >
                          {item}
                        </span>
                        {i < domain.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none"
                          >
                            ·
                          </span>
                        )}
                      </span>
                    );
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CapabilitiesSection;
