import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import profileImage from '../assets/profile.png';
import {
  HERO_PRACTICES,
  KEY_CREDENTIALS,
  MARQUEE_ITEMS,
  PROFILE,
} from '../data/profileData';
import { downloadResumePdf } from '../utils/resumeDownload';

const HeroSection = ({
  viewMode,
  onChangeViewMode,
  darkMode,
  onToggleDarkMode,
  onNavigate,
  onOpenResume,
}) => {
  const [activePracticeId, setActivePracticeId] = useState(HERO_PRACTICES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [imgError, setImgError] = useState(false);

  const activePractice =
    HERO_PRACTICES.find((p) => p.id === activePracticeId) || HERO_PRACTICES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="overview" className="w-full">
      {/* Workspace Utility Toolbar (below header, keeps top bar clean) */}
      <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-[#111113]/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Interactive View Mode Switch */}
          <div
            role="tablist"
            aria-label="Presentation mode"
            className="inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'portfolio'}
              onClick={() => onChangeViewMode('portfolio')}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                viewMode === 'portfolio'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Interactive Portfolio
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'resume'}
              onClick={() => onChangeViewMode('resume')}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                viewMode === 'resume'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Resume Sheet
            </button>
          </div>

          {/* Utility Actions: Copy Email + Theme Switch */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-lg inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                  <span className="hidden sm:inline font-mono text-[12px]">{PROFILE.email}</span>
                  <span className="sm:hidden">Copy Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split-Screen Hero */}
      {viewMode === 'portfolio' && (
        <>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic Hierarchy & Single Focal CTA */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span>{PROFILE.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.location}</span>
                  </div>

                  <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 max-w-2xl">
                    {PROFILE.headline}
                  </h1>

                  <p className="text-[15px] sm:text-base leading-[1.7] text-zinc-600 dark:text-zinc-400 max-w-[65ch]">
                    {PROFILE.summary}
                  </p>
                </div>

                {/* Actions Row: 1 primary CTA + clean secondary links */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-offset-zinc-950"
                  >
                    <span>Start a Conversation</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] rounded-lg inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>Explore Projects</span>
                  </button>

                  <button
                    type="button"
                    disabled={downloadingPdf}
                    onClick={async () => {
                      setDownloadingPdf(true);
                      try {
                        await downloadResumePdf();
                      } finally {
                        setDownloadingPdf(false);
                      }
                    }}
                    className="min-h-[44px] px-3 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 disabled:opacity-60 inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                  >
                    <Download className="w-4 h-4" />
                    <span>{downloadingPdf ? 'Downloading...' : 'Download PDF'}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Editorial Portrait & Interactive Practice Switcher */}
              <div className="lg:col-span-5 flex flex-col bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
                {/* Portrait Header Band */}
                <div className="p-6 pb-5 flex items-center gap-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-700/80 shrink-0">
                    {!imgError ? (
                      <img
                        src={profileImage}
                        alt={PROFILE.name}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-zinc-500 dark:text-zinc-400">
                        IS
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                      {PROFILE.name}
                    </h2>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {PROFILE.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                        /
                      </span>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                        /
                      </span>
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline whitespace-nowrap"
                      >
                        PDF
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interactive Focus Area Explorer */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Core Practice Areas
                    </div>

                    <div
                      role="tablist"
                      aria-label="Core security practice areas"
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {HERO_PRACTICES.map((practice) => {
                        const isSelected = practice.id === activePractice.id;
                        return (
                          <button
                            key={practice.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActivePracticeId(practice.id)}
                            className={`min-h-[40px] px-3 py-2 text-left text-xs font-medium rounded-lg transition-colors duration-150 truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                              isSelected
                                ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                : 'bg-zinc-100/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                            }`}
                          >
                            {practice.title.split(' & ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {activePractice.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {activePractice.summary}
                    </p>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {activePractice.tools.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Key Credentials Strip (below Hero Split) */}
            <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_CREDENTIALS.map((cred) => (
                <div key={cred.label} className="space-y-1">
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {cred.label}
                  </div>
                  <div className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {cred.value}
                  </div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400">
                    {cred.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Editorial Marquee Divider Ribbon */}
          <div
            aria-hidden="true"
            className="w-full border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden py-3.5"
          >
            <div className="flex w-max animate-editorial-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="inline-flex items-center text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400 whitespace-nowrap"
                    >
                      <span className="px-5">{item}</span>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default HeroSection;
