import React, { useState } from 'react';
import Icon from './icons';
import { projectsData, CATEGORIES } from '../data/projectsData';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'industry', label: 'Industry' },
  { id: 'thesis', label: 'Thesis' },
  { id: 'personal', label: 'Personal' },
];

export function CategoryBadge({ category }) {
  const cat = CATEGORIES[category];
  if (!cat) return null;
  return (
    <span className={`pj-badge pj-badge-${category}`}>
      <Icon name={cat.icon} size={14} />
      {cat.label}
    </span>
  );
}

function Projects() {
  const [filter, setFilter] = useState('all');

  const count = (id) =>
    id === 'all' ? projectsData.length : projectsData.filter((p) => p.category === id).length;

  const visible = projectsData.filter((p) => filter === 'all' || p.category === filter);

  return (
    <section id="projects" className="fade-in">
      <h2>Projects</h2>

      <div className="pj-filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            className={`pj-filter ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
            <span className="pj-filter-count">{count(f.id)}</span>
          </button>
        ))}
      </div>

      <div className="pj-grid">
        {visible.map((project) => (
          <a key={project.id} href={`#/project/${project.slug}`} className="pj-card">
            <div className={`pj-card-media pj-media-${project.category}`}>
              {project.images.length > 0 ? (
                <img src={project.images[0]} alt={`${project.title} preview`} loading="lazy" />
              ) : (
                <Icon name={CATEGORIES[project.category].icon} size={56} strokeWidth={1.2} />
              )}
            </div>

            <div className="pj-card-body">
              <CategoryBadge category={project.category} />
              <h3>{project.title}</h3>
              {project.subtitle && <p className="pj-card-subtitle">{project.subtitle}</p>}
              <p className="pj-card-tagline">{project.tagline}</p>

              {project.tech.length > 0 && (
                <ul className="pj-chips">
                  {project.tech.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                  {project.tech.length > 5 && <li className="pj-chip-more">+{project.tech.length - 5}</li>}
                </ul>
              )}

              <span className="pj-card-cta">
                {project.category === 'personal' ? 'View project' : 'Read case study'}
                <Icon name="arrowRight" size={16} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;