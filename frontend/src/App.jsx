import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ProjectsSection from './components/ProjectsSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import ResumeView from './components/ResumeView';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/profileData';
import { downloadResumePdf } from './utils/resumeDownload';

const SECTION_IDS = ['overview', 'experience', 'capabilities', 'projects', 'contact'];

const ROUTE_TO_SECTION = {
  '/': 'overview',
  '/about': 'experience',
  '/projects': 'projects',
  '/contact': 'contact',
};

const PortfolioShell = () => {
  const location = useLocation();
  const [viewMode, setViewMode] = useState('portfolio');
  const [activeSection, setActiveSection] = useState('overview');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const scrollToSection = useCallback((sectionId) => {
    setViewMode('portfolio');
    setActiveSection(sectionId);
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  // Support legacy routes (/about, /projects, /contact) gracefully
  useEffect(() => {
    const mapped = ROUTE_TO_SECTION[location.pathname];
    if (mapped && mapped !== 'overview') {
      scrollToSection(mapped);
    }
  }, [location.pathname, scrollToSection]);

  // Active section scroll spy in portfolio mode
  useEffect(() => {
    if (viewMode !== 'portfolio') return undefined;

    const handleScroll = () => {
      const offset = window.scrollY + 140;
      let current = 'overview';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      <NavBar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onNavigate={scrollToSection}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        {viewMode === 'resume' ? (
          <ResumeView />
        ) : (
          <>
            <ExperienceSection />
            <CapabilitiesSection />
            <ProjectsSection />
            <CredentialsSection />
            <ContactSection onOpenResume={() => setResumeModalOpen(true)} />
          </>
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div>
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-zinc-100 inline-flex items-center gap-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-zinc-100 inline-flex items-center gap-1 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => downloadResumePdf()}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              Download Resume PDF
            </button>
          </div>
        </div>
      </footer>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onSwitchToResumeSheet={() => {
          setViewMode('resume');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<PortfolioShell />} />
      </Routes>
    </Router>
  );
}

export default App;