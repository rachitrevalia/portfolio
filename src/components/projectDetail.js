import React, { useState, useEffect, useMemo } from 'react';
import Icon from './icons';
import { CategoryBadge } from './projects';
import { projectsData } from '../data/projectsData';
import '../casestudy.css';

function ProjectDetail({ slug }) {
  const index = projectsData.findIndex((p) => p.slug === slug);
  const project = projectsData[index];
  const images = project
    ? project.images.map((img) => (typeof img === 'string' ? { src: img, caption: '' } : img))
    : [];
  const [imageIndex, setImageIndex] = useState(0);
  const current = images[Math.min(imageIndex, images.length - 1)];

  useEffect(() => {
    setImageIndex(0);
  }, [slug]);

  // Arrow keys move through the gallery
  useEffect(() => {
    if (!project || images.length < 2) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setImageIndex((i) => Math.min(i + 1, images.length - 1));
      if (e.key === 'ArrowLeft') setImageIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, images.length]);

  const keywords = useMemo(() => {
    if (!project) return [];
    return Array.from(new Set(project.contributions.flatMap((c) => c.keywords || [])));
  }, [project]);

  if (!project) {
    return (
      <div className="pd-page">
        <a href="#projects" className="pd-back">
          <Icon name="arrowLeft" size={16} /> Back to projects
        </a>
        <h1>Project not found</h1>
      </div>
    );
  }

  const prev = projectsData[index - 1];
  const next = projectsData[index + 1];
  const { links = {} } = project;
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.period },
    { label: 'Client', value: project.client },
    { label: 'Context', value: project.context },
    { label: 'Team', value: project.team },
  ].filter((m) => m.value);

  return (
    <article className="pd-page">
      <a href="#projects" className="pd-back">
        <Icon name="arrowLeft" size={16} /> Back to projects
      </a>

      {/* Hero */}
      <div className="pd-hero">
        <CategoryBadge category={project.category} />
        <h1>{project.title}</h1>
        {project.subtitle && <p className="pd-subtitle">{project.subtitle}</p>}
        <p className="pd-tagline">{project.tagline}</p>

        <dl className="pd-meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="project-links">
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="pd-btn pd-btn-primary">
              <Icon name="code" size={16} /> View on GitHub
            </a>
          )}
          {links.research && (
            <a href={links.research} target="_blank" rel="noopener noreferrer" className="pd-btn pd-btn-primary">
              <Icon name="file" size={16} /> Research website
            </a>
          )}
          {links.report && (
            <a href={links.report} target="_blank" rel="noopener noreferrer" className="pd-btn pd-btn-primary">
              <Icon name="book" size={16} /> Read the thesis
            </a>
          )}
          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="pd-btn pd-btn-ghost">
              <Icon name="external" size={16} /> LinkedIn post
            </a>
          )}
        </div>
      </div>

      {/* Highlights */}
      {project.highlights.length > 0 && (
        <div className="pd-highlights">
          {project.highlights.map((h) => (
            <div key={h.label} className="pd-highlight">
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Gallery */}
      {images.length > 0 && (
        <div className="pd-gallery">
          <div className="pd-gallery-stage">
            {imageIndex > 0 && (
              <button
                className="pd-gallery-nav pd-gallery-prev"
                onClick={() => setImageIndex(imageIndex - 1)}
                aria-label="Previous image"
              >
                <Icon name="chevronLeft" size={22} />
              </button>
            )}
            <img
              key={imageIndex}
              className="pd-fade"
              src={current.src}
              alt={current.caption || `${project.title} screenshot ${imageIndex + 1} of ${images.length}`}
            />
            {imageIndex < images.length - 1 && (
              <button
                className="pd-gallery-nav pd-gallery-next"
                onClick={() => setImageIndex(imageIndex + 1)}
                aria-label="Next image"
              >
                <Icon name="chevronRight" size={22} />
              </button>
            )}
          </div>

          {current.caption && (
            <p className="pd-caption">{current.caption}</p>
          )}

          {images.length > 1 && (
            <div className="pd-thumbs">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  className={`pd-thumb ${i === imageIndex ? 'active' : ''}`}
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={img.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="pd-layout">
        <div className="pd-main">
          <div className="pd-block">
            <h2>Overview</h2>
            <p>{project.overview}</p>
          </div>

          {project.contributions.length > 0 && (
            <div className="pd-block">
              <h2>My contribution</h2>
              <div className="pd-contrib-list">
                {project.contributions.map((c) => (
                  <div key={c.title} className="pd-contrib">
                    <h3>{c.title}</h3>
                    <p>{c.detail}</p>
                    {c.keywords && c.keywords.length > 0 && (
                      <ul className="pj-chips">
                        {c.keywords.map((k) => (
                          <li key={k}>{k}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.features.length > 0 && (
            <div className="pd-block">
              <h2>{project.contributions.length > 0 ? 'Platform features' : 'Key features'}</h2>
              <ul className="pd-feature-list">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {project.techDetails && (
            <div className="pd-block">
              <h2>Technical details</h2>
              <p>{project.techDetails}</p>
            </div>
          )}

          {project.evidence && project.evidence.length > 0 && (
            <div className="pd-block">
              <h2>Example runs</h2>
              <div className="pd-evidence">
                {project.evidence.map((e) => (
                  <figure key={e.title} className="pd-evidence-card">
                    <figcaption className="pd-evidence-title">{e.title}</figcaption>
                    <pre>
                      <code>{e.code}</code>
                    </pre>
                    {e.caption && <p className="pd-caption">{e.caption}</p>}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {project.outcomes.length > 0 && (
            <div className="pd-block">
              <h2>Outcomes</h2>
              <ul className="pd-outcomes">
                {project.outcomes.map((o) => (
                  <li key={o}>
                    <Icon name="trophy" size={18} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.note && (
            <div className="school-project-note">
              <p>
                <strong>Note:</strong> {project.note}
              </p>
            </div>
          )}
        </div>

        <aside className="pd-side">
          {project.tech.length > 0 && (
            <div className="pd-side-card">
              <h3>Tech stack</h3>
              <ul className="pj-chips">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {keywords.length > 0 && (
            <div className="pd-side-card">
              <h3>Keywords</h3>
              <ul className="pj-chips pj-chips-soft">
                {keywords.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Prev / next */}
      <div className="pd-pager" role="navigation" aria-label="More projects">
        {prev ? (
          <a href={`#/project/${prev.slug}`} className="pd-pager-link">
            <span><Icon name="arrowLeft" size={14} /> Previous</span>
            <strong>{prev.title}</strong>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={`#/project/${next.slug}`} className="pd-pager-link pd-pager-next">
            <span>Next <Icon name="arrowRight" size={14} /></span>
            <strong>{next.title}</strong>
          </a>
        ) : (
          <span />
        )}
      </div>
    </article>
  );
}

export default ProjectDetail;