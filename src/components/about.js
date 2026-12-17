import React, { useState, useEffect } from 'react';
import Icon from './icons';

function About() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const phrases = [
      "Data Engineer",
      "Data Scientist",
      "AI Engineer",
      "Python Developer",
      "Software Developer"
    ];

    const handleTyping = () => {
      const currentPhrase = phrases[loopNum % phrases.length];
      setText((prev) =>
        isDeleting
          ? currentPhrase.substring(0, prev.length - 1)
          : currentPhrase.substring(0, prev.length + 1)
      );
      setTypingSpeed(isDeleting ? 50 : 100);
      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    };

    const typingInterval = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(typingInterval);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="about" className="fade-in about-section">
      <div className="about-content">
        <div className="about-text">
          <h1>Hi, I'm Rachit Revalia</h1>
          <h2 className="typing-intro">
            <span className="typing-text">{text}</span>
            <span className="cursor">|</span>
          </h2>

          <p>
            B.Eng. graduate in <strong>ICT</strong> from JAMK University of Applied Sciences
            (December 2026), specialising in <strong>Data Analytics and Artificial Intelligence</strong>,
            with a two-semester exchange in <strong>Applied Data Science &amp; AI</strong> in the
            Netherlands.
          </p>
          <p>
            My work spans <strong>backend development, data engineering and machine learning</strong>:
            APIs and services with <strong>Python, FastAPI and PostgreSQL</strong>,{' '}
            <strong>ETL pipelines</strong> for messy real-world data, and computer vision and ML
            models with <strong>PyTorch and CUDA</strong>. I also work across the full stack with{' '}
            <strong>React and TypeScript</strong>. My experience includes industry projects, where
            I'm comfortable owning a problem from a rough first conversation through to{' '}
            <strong>deployed, working software</strong>.
          </p>
          <p>
            I care about code that's <strong>efficient and easy for others to reason about</strong>,
            and about <strong>understanding the actual problem</strong> before jumping to a solution.
            Currently looking for <strong>junior and graduate roles</strong> in{' '}
            <strong>software engineering, data engineering or machine learning</strong> across
            Finland and wider Europe. Happy to talk about opportunities or swap notes on Python,
            data pipelines or ML.
          </p>

          <ul className="about-facts">
            <li><Icon name="location" size={16} /> Jyväskylä, Finland</li>
            <li><Icon name="book" size={16} /> B.Eng. ICT, 2026</li>
            <li><Icon name="briefcase" size={16} /> Open to graduate roles</li>
          </ul>

          <div className="about-actions">
            <a href="#projects" className="pd-btn pd-btn-primary">
              View projects <Icon name="arrowRight" size={16} />
            </a>
            <a href="#cv" className="pd-btn pd-btn-ghost">
              <Icon name="download" size={16} /> Download CV
            </a>
          </div>
        </div>

        <div className="about-photo">
          <div className="photo-ring">
            <div className="photo-inner">
              <img src={`${process.env.PUBLIC_URL}/pfp2.jpeg`} alt="Rachit Revalia" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;