import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CertificatesPage } from './components/CertificatesPage';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import {
  CERTIFICATE_CATEGORIES,
  type CertificateCategory,
} from './data/certificates';
import type { ProjectRecord } from './data/portfolio';

function parseCertificatesHash(): {
  isOpen: boolean;
  category: CertificateCategory;
} {
  if (typeof window === 'undefined') {
    return { isOpen: false, category: 'Cisco' };
  }
  const hash = window.location.hash;
  if (!hash.startsWith('#/certificates')) {
    return { isOpen: false, category: 'Cisco' };
  }
  const queryStart = hash.indexOf('?');
  if (queryStart >= 0) {
    const params = new URLSearchParams(hash.slice(queryStart + 1));
    const cat = params.get('category') as CertificateCategory | null;
    if (cat && CERTIFICATE_CATEGORIES.includes(cat)) {
      return { isOpen: true, category: cat };
    }
  }
  return { isOpen: true, category: 'Cisco' };
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(
    null,
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const [certPageState, setCertPageState] = useState<{
    isOpen: boolean;
    category: CertificateCategory;
  }>(() => parseCertificatesHash());

  useEffect(() => {
    const onHashChange = () => {
      setCertPageState(parseCertificatesHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenCertificates = (category: CertificateCategory = 'Cisco') => {
    const nextHash =
      category === 'Cisco'
        ? '#/certificates'
        : `#/certificates?category=${encodeURIComponent(category)}`;
    window.location.hash = nextHash;
    setCertPageState({ isOpen: true, category });
  };

  const handleBackFromCertificates = () => {
    setCertPageState({ isOpen: false, category: 'Cisco' });
    window.history.replaceState(null, '', '#achievements');
    window.requestAnimationFrame(() => {
      const section = document.getElementById('achievements');
      if (section) {
        section.scrollIntoView({ behavior: 'auto' });
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      {certPageState.isOpen ? (
        <CertificatesPage
          initialCategory={certPageState.category}
          onBack={handleBackFromCertificates}
        />
      ) : (
        <div className="relative min-h-screen bg-[#080B14] text-[#F1F5F9]">
          <CursorGlow />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#060913]"
          >
            Skip to main content
          </a>

          <Navbar onOpenResume={() => setResumeOpen(true)} />

          <main id="main-content" className="relative z-10">
            <Hero />
            <About onOpenResume={() => setResumeOpen(true)} />
            <Skills />
            <Projects onSelectProject={setSelectedProject} />
            <Experience />
            <Education />
            <Certifications onExploreCertificates={handleOpenCertificates} />
            <Contact />
          </main>

          <Footer />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      )}
    </MotionConfig>
  );
}
