import { ExternalLink, Brain, MessageSquareText, Mic, FileText, Database, Settings, Network, Smartphone, ArrowRight, Layers, Zap, Users, Globe } from 'lucide-react';

const BASE = 'https://base44.app/api/apps/6a2491bc7960218e9f644583/files/mp/public/6a2491bc7960218e9f644583/';

const SCREENSHOTS = [
  { url: BASE + 'b0142bd08_kyzelclarity-home.png', label: 'Kyzel Clarity AI™ Main Interface', caption: 'Homepage — local-first PWA with four working intelligence layers, starter prompts, and install-ready structure.' },
  { url: BASE + '7866ca11c_kyzelclarity-askai.png', label: 'Project Explanation / AI Assistant View', caption: 'Ask AI section — audience modes, answer style control, smart question starters, and embedded local reasoning active.' },
  { url: BASE + 'a88ababc7_kyzelclarity-pdf.png',   label: 'Voice / PDF / Intelligence Tools View',  caption: 'PDF Reports section — downloadable project briefs, investor packs, CV evidence, and AI PDF agent — no backend needed.' },
];

const FEATURES = [
  { icon: Brain,            title: 'Project Explainer Agent',       desc: 'Explains 4P3X Verse™ projects, project purpose, architecture, audience, value, and next steps.' },
  { icon: Users,            title: 'Human-Like Explanation Layer',  desc: 'Adapts answers for different audiences — investors, employers, clients, funders, family, and non-technical people.' },
  { icon: Mic,              title: 'Voice Conversation Layer',      desc: 'Supports spoken input, question understanding, answer generation, and read-aloud response.' },
  { icon: FileText,         title: 'PDF Export Agent',              desc: 'Generates project reports, investor packs, CV evidence packs, one-page summaries, and project explanations.' },
  { icon: Database,         title: 'Knowledge Base Structure',      desc: 'Uses structured knowledge about projects, skills, FAQs, investor wording, CV wording, and case studies.' },
  { icon: Settings,         title: 'AI Provider Settings',          desc: 'Designed to support local/open-source AI and backend-safe providers — Ollama, LM Studio, Groq, OpenRouter, or custom proxy.' },
  { icon: Network,          title: 'Agent Orchestration',           desc: 'Different tasks route to the right agent: project explainer, pitch coach, PDF agent, defence agent, or portfolio guide.' },
  { icon: Smartphone,       title: 'PWA-Ready Structure',           desc: 'Installable, local-first, offline-capable assistant — can later connect to backend services.' },
];

const SKILLS = [
  'AI-assisted product design', 'Prompt engineering', 'Modular system planning',
  'Local-first PWA thinking', 'UI/UX structure', 'Project knowledge modelling',
  'Multi-agent architecture', 'PDF/report generation planning', 'Voice interaction planning',
  'Audience-specific communication design', 'Portfolio storytelling', 'Backend-ready planning',
  'API safety thinking', 'Product positioning', 'Accessibility and communication support',
  'Fast idea-to-working-demo execution',
];

const card = {
  background: 'var(--panel)',
  border: '1px solid var(--silver-line)',
  borderRadius: 'var(--radius)',
  padding: '28px 24px',
};

const goldCard = {
  ...card,
  border: '1px solid var(--gold-line)',
  background: 'rgba(201,162,39,0.06)',
};

const purpleCard = {
  ...card,
  border: '1px solid var(--purple-line)',
  background: 'rgba(155,48,255,0.06)',
};

const greenCard = {
  ...card,
  border: '1px solid var(--green-line)',
  background: 'rgba(61,255,160,0.04)',
};

