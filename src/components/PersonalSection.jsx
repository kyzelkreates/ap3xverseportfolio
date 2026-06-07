import { identityCopy } from '../data/copy.js';

export default function PersonalSection() {
  return (
    <div className="section-wrap">
      <section className="section personal-section" id="about">
        <span className="eyebrow">About the Builder</span>
        <h2>Systems thinker. Rapid prototyper. Parallel builder.</h2>

        <div className="three-col">
          <article>
            <h3 style={{ color: 'var(--gold-light)' }}>Neurodivergent Systems Thinking</h3>
            <p>{identityCopy.personalStatement}</p>
          </article>
          <article>
            <h3 style={{ color: 'var(--purple)' }}>Brain Like a Development Team</h3>
            <p>{identityCopy.teamBrain}</p>
          </article>
          <article>
            <h3 style={{ color: 'var(--green)' }}>Rapid Idea to Prototype</h3>
            <p>{identityCopy.speed}</p>
          </article>
        </div>

        {/* Parallel Build Capability */}
        <div className="wide-card gold-card" style={{ marginTop: 40 }}>
          <h3 style={{ color: 'var(--gold-light)', marginBottom: 14 }}>Parallel Build Capability</h3>
          <p style={{ marginBottom: 14 }}>
            Ciaran can manage multiple builds at the same time because he does not build randomly. He works through
            systems: reusable architecture, controlled run plans, isolated scopes, validation gates, and clear product
            logic. This allows several products to move forward in parallel while keeping each project organised,
            distinct, and technically coherent.
          </p>
          <p style={{ margin: 0 }}>
            His working pattern is closer to managing a small development pipeline than building one isolated app at a time.
          </p>
        </div>

        {/* Idea to Prototype */}
        <div className="wide-card" style={{ marginTop: 24, borderColor: 'var(--purple-line)', boxShadow: '0 0 60px rgba(155,48,255,0.08)' }}>
          <h3 style={{ color: 'var(--purple)', marginBottom: 14 }}>From Idea to Working Prototype</h3>
          <p style={{ marginBottom: 14 }}>
            Ciaran can take a rough or messy project idea, organise it into a structured product concept, define the
            user flows, split the build into stages, and rapidly produce a working prototype. In many cases, an idea
            can become a working prototype within around 24 hours, and a more complete functional demo can be
            developed within approximately a week, depending on complexity, integrations, and validation needs.
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted2)' }}>
            ⓘ Timeline estimates refer to prototype/demo outputs. Full production deployment timelines vary with backend
            integration, user testing, compliance review, and stakeholder feedback.
          </p>
        </div>

        {/* Tech stack */}
        <div className="wide-card green-card" style={{ marginTop: 24 }}>
          <h3 style={{ color: 'var(--green)', marginBottom: 16 }}>Global Tech Stack</h3>
          <div className="tag-cloud">
            {[
              'HTML', 'CSS', 'JavaScript', 'React', 'PWA Architecture',
              'Local-First Storage', 'Dashboard + PWA Pattern', 'Demo / Live Mode Architecture',
              'Supabase-Ready Backend Planning', 'Firebase / Custom Backend Compatible',
              'AI Guidance Layer', 'Configurable Data Models', 'Responsive Design',
              'Vercel / Netlify Deployment',
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
