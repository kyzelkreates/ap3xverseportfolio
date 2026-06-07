import { Brain, Boxes, Gauge, Repeat2, ChevronRight } from 'lucide-react';
import { identityCopy } from '../data/copy.js';
import { skillHighlights } from '../data/projects.js';

const conceptCards = [
  {
    icon: <Boxes size={22} />,
    title: 'One Base, Many Products',
    text: 'A reusable base architecture can be refactored into dashboards, PWAs, AI-guided workflows and sector-specific systems — without rebuilding from zero each time.',
    color: 'gold'
  },
  {
    icon: <Repeat2 size={22} />,
    title: 'Demo → Live Pathway',
    text: 'Each project runs in Demo Mode. To go live, demo data is switched off and replaced with a backend such as Supabase, Firebase, or another suitable system.',
    color: 'purple'
  },
  {
    icon: <Brain size={22} />,
    title: 'AI-Assisted Build System',
    text: 'AI is used as a build partner to structure ideas, generate controlled runs, validate logic, explain projects and accelerate production across multiple products simultaneously.',
    color: 'green'
  },
  {
    icon: <Gauge size={22} />,
    title: 'Fast Prototype Speed',
    text: 'The workflow supports very fast idea-to-prototype movement while still using scope control, validation gates and reusable structure — not just rapid, but reliable.',
    color: 'silver'
  },
];

const flowSteps = [
  'Reusable Base',
  'Controlled Refactor',
  'Sector Variant',
  'Dashboard + PWA',
  'AI Guidance Layer',
  'Demo / Live Toggle',
  'Backend-Ready Product',
];

export default function ConceptSection() {
  return (
    <div className="section-wrap dark-panel" id="architecture">
      <section className="section concept-section">
        <div className="two-col" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">The Architecture</span>
            <h2>A new practical way to turn one architecture into many product directions.</h2>
            <p style={{ marginBottom: 18 }}>{identityCopy.positioning}</p>
            <p style={{ marginBottom: 18 }}>{identityCopy.newTechnology}</p>
            <p>{identityCopy.portfolioScope}</p>

            <div className="wide-card gold-card" style={{ marginTop: 32 }}>
              <h4 style={{ marginTop: 0 }}>Architecture Flow</h4>
              <div className="concept-flow">
                {flowSteps.map((step, i) => (
                  <span key={step} className="flow-step">
                    <span className="flow-node">{step}</span>
                    {i < flowSteps.length - 1 && (
                      <span className="flow-arrow" aria-hidden="true"><ChevronRight size={16} /></span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card-list">
            {conceptCards.map((card) => (
              <article
                className="glass-card"
                key={card.title}
                style={{
                  borderColor: card.color === 'purple' ? 'var(--purple-line)'
                    : card.color === 'green' ? 'var(--green-line)'
                    : card.color === 'silver' ? 'var(--silver-line)'
                    : 'var(--gold-line)',
                }}
              >
                <span
                  className="card-icon"
                  aria-hidden="true"
                  style={{
                    color: card.color === 'purple' ? 'var(--purple)'
                      : card.color === 'green' ? 'var(--green)'
                      : card.color === 'silver' ? 'var(--silver-light)'
                      : 'var(--gold-light)',
                  }}
                >
                  {card.icon}
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Architecture sections */}
        <div className="wide-card" style={{ marginTop: 48 }}>
          <h3 style={{ color: 'var(--gold-light)', marginBottom: 20 }}>What the Architecture Includes</h3>
          <div className="arch-flow">
            {[
              { num: '01', title: 'Reusable Dashboard Structure', text: 'A consistent dashboard shell that can be reskinned, re-routed and re-branded for any sector without rebuilding core logic.' },
              { num: '02', title: 'Installable PWA Structure', text: 'Each variant ships with a PWA layer, allowing users to install the product on mobile or desktop from a browser.' },
              { num: '03', title: 'Demo / Live Data Model', text: 'Demo data populates the experience in demo mode. Switching to live mode replaces this with real backend-connected records.' },
              { num: '04', title: 'Configurable Project Data', text: 'Content, routes, labels, workflows and AI guidance text are controlled centrally — not scattered across components.' },
              { num: '05', title: 'AI Guidance Layer', text: '4P3X Intelligent AI™ provides contextual guidance, explanation, workflow support and portfolio explanation within each product.' },
              { num: '06', title: 'Backend-Ready Deployment Path', text: 'Each demo is designed with Supabase, Firebase, or custom backend integration in mind — the connection is the next step, not a rebuild.' },
              { num: '07', title: 'Sector Refactoring Method', text: 'Changing the sector means changing content model, branding, workflows, data structure and AI guidance — not rewriting the base.' },
              { num: '08', title: 'Validation and Controlled Build Process', text: 'Builds use controlled run plans, validation gates, isolated scopes and reusable components to prevent feature drift and ensure quality.' },
            ].map((step) => (
              <div className="arch-step" key={step.num}>
                <div className="arch-step-num">{step.num}</div>
                <div>
                  <h3 style={{ marginBottom: 6, fontSize: '1rem' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.9rem', margin: 0 }}>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill profile */}
        <div className="wide-card green-card" style={{ marginTop: 32 }}>
          <h3 style={{ color: 'var(--green)', marginBottom: 16 }}>Skill Profile</h3>
          <div className="tag-cloud">
            {skillHighlights.map((item) => (
              <span key={item} style={{ background: 'rgba(61,255,160,0.1)', borderColor: 'var(--green-line)', color: 'var(--green)' }}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
