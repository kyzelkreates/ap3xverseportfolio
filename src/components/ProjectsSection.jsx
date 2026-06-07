import { useState } from 'react';
import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import KyzelClaritySection from './KyzelClaritySection.jsx';
import { X } from 'lucide-react';

export default function ProjectsSection() {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  return (
    <>
      <div className="section-wrap dark-panel" id="projects">
        <section className="section">
          <span className="eyebrow">Featured Systems</span>
          <h2>11 Selected Portfolio Systems</h2>
          <p style={{ maxWidth: 760, marginBottom: 0 }}>
            The following 11 systems are selected from a much wider pipeline of ideas, concepts, and build-ready directions.
            They demonstrate the range and repeatability of the 4P3X Verse™ modular architecture across different sectors.
          </p>

          <div
            style={{
              margin: '28px 0',
              padding: '18px 24px',
              background: 'rgba(201,162,39,0.07)',
              border: '1px solid var(--gold-line)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.9rem',
              color: 'var(--silver)',
              lineHeight: 1.7,
            }}
          >
            <strong style={{ color: 'var(--gold-light)' }}>Demo Mode / Live Mode — </strong>
            Each system is currently a functional demo or advanced prototype. Demo Mode uses sample/local data.
            Live Mode connects to a backend (Supabase, Firebase, or equivalent) for real users, real records, and persistent sync.
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onCaseStudy={project.caseStudy ? () => setCaseStudyOpen(true) : null}
              />
            ))}
          </div>
        </section>
      </div>

      {/* ── Kyzel Clarity AI™ Case Study — slide-in overlay ── */}
      {caseStudyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kyzel Clarity AI™ Case Study"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9000,
            overflowY: 'auto',
            background: 'rgba(5,5,8,0.97)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Close bar */}
          <div style={{
            position: 'sticky',
            top: 0,
            zIndex: 9001,
            display: 'flex',
            justifyContent: 'flex-end',
            padding: '14px 24px',
            background: 'rgba(5,5,8,0.92)',
            borderBottom: '1px solid var(--gold-line)',
          }}>
            <button
              className="btn ghost small-btn"
              onClick={() => setCaseStudyOpen(false)}
              aria-label="Close case study"
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <X size={15} aria-hidden="true" /> Close Case Study
            </button>
          </div>

          <KyzelClaritySection onClose={() => setCaseStudyOpen(false)} />
        </div>
      )}
    </>
  );
}
