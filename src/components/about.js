import React, { useState, useEffect } from 'react';

function About() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const phrases = [

      "Data Engineer",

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
          <h1><span className="wave">👋</span> Hey there!</h1>
          <h2 className="typing-intro">
            I'm a <span className="typing-text">{text}</span>
            <span className="cursor">|</span>
          </h2>
          <p>
            I'm a final-year Information and Communication Technology student at

            JAMK University of Applied Sciences, specialising in Data Analysis

            and Artificial Intelligence. I enjoy building software that connects

            data, backend systems, and AI to solve practical problems.
          </p>
          <p>
            My experience spans Python, SQL, FastAPI, PostgreSQL, React, and

            machine learning. Through industry projects at Breda University of

            Applied Sciences, I've worked on data engineering pipelines,

            multi-source data integration, computer vision, and AI-powered

            applications. I've also gained experience developing backend

            services, building web applications, and deploying solutions

            in Linux environments.
          </p>
          <p>
            I'm particularly interested in data engineering, AI engineering,

            and backend development. I enjoy exploring new technologies,

            tackling unfamiliar challenges, and turning ideas into reliable,

            practical applications.
          </p>
        </div>

        <div className="about-photo">
          <div className="photo-ring">
            <div className="photo-inner">
              <img src={`${process.env.PUBLIC_URL}/pfp.jpeg`} alt="Rachit Revalia" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;