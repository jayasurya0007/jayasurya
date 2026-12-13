import { useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';
import './lib/fontawesome';

function MainContent() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const contactRef = useRef(null);

  const sectionRefs = {
    home: homeRef,
    about: aboutRef,
    projects: projectsRef,
    skills: skillsRef,
    experience: experienceRef,
    contact: contactRef,
  };

  const scrollToSection = (elementRef) => {
    elementRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar
        scrollToSection={scrollToSection}
        sectionRefs={sectionRefs}
      />

      <main className="content">
        <section ref={homeRef} id="home">
          <Home />
        </section>

        <div className="dither-strip" aria-hidden="true" />

        <section ref={aboutRef} id="about">
          <About />
        </section>

        <div className="dither-strip" aria-hidden="true" />

        <section ref={projectsRef} id="projects">
          <Projects />
        </section>

        <div className="dither-strip" aria-hidden="true" />

        <section ref={skillsRef} id="skills">
          <Skills />
        </section>

        <div className="dither-strip" aria-hidden="true" />

        <section ref={experienceRef} id="experience">
          <Experience />
        </section>

        <section ref={contactRef} id="contact">
          <Contact />
        </section>
      </main>

      <Footer scrollToSection={scrollToSection} sectionRefs={sectionRefs} />
    </div>
  );
}

function App() {
  return <MainContent />;
}

export default App;
