import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandShell from './components/CommandShell';
import './App.css';
import './lib/fontawesome';

function MainContent() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const contactRef = useRef(null);

  const [shellOpen, setShellOpen] = useState(false);
  const [globalGlitch, setGlobalGlitch] = useState(0);

  const sectionRefs = {
    home: homeRef,
    about: aboutRef,
    projects: projectsRef,
    skills: skillsRef,
    experience: experienceRef,
    contact: contactRef,
  };

  useEffect(() => {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onShortcut = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShellOpen((prev) => !prev);
      } else if (e.key === '`' && tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        setShellOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  const scrollToSection = (elementRef) => {
    elementRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateById = (id) => {
    scrollToSection(sectionRefs[id]);
  };

  return (
    <div className="app">
      <Navbar
        scrollToSection={scrollToSection}
        sectionRefs={sectionRefs}
        onOpenShell={() => setShellOpen(true)}
      />

      <main className="content">
        <section ref={homeRef} id="home">
          <Home
            onOpenShell={() => setShellOpen(true)}
            onExploreProjects={() => navigateById('projects')}
            externalGlitchPulse={globalGlitch}
          />
        </section>

        <section ref={aboutRef} id="about">
          <About />
        </section>

        <section ref={projectsRef} id="projects">
          <Projects />
        </section>

        <section ref={skillsRef} id="skills">
          <Skills />
        </section>

        <section ref={experienceRef} id="experience">
          <Experience />
        </section>

        <section ref={contactRef} id="contact">
          <Contact />
        </section>
      </main>

      <Footer scrollToSection={scrollToSection} sectionRefs={sectionRefs} />

      <CommandShell
        isOpen={shellOpen}
        onClose={() => setShellOpen(false)}
        onNavigate={navigateById}
        onTriggerGlitch={() => setGlobalGlitch((n) => n + 1)}
      />
    </div>
  );
}

function App() {
  return <MainContent />;
}

export default App;
