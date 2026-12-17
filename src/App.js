import React, { useState, useEffect, useRef } from 'react';
import Header from './components/header';
import About from './components/about';
import Education from './components/education';
import Experience from './components/experience';
import Skills from './components/skills';
import Projects from './components/projects';
import ProjectDetail from './components/projectDetail';
import CvSection from './components/cvdownload';
import Contact from './components/contacts';
import './styles.css';
import './advanced.css';
import './sizing.css';
import './darkfx.css';

const getProjectSlug = () => {
  const match = window.location.hash.match(/^#\/project\/([\w-]+)/);
  return match ? match[1] : null;
};

document.body.setAttribute('data-theme', 'dark');

function App() {
  const [projectSlug, setProjectSlug] = useState(getProjectSlug);
  const previousSlug = useRef(projectSlug);

  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const onHashChange = () => setProjectSlug(getProjectSlug());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll handling when switching between the home page and a project page
  useEffect(() => {
    if (projectSlug) {
      window.scrollTo(0, 0);
    } else {
      const id = window.location.hash.replace('#', '');
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView();
      } else if (previousSlug.current) {
        const projects = document.getElementById('projects');
        if (projects) projects.scrollIntoView();
      }
    }
    previousSlug.current = projectSlug;
  }, [projectSlug]);

  return (
    <div className="App">
      <Header />
      <main>
        <div className="blob-container">
          <svg viewBox="0 0 120 120">
            <path
              id="blob1"
              fill="#00C9A7"
              d="M43.1,-58.6C56.9,-51.1,68.9,-39.2,73.9,-24.9C78.9,-10.5,76.9,8.4,67.8,21.9C58.8,35.4,42.7,44.4,29.1,49.4C15.5,54.4,4.8,55.3,-4.2,51.5C-13.3,47.6,-26.6,39.1,-34.2,27.5C-41.7,16,-43.4,2.4,-41.8,-11.7C-40.2,-25.8,-35.3,-39.6,-28.9,-48.4C-22.4,-57.3,-14.1,-61.1,-5.4,-61.7C3.3,-62.3,11.8,-59.7,18.7,-55.3C25.6,-50.8,31,-44.4,43.1,-58.6Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        {projectSlug ? (
          <ProjectDetail slug={projectSlug} />
        ) : (
          <>
            <About />
            <Education />
            <Experience />
            <Skills />
            <Projects />
            <CvSection />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}

export default App;