export default function KyzelClaritySection({ onClose }) {
  return (
    <div style={{ maxWidth: 1160, margin: '0 auto', padding: 'clamp(32px, 5vw, 64px) clamp(16px, 4vw, 48px) 80px' }}>

      {/* ══ HERO ══ */}
      <div style={{ marginBottom: 56, textAlign: 'center' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: 14 }}>Case Study · AI Agent · Portfolio · 4P3X Verse™</span>
        <h2 style={{ color: 'var(--green)', marginBottom: 10, fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}>
          Kyzel Clarity AI™
        </h2>
        <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '1rem', marginBottom: 8 }}>
          Kyzel Clarity AI™ — Turning Complex System Thinking Into Clear Explanations
        </p>
        <p style={{ color: 'var(--silver-dim)', fontSize: '0.85rem', marginBottom: 20 }}>
          Powered by 4P3X Intelligent AI™ &nbsp;·&nbsp; Created by Kyzel Kreates™
        </p>
        <p style={{ maxWidth: 800, margin: '0 auto 16px', color: 'var(--silver)', lineHeight: 1.8, fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>
          Kyzel Clarity AI™ is a <strong style={{color:'var(--green)'}}>separate live deployed AI product</strong> — not built from the same shared refactorable base architecture as the other 4P3X Verse™ systems.
          It was built to solve a real communication problem: helping translate complex system-based thinking, project logic, technical ideas, and product architecture into clear language other people can understand.
          It supports portfolio communication, CV explanations, investor conversations, employer understanding, client explanations, and public-facing project documentation.
        </p>
        <p style={{ maxWidth: 800, margin: '0 auto 32px', color: 'var(--silver-dim)', lineHeight: 1.8, fontSize: 'clamp(0.88rem, 1.3vw, 0.96rem)' }}>
          This product was created because Ciaran / Kyzel Kreates™ can build and think in complex systems quickly, but needed a clear way to explain those systems to people who do not think in the same technical or systems-based way. The AI agent helps explain the work without weakening the ideas or making the creator sound unsure.
        </p>
        <a
          className="btn primary"
          href="https://4p3xkyzelclarityai.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Kyzel Clarity AI™ live product (opens in new tab)"
        >
          Open Kyzel Clarity AI™ <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      {/* ══ SCREENSHOTS ══ */}
      <div style={{ marginBottom: 64 }}>
        <span className="eyebrow">Live Product Screenshots</span>
        <h3 style={{ marginBottom: 24 }}>See It In Action</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {SCREENSHOTS.map((s, i) => (
            <div key={i} style={{ ...card, padding: 0, overflow: 'hidden' }}>
              <img
                src={s.url}
                alt={s.label}
                style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div style={{ display: 'none', height: 200, alignItems: 'center', justifyContent: 'center', background: 'var(--panel)', color: 'var(--muted2)', fontSize: '0.82rem', textAlign: 'center', padding: 16 }}>
                📷 TODO: Replace with live screenshot from Kyzel Clarity AI™
              </div>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.82rem', marginBottom: 4 }}>
                  Screenshot {i + 1} — {s.label}
                </p>
                <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.6 }}>{s.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ SECTION 1 — What Is It ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 01</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>What Is Kyzel Clarity AI™?</h3>
        <div style={goldCard}>
          <p style={{ marginBottom: 14 }}>
            Kyzel Clarity AI™ is an AI-powered project explanation and communication assistant created as part of the
            4P3X Verse™ ecosystem. It is designed to explain my projects, my thinking style, my architecture, my build
            process, and the value behind the systems I create.
          </p>
          <p style={{ marginBottom: 14 }}>
            It acts as a personal clarity layer for my work. Instead of expecting me to explain every project perfectly
            in a live conversation, Kyzel Clarity AI™ can help structure the explanation, answer questions, generate
            summaries, support PDF/project packs, and guide different types of people through the ecosystem.
          </p>
          <p style={{ margin: 0 }}>
            It is not just a generic chatbot. It is a project-aware assistant built around my work, my products, my
            communication needs, and the 4P3X Verse™ modular architecture.
          </p>
        </div>
      </div>

      {/* ══ SECTION 2 — Why I Made It ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 02</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Why I Made It</h3>
        <div style={purpleCard}>
          <p style={{ marginBottom: 14 }}>
            I made Kyzel Clarity AI™ because I often think in systems, patterns, product structures, architecture,
            workflows, and future possibilities. That means I can understand how a product connects together in my
            head, but explaining it to other people in a simple, linear way can be difficult.
          </p>
          <p style={{ marginBottom: 14 }}>
            The problem was not that the ideas were weak. The problem was that the ideas were highly connected.
            I needed a tool that could help translate my thinking into clear explanations for different audiences.
          </p>
          <p style={{ margin: 0 }}>
            Kyzel Clarity AI™ was built to bridge that gap. It helps turn complex project logic into clear, structured
            language that investors, employers, clients, funders, family, and non-technical people can understand.
            It gives me a way to explain my work without losing the meaning behind it.
          </p>
        </div>
      </div>

      {/* ══ SECTION 3 — How It Helps Me ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 03</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>How It Helps Me</h3>
        <div style={card}>
          <p style={{ marginBottom: 16 }}>
            Kyzel Clarity AI™ helps me by acting as a communication support layer for my projects. It can help me:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {[
              'Explain what each project does',
              'Explain why each project matters',
              'Explain how the 4P3X Verse™ ecosystem connects',
              'Explain my modular architecture',
              'Explain demo mode and live mode',
              'Prepare investor wording',
              'Prepare employer / CV wording',
              'Prepare project summaries',
              'Answer difficult questions',
              'Generate PDF / project packs',
              'Practise explanations',
              'Turn rough ideas into clearer wording',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.87rem', color: 'var(--silver)' }}>
                <ArrowRight size={13} style={{ color: 'var(--green)', flexShrink: 0, marginTop: 3 }} />
                {item}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20, marginBottom: 0, fontSize: '0.9rem', color: 'var(--silver-dim)' }}>
            This is especially useful because my thinking is often fast, connected, and system-based. Kyzel Clarity AI™
            helps slow that down into wording other people can follow.
          </p>
        </div>
      </div>

      {/* ══ SECTION 4 — How It Could Help Other People ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 04</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>How It Could Help Other People</h3>
        <div style={greenCard}>
          <p style={{ marginBottom: 16 }}>
            Although Kyzel Clarity AI™ was built around my own projects and thinking style, the same structure could
            help many other people if given a different knowledge base. With a different knowledge base, it could become:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8, marginBottom: 20 }}>
            {[
              'A personal CV and portfolio assistant',
              'A neurodivergent communication support tool',
              'A business explanation assistant',
              'A founder pitch assistant',
              'A student project explainer',
              'A grant application support assistant',
              'A client onboarding assistant',
              'A technical documentation assistant',
              'A training and learning guide',
              'A support assistant for people who struggle to explain ideas verbally',
              'A knowledge-base assistant for organisations',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.87rem', color: 'var(--silver)' }}>
                <ArrowRight size={13} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 3 }} />
                {item}
              </div>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--silver)', lineHeight: 1.8 }}>
            The core idea is simple: load the system with the right knowledge, then let the assistant translate that
            knowledge into clear explanations for the right audience. This means the product is not limited to my own
            portfolio — it can become a reusable AI communication framework for other people, teams, businesses,
            students, founders, creators, and organisations.
          </p>
        </div>
      </div>

      {/* ══ SECTION 5 — Features Grid ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 05</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 24 }}>Main Features</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ ...card, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(155,48,255,0.15)', border: '1px solid var(--purple-line)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={17} style={{ color: 'var(--purple)' }} aria-hidden="true" />
                </div>
                <h4 style={{ margin: 0, fontSize: '0.82rem' }}>{title}</h4>
              </div>
              <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ SECTION 6 — 4P3X Verse Fit ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 06</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>How It Fits the 4P3X Verse™</h3>
        <div style={goldCard}>
          <p style={{ marginBottom: 14 }}>
            Kyzel Clarity AI™ is the <strong style={{ color: 'var(--gold-light)' }}>communication and explanation layer</strong> of the 4P3X Verse™.
            The 4P3X Verse™ is not a collection of random apps — it is a modular AI-assisted product ecosystem built from
            reusable architecture, controlled refactoring, PWA-first thinking, dashboard logic, demo/live mode switching,
            AI guidance layers, and backend-ready product pathways.
          </p>
          <p style={{ marginBottom: 14 }}>
            Kyzel Clarity AI™ helps explain that ecosystem. It gives visitors, investors, employers, and clients a way
            to ask questions and understand how everything connects.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8, marginTop: 16 }}>
            {[
              'The base architecture', 'The working product variants', 'The modular refactoring system',
              'The AI layers', 'The demo / live mode structure', 'The project categories',
              'The technical skills demonstrated', 'The business and funding potential',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.85rem', color: 'var(--silver)' }}>
                <Layers size={12} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 7 — Technical Architecture ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 07</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Technical / Architecture Overview</h3>
        <div style={card}>
          <p style={{ marginBottom: 16 }}>
            Kyzel Clarity AI™ is designed as a modular, local-first, PWA-ready assistant. Architecture concepts include:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {[
              'Local-first interface', 'Structured project knowledge base', 'Embedded AI-style answer logic',
              'Audience-aware answer shaping', 'Project-aware routing', 'PDF generation layer',
              'Voice interaction layer', 'Human-like explanation layer', 'Provider settings layer',
              'Future backend-safe AI provider connection', 'PWA / offline support', 'Portfolio embed potential',
              'Demo / live upgrade path',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--silver)' }}>
                <Zap size={12} style={{ color: 'var(--green)', flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20, marginBottom: 0, fontSize: '0.88rem', color: 'var(--silver-dim)', lineHeight: 1.8 }}>
            The system is designed so it can run as a local/demo product first, then be upgraded into a live
            AI-powered product by connecting a safe backend, project database, authentication, and AI provider proxy.
          </p>
        </div>
      </div>

      {/* ══ SECTION 8 — Skills Demonstrated ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 08</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Skills Demonstrated</h3>
        <div style={purpleCard}>
          <div className="tag-cloud silver" style={{ marginBottom: 20 }}>
            {SKILLS.map((s) => <span key={s}>{s}</span>)}
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--silver)', lineHeight: 1.8 }}>
            It also demonstrates my ability to identify a real personal workflow problem and design software around it.
          </p>
        </div>
      </div>

      {/* ══ SECTION 9 — Why This Matters ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 09</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Why This Matters</h3>
        <div style={goldCard}>
          <p style={{ marginBottom: 14 }}>
            A lot of people have strong ideas but struggle to explain them clearly. This can be especially true for
            people who think visually, systemically, quickly, non-linearly, or neurodivergently.
          </p>
          <p style={{ marginBottom: 14 }}>
            Kyzel Clarity AI™ shows how AI can be used as a <strong style={{ color: 'var(--gold-light)' }}>communication bridge</strong>.
            It does not replace the person's thinking. It helps translate that thinking into a format other people can understand.
          </p>
          <p style={{ margin: 0 }}>
            For me, this means my projects can be understood more clearly. For other people, the same idea could
            support education, employment, business communication, disability support, founder pitching, student
            portfolios, technical documentation, and personal confidence.
          </p>
        </div>
      </div>

      {/* ══ SECTION 10 — Future Potential ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 10</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Future Potential</h3>
        <div style={greenCard}>
          <p style={{ marginBottom: 16 }}>With further development, Kyzel Clarity AI™ could become:</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8, marginBottom: 20 }}>
            {[
              'A personal AI portfolio assistant', 'A neurodivergent communication support platform',
              'A founder pitch assistant', 'A student project explainer',
              'An employer-facing skills assistant', 'A grant application support tool',
              'A client proposal generator', 'A business knowledge-base assistant',
              'A voice-enabled explanation coach', 'A live AI-powered project documentation system',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.87rem', color: 'var(--silver)' }}>
                <Globe size={12} style={{ color: 'var(--green)', flexShrink: 0, marginTop: 3 }} />
                {item}
              </div>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--silver-dim)', lineHeight: 1.8 }}>
            The system can be adapted by replacing the knowledge base, changing the branding, and configuring the
            assistant for a different person, business, team, school, charity, founder, or organisation.
          </p>
        </div>
      </div>

      {/* ══ SECTION 11 — Demo / Live Mode ══ */}
      <div style={{ marginBottom: 56 }}>
        <span className="eyebrow">Section 11</span>
        <h3 style={{ color: 'var(--silver-light)', marginBottom: 16 }}>Demo / Live Mode Explanation</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          <div style={{ ...card, border: '1px solid var(--purple-line)' }}>
            <h4 style={{ color: 'var(--purple)', marginTop: 0 }}>Demo Mode</h4>
            <p style={{ marginBottom: 10 }}>Shows the product. Kyzel Clarity AI™ runs with local project knowledge and embedded assistant logic — no backend, no API key, fully offline.</p>
          </div>
          <div style={{ ...card, border: '1px solid var(--green-line)' }}>
            <h4 style={{ color: 'var(--green)', marginTop: 0 }}>Live Mode</h4>
            <p style={{ marginBottom: 10, fontSize: '0.87rem' }}>Connects to: Supabase · Firebase · Custom backend · Local AI models · Backend AI proxy · Authentication · Saved user profiles · Live knowledge editing · Real-time project updates · Downloadable document storage</p>
            <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--silver-dim)' }}>This creates a pathway from portfolio demo to real communication product.</p>
          </div>
        </div>
      </div>

      {/* ══ SECTION 13 — Final Summary ══ */}
      <div style={{ marginBottom: 48 }}>
        <span className="eyebrow">Final Summary</span>
        <div style={{
          background: 'linear-gradient(135deg, rgba(201,162,39,0.07), rgba(155,48,255,0.07))',
          border: '1px solid var(--gold-line)',
          borderRadius: 'var(--radius)',
          padding: '32px 28px',
        }}>
          <p style={{ marginBottom: 14, fontSize: '1rem', color: 'var(--silver-light)', lineHeight: 1.85 }}>
            Kyzel Clarity AI™ was created to help turn complex system thinking into clear explanations people can understand.
          </p>
          <p style={{ marginBottom: 14, lineHeight: 1.85 }}>
            It helps explain projects, the build process, the architecture, and the wider 4P3X Verse™ ecosystem. It also
            shows how the same type of AI communication assistant could help other people, businesses, students, founders,
            neurodivergent thinkers, and organisations explain their own knowledge more clearly.
          </p>
          <p style={{ margin: 0, color: 'var(--gold)', fontWeight: 600, fontSize: '0.95rem' }}>
            It is both a personal support tool and a reusable product direction.
          </p>
        </div>
      </div>

      {/* ══ CTA FOOTER ══ */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 8 }}>
        <a
          className="btn primary"
          href="https://4p3xkyzelclarityai.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Kyzel Clarity AI™ <ExternalLink size={14} aria-hidden="true" />
        </a>
        <button className="btn ghost" onClick={onClose}>
          ← Back to Portfolio
        </button>
      </div>

    </div>
  );
}
