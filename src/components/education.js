import React from 'react';
import Icon from './icons';

function Education() {
  return (
    <section id="education" className="fade-in">
      <h2>Education</h2>

      <div className="card">
        <div className="education-header">
          <h3>
            <a
              href="https://www.jamk.fi/en"
              target="_blank"
              rel="noopener noreferrer"
              className="education-link"
            >
              JAMK University of Applied Sciences <Icon name="external" size={14} />
            </a>
          </h3>
          <span className="education-location"><Icon name="location" size={15} /> Jyväskylä, Finland</span>
        </div>
        <p className="education-degree">
          Bachelor of Engineering in Information and Communication Technology
          (Data Analysis and Artificial Intelligence)
        </p>
        <span className="education-gpa">GPA 4.22 / 5</span>
        <p className="education-detail">
          Graduated 2026. Thesis: Coaching Feedback Tools in Esports, a comparative evaluation of
          efficiency and quality (graded 5/5).
        </p>
        <span className="education-year">2023 - 2026</span>
      </div>

      <div className="card">
        <div className="education-header">
          <h3>
            <a
              href="https://www.buas.nl/en"
              target="_blank"
              rel="noopener noreferrer"
              className="education-link"
            >
              Breda University of Applied Sciences <Icon name="external" size={14} />
            </a>
          </h3>
          <span className="education-location"><Icon name="location" size={15} /> Breda, The Netherlands</span>
        </div>
        <p className="education-degree">Exchange Program - Applied Data Science and Artificial Intelligence</p>
        <p className="education-detail">
          Two semesters of industry projects with the Breda Guardians esports organisation
          (B.G.E.T. and PlaySmart).
        </p>
        <span className="education-year">2025 - 2026</span>
      </div>
    </section>
  );
}

export default Education;