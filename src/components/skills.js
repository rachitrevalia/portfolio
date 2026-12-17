import React, { useEffect } from 'react';
import { SKILL_CATEGORIES } from '../data/skillsData';

function Skills() {
  // Same behaviour as before: this effect also drives the fade-in for every
  // ".fade-in" section on the page and animates the skill bars when visible.
  useEffect(() => {
    const faders = document.querySelectorAll(".fade-in");

    const appearOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const animateSkills = (section) => {
      const bars = section.querySelectorAll('.bar');
      bars.forEach(bar => {
        const percent = bar.getAttribute('data-percent');
        const fill = bar.querySelector('.bar-fill');
        const text = bar.querySelector('.progress-text');

        if (fill) {
          fill.style.width = percent;
          fill.style.transition = 'width 2s ease-in-out';
        }
        if (text) {
          text.innerText = percent;
          text.style.opacity = 1;
          text.style.transition = 'opacity 1s ease-in-out';
        }
      });
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateSkills(entry.target);
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      });
    }, appearOptions);

    const initBars = () => {
      const bars = document.querySelectorAll('.bar');
      bars.forEach(bar => {
        const text = bar.querySelector('.progress-text');
        if (text) text.style.opacity = 0;

        const fill = bar.querySelector('.bar-fill');
        if (fill) fill.style.width = '0';
      });

      faders.forEach(fader => {
        const rect = fader.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          animateSkills(fader);
          fader.classList.add("show");
        }
      });
    };

    initBars();

    faders.forEach(fader => {
      appearOnScroll.observe(fader);
    });

    return () => appearOnScroll.disconnect();
  }, []);

  return (
    <section id="skills" className="fade-in">
      <h2>Skills</h2>

      <div className="skills-layout-option-2">
        {SKILL_CATEGORIES.map((category) => (
          <div className="skills-category" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skills-grid">
              {category.skills.map((skill) => (
                <div className="skill-bar-container" key={skill.name}>
                  <p>{skill.name}</p>
                  <div className="bar" data-percent={`${skill.level}%`}>
                    <div className="bar-fill"></div>
                    <span className="progress-text">{skill.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;