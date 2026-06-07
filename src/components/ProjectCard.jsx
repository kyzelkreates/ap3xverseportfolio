import { ExternalLink, BookOpen, ImagePlus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { scrollToSection } from './ScrollToTop.jsx';

export default function ProjectCard({ project, onCaseStudy }) {
  const isBase = project.id === 'base-core';
  const isKC   = project.id === 'kyzel-clarity-ai';
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
    setImgError(false);
  };
  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((i) => (i + 1) % project.screenshots.length);
    setImgError(false);
  };

  return (
    <article
      className={`project-card${isBase ? ' base-card' : ''}${isKC ? ' kc-card' : ''}`}
      id={project.id}
      aria-label={`Project: ${project.name}`}
    >
      {/* ── Screenshot / media area ── */}
      <div className="project-media" aria-hidden="true">
        {hasScreenshots && !imgError ? (
          <>
            <img
              src={project.screenshots[imgIdx]}
              alt={`${project.name} screenshot ${imgIdx + 1}`}
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', display: 'block',
                borderRadius: 'var(--radius) var(--radius) 0 0',
              }}
              onError={() => setImgError(true)}
            />
            {project.screenshots.length > 1 && (
              <div style={{
                position: 'absolute', bottom: 8, left: 0, right: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                <button
                  onClick={prevImg}
                  style={{ background: 'rgba(5,5,8,0.7)', border: '1px solid var(--gold-line)', borderRadius: 6, padding: '3px 6px', cursor: 'pointer', color: 'var(--gold)' }}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={14} />
                </button>
                <span style={{ fontSize: '0.72rem', color: 'var(--silver-dim)', background: 'rgba(5,5,8,0.7)', padding: '2px 8px', borderRadius: 4 }}>
                  {imgIdx + 1} / {project.screenshots.length}
                </span>
                <button
                  onClick={nextImg}
                  style={{ background: 'rgba(5,5,8,0.7)', border: '1px solid var(--gold-line)', borderRadius: 6, padding: '3px 6px', cursor: 'pointer', color: 'var(--gold)' }}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="screenshot-placeholder">
            <ImagePlus aria-hidden="true" />
            <span>Preview — replace with captured screenshot during final polish</span>
          </div>
        )}
        <div
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: isBase
              ? 'radial-gradient(ellipse at 50% 50%, rgba(201,162,39,0.13), transparent 70%)'
              : isKC
                ? 'radial-gradient(ellipse at 50% 50%, rgba(61,255,160,0.08), transparent 70%)'
                : 'radial-gradient(ellipse at 50% 50%, rgba(155,48,255,0.09), transparent 70%)',
          }}
        />
      </div>

      {/* ── Card body ── */}
      <div className="project-body">
        {/* Category + status row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
          <span className="eyebrow" style={{ margin: 0 }}>{project.category}</span>
          <span
            className={`status-badge live`}
            aria-label={`Status: ${project.status}`}
          >
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <h3>{project.name}</h3>
        <p className="project-type">{project.type}</p>
        <p style={{ fontSize: '0.88rem', marginBottom: 12, flexGrow: 0 }}>{project.summary}</p>

        {project.whyItMatters && (
          <>
            <h4>Why It Matters</h4>
            <p style={{ fontSize: '0.86rem', marginBottom: 0 }}>{project.whyItMatters}</p>
          </>
        )}

        <h4>Tech</h4>
        <div className="tag-cloud silver">
          {project.tech.map((t) => <span key={t}>{t}</span>)}
        </div>

        <h4>What It Can Become</h4>
        <ul>
          {project.canBecome.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 20, flexWrap: 'wrap' }}>
          <a
            className="btn primary small-btn"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live demo for ${project.name} (opens in new tab)`}
          >
            {isKC ? 'Open Live Product' : 'Live Demo'} <ExternalLink size={13} aria-hidden="true" />
          </a>

          {onCaseStudy ? (
            <button
              className="btn ghost small-btn"
              aria-label={`Read full case study for ${project.name}`}
              onClick={onCaseStudy}
            >
              Read Case Study <BookOpen size={13} aria-hidden="true" />
            </button>
          ) : (
            <button
              className="btn ghost small-btn"
              aria-label={`Enquire about case study for ${project.name}`}
              onClick={() => scrollToSection('contact')}
            >
              Case Study <BookOpen size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
