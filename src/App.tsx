import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeRagAssistant } from './components/ResumeRagAssistant';
import { ScrollProgress } from './components/ScrollProgress';
import { Toast } from './components/Toast';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [ragOpen, setRagOpen] = useState(false);
  const [queuedQuestion, setQueuedQuestion] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleAskProject = (question: string) => {
    setQueuedQuestion(question);
    setRagOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <ScrollProgress />
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenRag={() => setRagOpen(true)}
      />
      <main>
        <Hero onOpenRag={() => setRagOpen(true)} onNotify={showToast} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection onAskProject={handleAskProject} />
        <EducationSection />
        <ContactSection onNotify={showToast} />
      </main>
      <Footer />
      <ResumeRagAssistant
        isOpen={ragOpen}
        onToggle={() => setRagOpen((prev) => !prev)}
        onClose={() => setRagOpen(false)}
        queuedQuestion={queuedQuestion}
        onClearQueuedQuestion={() => setQueuedQuestion(null)}
      />
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
